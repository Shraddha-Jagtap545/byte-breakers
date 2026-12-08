/* Runs the player's Python code in the browser using Pyodide (Python compiled to WebAssembly).
   The code runs inside a Web Worker, so an infinite loop can be stopped after a timeout
   instead of freezing the page. */
(function () {
  'use strict';

  var PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';

  // Python code that checks the player's function against the test cases.
  var HARNESS = String.raw`
import json, io, contextlib

def _norm(value):
    # Turn tuples into lists etc. so results can be compared with the JSON test data
    return json.loads(json.dumps(value))

def run_tests(code, fn_name, tests_json):
    tests = json.loads(tests_json)
    namespace = {"__name__": "__byte_breakers__"}
    buffer = io.StringIO()
    try:
        compiled = compile(code, "your_code.py", "exec")
        with contextlib.redirect_stdout(buffer):
            exec(compiled, namespace)
    except SyntaxError as e:
        return json.dumps({"error": "SyntaxError on line %s: %s" % (e.lineno, e.msg)})
    except Exception as e:
        return json.dumps({"error": "%s: %s" % (type(e).__name__, e)})

    fn = namespace.get(fn_name)
    if not callable(fn):
        return json.dumps({"error": "Could not find a function called %s(). Keep the function name from the starter code." % fn_name})

    cases = []
    for t in tests:
        case = {"args": t["args"], "expected": t["expected"]}
        try:
            with contextlib.redirect_stdout(buffer):
                got = _norm(fn(*t["args"]))
            case["got"] = got
            case["ok"] = (got == t["expected"])
        except Exception as e:
            case["ok"] = False
            case["error"] = "%s: %s" % (type(e).__name__, e)
        cases.append(case)
    return json.dumps({"cases": cases, "output": buffer.getvalue()[:2000]})
`;

  var WORKER_SRC = [
    'importScripts(' + JSON.stringify(PYODIDE_URL) + ');',
    'var HARNESS = ' + JSON.stringify(HARNESS) + ';',
    'var ready = (async function () {',
    '  var py = await loadPyodide();',
    '  py.runPython(HARNESS);',
    '  self.postMessage({ type: "ready" });',
    '  return py;',
    '})();',
    'ready.catch(function (err) { self.postMessage({ type: "fatal", message: String(err) }); });',
    'self.onmessage = async function (e) {',
    '  var m = e.data;',
    '  try {',
    '    var py = await ready;',
    '    var fn = py.globals.get("run_tests");',
    '    var out = fn(m.code, m.fnName, JSON.stringify(m.tests));',
    '    fn.destroy();',
    '    self.postMessage({ type: "result", id: m.id, payload: JSON.parse(out) });',
    '  } catch (err) {',
    '    self.postMessage({ type: "result", id: m.id, payload: { error: String(err) } });',
    '  }',
    '};'
  ].join('\n');

  var worker = null;
  var readyPromise = null;
  var readyResolve, readyReject;
  var statusCb = function () {};
  var nextId = 1;
  var pending = {};

  function startWorker() {
    statusCb('loading');
    var blob = new Blob([WORKER_SRC], { type: 'text/javascript' });
    worker = new Worker(URL.createObjectURL(blob));
    readyPromise = new Promise(function (res, rej) { readyResolve = res; readyReject = rej; });
    readyPromise.catch(function () {}); // avoid "unhandled rejection" noise in the console

    worker.onmessage = function (e) {
      var m = e.data;
      if (m.type === 'ready') {
        statusCb('ready');
        readyResolve();
      } else if (m.type === 'fatal') {
        statusCb('error', m.message);
        readyReject(new Error(m.message));
      } else if (m.type === 'result' && pending[m.id]) {
        var done = pending[m.id];
        delete pending[m.id];
        done(m.payload);
      }
    };
    worker.onerror = function (e) {
      statusCb('error', e.message);
      readyReject(new Error(e.message));
    };
  }

  function run(code, fnName, tests, timeoutMs) {
    timeoutMs = timeoutMs || 5000;
    return readyPromise.then(function () {
      return new Promise(function (resolve) {
        var id = nextId++;
        var finished = false;
        var timer = setTimeout(function () {
          if (finished) return;
          finished = true;
          delete pending[id];
          worker.terminate();   // stop the runaway code
          startWorker();        // fresh Python for the next attempt
          resolve({ timeout: true });
        }, timeoutMs);
        pending[id] = function (payload) {
          if (finished) return;
          finished = true;
          clearTimeout(timer);
          resolve(payload);
        };
        worker.postMessage({ id: id, code: code, fnName: fnName, tests: tests });
      });
    }, function () {
      return { error: 'Python could not be loaded. Check your internet connection and reload the page.' };
    });
  }

  window.Runner = {
    init: function (cb) {
      statusCb = cb || statusCb;
      startWorker();
    },
    run: run,
    _HARNESS: HARNESS   // exposed so the harness can be unit-tested
  };
})();

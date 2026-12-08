window.CHALLENGES = [
  {
    "id": "greet",
    "level": 1,
    "xp": 10,
    "title": "Say Hello",
    "fn": "greet",
    "description": "Write a function greet(name) that returns the text Hello, <name>! For example greet(\"Asha\") returns \"Hello, Asha!\".",
    "starter": "def greet(name):\n    # return the greeting text\n    pass\n",
    "hint": "Use an f-string: f\"Hello, {name}!\"",
    "tests": [
      {
        "args": [
          "Asha"
        ],
        "expected": "Hello, Asha!"
      },
      {
        "args": [
          "Pune"
        ],
        "expected": "Hello, Pune!"
      },
      {
        "args": [
          ""
        ],
        "expected": "Hello, !"
      }
    ]
  },
  {
    "id": "is_even",
    "level": 1,
    "xp": 10,
    "title": "Even or Odd",
    "fn": "is_even",
    "description": "Write is_even(n) that returns True if the whole number n is even, otherwise False.",
    "starter": "def is_even(n):\n    pass\n",
    "hint": "The % operator gives the remainder. An even number has remainder 0 when divided by 2.",
    "tests": [
      {
        "args": [
          4
        ],
        "expected": true
      },
      {
        "args": [
          7
        ],
        "expected": false
      },
      {
        "args": [
          0
        ],
        "expected": true
      },
      {
        "args": [
          -2
        ],
        "expected": true
      },
      {
        "args": [
          -3
        ],
        "expected": false
      }
    ]
  },
  {
    "id": "sum_list",
    "level": 1,
    "xp": 10,
    "title": "Add It Up",
    "fn": "sum_list",
    "description": "Write sum_list(nums) that returns the total of all numbers in the list. An empty list gives 0. Try it with a for loop instead of the built-in sum().",
    "starter": "def sum_list(nums):\n    total = 0\n    # loop over nums and add each one to total\n    return total\n",
    "hint": "for n in nums:\n    total = total + n",
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          []
        ],
        "expected": 0
      },
      {
        "args": [
          [
            -1,
            1,
            5
          ]
        ],
        "expected": 5
      }
    ]
  },
  {
    "id": "reverse_string",
    "level": 2,
    "xp": 20,
    "title": "Mirror Mirror",
    "fn": "reverse_string",
    "description": "Write reverse_string(s) that returns the string backwards. reverse_string(\"byte\") returns \"etyb\".",
    "starter": "def reverse_string(s):\n    pass\n",
    "hint": "Slicing can step backwards: s[::-1]",
    "tests": [
      {
        "args": [
          "byte"
        ],
        "expected": "etyb"
      },
      {
        "args": [
          ""
        ],
        "expected": ""
      },
      {
        "args": [
          "a"
        ],
        "expected": "a"
      },
      {
        "args": [
          "Level 2"
        ],
        "expected": "2 leveL"
      }
    ]
  },
  {
    "id": "count_vowels",
    "level": 2,
    "xp": 20,
    "title": "Vowel Hunter",
    "fn": "count_vowels",
    "description": "Write count_vowels(s) that returns how many vowels (a, e, i, o, u) the text has. Upper and lower case both count.",
    "starter": "def count_vowels(s):\n    pass\n",
    "hint": "Loop over s.lower() and check whether each letter is in \"aeiou\".",
    "tests": [
      {
        "args": [
          "Byte Breakers"
        ],
        "expected": 4
      },
      {
        "args": [
          "rhythm"
        ],
        "expected": 0
      },
      {
        "args": [
          "AEIOU"
        ],
        "expected": 5
      },
      {
        "args": [
          ""
        ],
        "expected": 0
      }
    ]
  },
  {
    "id": "fizzbuzz",
    "level": 2,
    "xp": 20,
    "title": "FizzBuzz",
    "fn": "fizzbuzz",
    "description": "Write fizzbuzz(n) that returns a list of strings for the numbers 1 to n. Use \"Fizz\" for multiples of 3, \"Buzz\" for multiples of 5, \"FizzBuzz\" for multiples of both, and the number as text otherwise. fizzbuzz(0) returns an empty list.",
    "starter": "def fizzbuzz(n):\n    result = []\n    # loop from 1 to n and add the right text to result\n    return result\n",
    "hint": "Check the multiple-of-15 case first, then 3, then 5. Use range(1, n + 1) and str(i).",
    "tests": [
      {
        "args": [
          5
        ],
        "expected": [
          "1",
          "2",
          "Fizz",
          "4",
          "Buzz"
        ]
      },
      {
        "args": [
          15
        ],
        "expected": [
          "1",
          "2",
          "Fizz",
          "4",
          "Buzz",
          "Fizz",
          "7",
          "8",
          "Fizz",
          "Buzz",
          "11",
          "Fizz",
          "13",
          "14",
          "FizzBuzz"
        ]
      },
      {
        "args": [
          0
        ],
        "expected": []
      }
    ]
  },
  {
    "id": "is_palindrome",
    "level": 3,
    "xp": 30,
    "title": "Same Both Ways",
    "fn": "is_palindrome",
    "description": "Write is_palindrome(s) that returns True if the text reads the same forwards and backwards, ignoring upper/lower case and anything that is not a letter or digit. An empty string counts as a palindrome.",
    "starter": "def is_palindrome(s):\n    pass\n",
    "hint": "First build a cleaned string with only s.lower() characters where ch.isalnum() is True, then compare it with its reverse.",
    "tests": [
      {
        "args": [
          "A man, a plan, a canal: Panama"
        ],
        "expected": true
      },
      {
        "args": [
          "hello"
        ],
        "expected": false
      },
      {
        "args": [
          ""
        ],
        "expected": true
      },
      {
        "args": [
          "No 'x' in Nixon"
        ],
        "expected": true
      }
    ]
  },
  {
    "id": "two_sum",
    "level": 3,
    "xp": 30,
    "title": "Pair Finder",
    "fn": "two_sum",
    "description": "Write two_sum(nums, target) that returns the positions [i, j] (with i < j) of the two numbers that add up to target. Every test has exactly one answer.",
    "starter": "def two_sum(nums, target):\n    pass\n",
    "hint": "Use two loops, or one loop plus a dictionary that remembers the positions of numbers you have already seen.",
    "tests": [
      {
        "args": [
          [
            2,
            7,
            11,
            15
          ],
          9
        ],
        "expected": [
          0,
          1
        ]
      },
      {
        "args": [
          [
            3,
            2,
            4
          ],
          6
        ],
        "expected": [
          1,
          2
        ]
      },
      {
        "args": [
          [
            3,
            3
          ],
          6
        ],
        "expected": [
          0,
          1
        ]
      }
    ]
  },
  {
    "id": "word_frequency",
    "level": 3,
    "xp": 30,
    "title": "Word Counter",
    "fn": "word_frequency",
    "description": "Write word_frequency(text) that returns a dictionary of how many times each word appears. Ignore case and strip the punctuation . , ! ? from the words. An empty text gives an empty dictionary.",
    "starter": "def word_frequency(text):\n    counts = {}\n    # split the text into words and count them\n    return counts\n",
    "hint": "Use text.lower().split(), strip punctuation with word.strip(\".,!?\"), and counts.get(word, 0) + 1.",
    "tests": [
      {
        "args": [
          "the cat and the hat"
        ],
        "expected": {
          "the": 2,
          "cat": 1,
          "and": 1,
          "hat": 1
        }
      },
      {
        "args": [
          "Hello, hello!"
        ],
        "expected": {
          "hello": 2
        }
      },
      {
        "args": [
          ""
        ],
        "expected": {}
      }
    ]
  }
];

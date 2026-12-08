"""Reference answers. build_challenges.py runs every challenge's tests against these,
so a typo in a test or a wrong expected value is caught before the site is built."""


def greet(name):
    return f"Hello, {name}!"


def is_even(n):
    return n % 2 == 0


def sum_list(nums):
    total = 0
    for n in nums:
        total += n
    return total


def reverse_string(s):
    return s[::-1]


def count_vowels(s):
    return sum(1 for ch in s.lower() if ch in "aeiou")


def fizzbuzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result


def is_palindrome(s):
    cleaned = [ch for ch in s.lower() if ch.isalnum()]
    return cleaned == cleaned[::-1]


def two_sum(nums, target):
    seen = {}
    for j, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], j]
        seen[n] = j


def word_frequency(text):
    counts = {}
    for word in text.lower().split():
        word = word.strip(".,!?")
        if word:
            counts[word] = counts.get(word, 0) + 1
    return counts

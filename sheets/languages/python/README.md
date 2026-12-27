# Python cheat sheet

<!-- generated:header -->
<a href="https://readmedaily.com/cheatsheets/python/"><img src="poster.svg" alt="Python cheat sheet poster: Strings, slicing, f-strings, functions, comprehensions and dictionaries." width="100%"></a>

Strings, slicing, f-strings, functions, comprehensions and dictionaries. 16 cards on one printable page ([open the poster](poster.svg)). Each card links to its full version on [ReadMe Daily](https://readmedaily.com/cheatsheets/python/), which has more examples and explanations.

**Contents:** [Basics](#basics) · [Strings and numbers](#strings-and-numbers) · [Logic and functions](#logic-and-functions) · [Lists, dicts and more](#lists-dicts-and-more) · [Watch out](#watch-out)
<!-- /generated:header -->

## Basics

### Data types

```python
name = "Ada"  # str
age = 36  # int
height = 1.65  # float
admin = False  # bool
type(age).__name__  # → 'int'
int("42") + 1  # → 43
str(3.5)  # → '3.5'
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#data-types)

### Truthy and falsy

```python
# Falsy: False 0 0.0 "" [] {} set() None
bool([])  # → False
bool("0")  # → True
value = None
value is None  # → True
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#truthy-and-falsy)

## Strings and numbers

### Strings

```python
s = "Hello, world"
len(s)  # → 12
s.upper()  # → 'HELLO, WORLD'
s.split(", ")  # → ['Hello', 'world']
"-".join(["a", "b"])  # → 'a-b'
s.replace("world", "you")  # → 'Hello, you'
"  padded ".strip()  # → 'padded'
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#strings)

### Slicing

```python
x = [0, 1, 2, 3, 4, 5]
x[1:4]  # → [1, 2, 3]
x[:2]  # → [0, 1]
x[-2:]  # → [4, 5]
x[::2]  # → [0, 2, 4]
x[::-1]  # → [5, 4, 3, 2, 1, 0]
"python"[::-1]  # → 'nohtyp'
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#slicing)

### f-strings

```python
price, qty = 4.5, 3
f"{qty} at {price:.2f}"  # → '3 at 4.50'
f"{qty * 2 = }"  # → 'qty * 2 = 6'
f"{1234567:,}"  # → '1,234,567'
f"{0.256:.0%}"  # → '26%'
f"{'left':<6}|"  # → 'left  |'
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#f-strings)

### Numbers

```python
7 / 2  # → 3.5
7 // 2  # → 3
7 % 2  # → 1
2 ** 10  # → 1024
# round() goes to the even number on .5
round(2.5)  # → 2
round(3.14159, 2)  # → 3.14
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#numbers)

## Logic and functions

### Match

```python
def describe(point):
    match point:
        case (0, 0):
            return "origin"
        case (x, 0):
            return f"on the x-axis at {x}"
        case _:
            return "somewhere else"

describe((3, 0))  # → 'on the x-axis at 3'
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#match)

### Functions

```python
def greet(name, greeting="Hi"):
    return f"{greeting}, {name}"

def total(*nums, **opts):
    return sum(nums) * opts.get("times", 1)

greet("Ada")  # → 'Hi, Ada'
greet("Ada", "Hello")  # → 'Hello, Ada'
total(1, 2, 3, times=2)  # → 12
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#functions)

### Lambda and sorting

```python
age = {"ann": 31, "bob": 25}
sorted(age, key=age.get)  # → ['bob', 'ann']
max(age, key=age.get)  # → 'ann'
w = ["kiwi", "fig"]
sorted(w, key=len)  # → ['fig', 'kiwi']
sorted(w, reverse=True)  # → ['kiwi', 'fig']
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#lambda-and-sorting)

### Dataclasses

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int = 0

p = Point(3)
p  # → Point(x=3, y=0)
p == Point(3, 0)  # → True
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#dataclasses)

## Lists, dicts and more

### Lists

```python
nums = [3, 1, 2]
nums.append(4)
nums.sort()
nums  # → [1, 2, 3, 4]
nums.pop()  # → 4
2 in nums  # → True
nums.index(3)  # → 2
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#lists)

### Comprehensions

```python
nums = [1, 2, 3, 4]
[n * n for n in nums]  # → [1, 4, 9, 16]
[n for n in nums if n % 2]  # → [1, 3]
{n: n * n for n in [1, 2]}  # → {1: 1, 2: 4}
{len(w) for w in ["a", "bb"]}  # → {1, 2}
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#comprehensions)

### Dictionaries

```python
ages = {"ann": 31}
ages["bob"] = 25
ages.get("cat", 0)  # → 0
list(ages)  # → ['ann', 'bob']
ages.pop("ann")  # → 31
len({**ages, "cat": 2})  # → 2
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#dictionaries)

### Standard library

```python
from collections import Counter, defaultdict

c = Counter("banana")
c.most_common(1)  # → [('a', 3)]
groups = defaultdict(list)
groups["even"].append(2)
dict(groups)  # → {'even': [2]}
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#standard-library)

### Read and write files

```python norun
from pathlib import Path

path = Path("notes.txt")
path.write_text("first line\n")
text = path.read_text()
with open(path) as f:  # closes itself
    for line in f:
        print(line.strip())
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#read-and-write-files)

## Watch out

### Common mistakes

```python
# A default list is shared between calls
def add(item, items=[]):
    items.append(item)
    return items

add(1)  # → [1]
add(2)  # → [1, 2]

# Fix: default to None
def add_safe(item, items=None):
    items = [] if items is None else items
    items.append(item)
    return items
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/python/#common-mistakes)

<!-- generated:footer -->
---

## More cheat sheets

- [JavaScript cheat sheet](../javascript/): Variables, strings, arrays, objects, functions, classes and async code.
- [React cheat sheet](../../frameworks-and-runtimes/react/): Components, JSX, state, effects, refs, context, custom Hooks and form actions.
- [MySQL cheat sheet](../../databases/mysql/): Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes.
- [Every cheat sheet on ReadMe Daily](https://readmedaily.com/cheatsheets/), with all their cards

[← All cheat sheets](../../../README.md#cheat-sheets)
<!-- /generated:footer -->

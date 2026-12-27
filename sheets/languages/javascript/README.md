# JavaScript cheat sheet

<!-- generated:header -->
<a href="https://readmedaily.com/cheatsheets/javascript/"><img src="poster.svg" alt="JavaScript cheat sheet poster: Variables, strings, arrays, objects, functions, classes and async code." width="100%"></a>

Variables, strings, arrays, objects, functions, classes and async code. 15 cards on one printable page ([open the poster](poster.svg)). Each card links to its full version on [ReadMe Daily](https://readmedaily.com/cheatsheets/javascript/), which has more examples and explanations.

**Contents:** [Basics](#basics) · [Strings and numbers](#strings-and-numbers) · [Functions and classes](#functions-and-classes) · [Arrays and objects](#arrays-and-objects) · [Browser and async](#browser-and-async) · [Watch out](#watch-out)
<!-- /generated:header -->

## Basics

### Variables

```js
const name = "Ada"; // can't be reassigned
let count = 0; // can be reassigned
count += 1;
typeof name; // → "string"
typeof 42; // → "number"
typeof null; // → "object"
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#variables)

### Shortcuts

```js
const user = { name: "Ada" };
user.address?.city; // → undefined
user.nickname ?? "none"; // → "none"
0 || "default"; // → "default"
0 ?? "default"; // → 0
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#shortcuts)

### Truthy and falsy

```js
// Falsy: false 0 "" null undefined NaN
Boolean(""); // → false
Boolean("0"); // → true
Boolean([]); // → true
Boolean({}); // → true
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#truthy-and-falsy)

## Strings and numbers

### Strings

```js
const s = "Hello, world";
s.length; // → 12
s.toUpperCase(); // → "HELLO, WORLD"
s.includes("world"); // → true
s.slice(0, 5); // → "Hello"
s.split(", "); // → ["Hello", "world"]
`Sum: ${1 + 1}`; // → "Sum: 2"
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#strings)

### Numbers

```js
Number("42"); // → 42
parseInt("42px", 10); // → 42
(0.1 + 0.2).toFixed(2); // → "0.30"
Math.round(2.5); // → 3
Number.isNaN(Number("x")); // → true
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#numbers)

## Functions and classes

### Functions

```js
function add(a, b = 0) {
  return a + b;
}
const double = (n) => n * 2;
const sum = (...nums) =>
  nums.reduce((total, n) => total + n, 0);
add(2); // → 2
double(4); // → 8
sum(1, 2, 3); // → 6
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#functions)

### Classes

```js
class Counter {
  #count = 0; // private field
  increment() {
    return ++this.#count;
  }
}
const counter = new Counter();
counter.increment(); // → 1
counter.increment(); // → 2
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#classes)

## Arrays and objects

### Arrays: make something new

```js
const n = [1, 2, 3, 4];
n.map((x) => x * 10); // → [10, 20, 30, 40]
n.filter((x) => x % 2 === 0); // → [2, 4]
n.reduce((t, x) => t + x, 0); // → 10
n.find((x) => x > 2); // → 3
n.some((x) => x > 3); // → true
n.toReversed(); // → [4, 3, 2, 1]
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#arrays-make-something-new)

### Arrays: change the list

```js
const list = ["b", "c"];
list.push("d"); // → 3
list.unshift("a"); // → 4
list.pop(); // → "d"
list.splice(1, 1); // → ["b"]
list; // → ["a", "c"]
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#arrays-change-the-list)

### Destructuring and spread

```js
const user = { name: "Ada", age: 36 };
const { name, ...rest } = user;
rest; // → { age: 36 }
const older = { ...user, age: 37 };
older.age; // → 37
const [first, , third] = [1, 2, 3];
third; // → 3
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#destructuring-and-spread)

### Map and Set

```js
const seen = new Set([1, 2, 2, 3]);
seen.size; // → 3
[...new Set("hello")].join(""); // → "helo"
const ages = new Map([["ann", 9]]);
ages.set("bob", 7).get("bob"); // → 7
ages.has("cat"); // → false
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#map-and-set)

## Browser and async

### Async code

```js norun
async function loadUser(id) {
  const res = await fetch(`/users/${id}`);
  if (!res.ok) throw new Error(res.status);
  return res.json();
}
// Run both requests at the same time:
const [a, b] = await Promise.all([
  loadUser(1),
  loadUser(2),
]);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#async-code)

### The DOM

```js norun
const el = document.querySelector("#save");
el.textContent = "Saved";
el.classList.add("done");
el.addEventListener("click", (event) => {
  event.preventDefault();
});
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#the-dom)

### JSON and storage

```js
const data = { id: 1, tags: ["a"] };
const text = JSON.stringify(data);
text; // → '{"id":1,"tags":["a"]}'
JSON.parse(text).tags[0]; // → "a"
// In a browser, keep it between visits:
// localStorage.setItem("data", text);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#json-and-storage)

## Watch out

### Common mistakes

```js
0.1 + 0.2 === 0.3; // → false
[10, 9, 1].sort(); // → [1, 10, 9]
"5" + 1; // → "51"
"5" - 1; // → 4
[] == false; // → true
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/javascript/#common-mistakes)

<!-- generated:footer -->
---

## More cheat sheets

- [Python cheat sheet](../python/): Strings, slicing, f-strings, functions, comprehensions and dictionaries.
- [React cheat sheet](../../frameworks-and-runtimes/react/): Components, JSX, state, effects, refs, context, custom Hooks and form actions.
- [MySQL cheat sheet](../../databases/mysql/): Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes.
- [Every cheat sheet on ReadMe Daily](https://readmedaily.com/cheatsheets/), with all their cards

[← All cheat sheets](../../../README.md#cheat-sheets)
<!-- /generated:footer -->

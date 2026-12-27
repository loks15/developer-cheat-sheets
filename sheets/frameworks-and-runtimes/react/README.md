# React cheat sheet

<!-- generated:header -->
<a href="https://readmedaily.com/cheatsheets/react/"><img src="poster.svg" alt="React cheat sheet poster: Components, JSX, state, effects, refs, context, custom Hooks and form actions." width="100%"></a>

Components, JSX, state, effects, refs, context, custom Hooks and form actions. 15 cards on one printable page ([open the poster](poster.svg)). Each card links to its full version on [ReadMe Daily](https://readmedaily.com/cheatsheets/react/), which has more examples and explanations.

**Contents:** [Basics](#basics) · [State and events](#state-and-events) · [Effects and refs](#effects-and-refs) · [Sharing and reuse](#sharing-and-reuse) · [Performance and React 19](#performance-and-react-19) · [Watch out](#watch-out)
<!-- /generated:header -->

## Basics

### A component

```jsx
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

export default function App() {
  return <Greeting name="Ada" />;
}
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#a-component)

### Conditions

```jsx
{isLoading ? <Spinner /> : <List />}
{error && <p>{error.message}</p>}
{items.length > 0 && <List />}
// Not {items.length && …}: it shows 0
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#conditions)

### Lists

```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.text}</li>
  ))}
</ul>
// key: a stable id, not the index
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#lists)

## State and events

### useState

```jsx
const [count, setCount] = useState(0);

<button onClick={() => setCount(count + 1)}>
  Clicked {count} times
</button>
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#usestate)

### Update state

```jsx
// From the previous value:
setCount((c) => c + 1);
// Objects and arrays: make new ones
setUser({ ...user, name: "Ada" });
setTodos([...todos, newTodo]);
setTodos(todos.filter((t) => t.id !== id));
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#update-state)

### Form inputs

```jsx
const [text, setText] = useState("");

<input
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#form-inputs)

## Effects and refs

### useEffect

```jsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id); // tidy up
}, []); // []: run after the first render
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#useeffect)

### Fetch data

```jsx
useEffect(() => {
  let ignore = false;
  fetch(`/api/users/${id}`)
    .then((res) => res.json())
    .then((data) => {
      if (!ignore) setUser(data);
    });
  return () => { ignore = true; };
}, [id]);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#fetch-data)

### Skip the effect

```jsx
// Work it out while rendering:
const total = items.reduce(
  (sum, item) => sum + item.price, 0);
// Not an effect that sets more state:
// useEffect(() => setTotal(…), [items]);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#skip-the-effect)

### useRef

```jsx
const inputRef = useRef(null);

<input ref={inputRef} />
<button onClick={() => {
  inputRef.current.focus();
}}>
  Focus
</button>
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#useref)

## Sharing and reuse

### Context

```jsx
const ThemeContext = createContext("light");

// React 19: the context is the provider
<ThemeContext value="dark">
  <Page />
</ThemeContext>

// In any component inside:
const theme = useContext(ThemeContext);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#context)

### Custom Hooks

```jsx
function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((v) => !v);
  return [on, toggle];
}

const [open, toggleOpen] = useToggle();
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#custom-hooks)

## Performance and React 19

### useMemo and useCallback

```jsx
const sorted = useMemo(
  () => items.toSorted(byName),
  [items]
);
const onSave = useCallback(
  () => save(id),
  [id]
);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#usememo-and-usecallback)

### Form actions

```jsx
async function addTodo(formData) {
  await saveTodo(formData.get("text"));
}

<form action={addTodo}>
  <input name="text" />
  <button>Add</button>
</form>
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#form-actions)

## Watch out

### State is a snapshot

```jsx
// count stays 0 for this whole click
setCount(count + 1);
setCount(count + 1);
// Result: 1, not 2. Use an updater:
setCount((c) => c + 1);
```

[Full card on ReadMe Daily →](https://readmedaily.com/cheatsheets/react/#state-is-a-snapshot)

<!-- generated:footer -->
---

## More cheat sheets

- [JavaScript cheat sheet](../../languages/javascript/): Variables, strings, arrays, objects, functions, classes and async code.
- [Python cheat sheet](../../languages/python/): Strings, slicing, f-strings, functions, comprehensions and dictionaries.
- [MySQL cheat sheet](../../databases/mysql/): Tables, SELECT, inserts and updates, joins, grouping, window functions and indexes.
- [Every cheat sheet on ReadMe Daily](https://readmedaily.com/cheatsheets/), with all their cards

[← All cheat sheets](../../../README.md#cheat-sheets)
<!-- /generated:footer -->

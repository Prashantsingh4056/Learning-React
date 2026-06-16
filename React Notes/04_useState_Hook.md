# React Notes: `useState` Hook & Counter Project

## 1. Why Normal Variables Don't Update the UI?

```js
let counter = 15;

const addValue = () => {
    counter = counter + 1;
    console.log(counter);
}
```

### Problem:

* Value changes in memory.
* React does **not monitor normal variables**.
* UI does **not re-render** when the variable changes.

**Output:**

```txt
counter = 16
counter = 17
counter = 18
```

But the UI still shows:

```txt
Counter Value : 15
```

---

## 2. What is State?

State is a special React variable that React continuously monitors.

Whenever state changes:

1. React detects the change.
2. Component re-renders.
3. Updated value appears on the UI.

### Definition

> State is data managed by React that, when updated, causes the component to re-render.

---

## 3. `useState()` Hook

### Syntax

```js
const [stateVariable, setStateVariable] = useState(initialValue);
```

### Example

```js
const [counter, setCounter] = useState(15);
```

### Breakdown

| Part         | Meaning                       |
| ------------ | ----------------------------- |
| `counter`    | Current state value           |
| `setCounter` | Function used to update state |
| `15`         | Initial value                 |

---

## 4. Importing useState

```js
import { useState } from "react";
```

`useState` is a React Hook.

Hooks allow functional components to use React features such as:

* State
* Lifecycle features
* Context
* etc.

---

## 5. Updating State

### Add Value

```js
const addValue = () => {
    setCounter(counter + 1);
}
```

### Remove Value

```js
const removeValue = () => {
    setCounter(counter - 1);
}
```

### Flow

```txt
Button Click
      ↓
setCounter()
      ↓
State Changes
      ↓
React Detects Change
      ↓
Component Re-renders
      ↓
Updated UI
```

---

## 6. Event Handling in React

### Syntax

```jsx
<button onClick={addValue}>
    Add Value
</button>
```

### Important

❌ Wrong

```jsx
<button onClick={addValue()}>
```

This executes immediately when page loads.

---

✅ Correct

```jsx
<button onClick={addValue}>
```

React calls the function only when clicked.

---

## 7. How React Updates Multiple Places Automatically

```jsx
<h1>{counter}</h1>

<h2>{counter}</h2>

<p>{counter}</p>
```

All three use the same state.

When state changes:

```txt
counter = 15
```

↓

```txt
counter = 16
```

React updates:

```txt
React Course with Hitesh : 16

Counter Value : 16

Footer : 16
```

No manual DOM manipulation required.

---

# Common Interview Question #1

## What happens here?

```js
const addValue = () => {
    setCounter(counter + 1);
    setCounter(counter + 1);
    setCounter(counter + 1);
    setCounter(counter + 1);
}
```

### Expected by beginners

```txt
15 → 19
```

### Actual Result

```txt
15 → 16
```

---

### Why?

Current value:

```js
counter = 15
```

All four statements become:

```js
setCounter(16);
setCounter(16);
setCounter(16);
setCounter(16);
```

React batches updates.

So React sees:

```txt
Update to 16
Update to 16
Update to 16
Update to 16
```

Final value:

```txt
16
```

---

# Common Interview Question #2

## Correct Way

```js
const addValue = () => {
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
    setCounter(prevCounter => prevCounter + 1);
}
```

### Result

```txt
15 → 19
```

---

### Why?

React executes:

```txt
15 → 16
16 → 17
17 → 18
18 → 19
```

Each update receives the latest state.

---

## Functional Update Syntax

```js
setCounter(prevCounter => prevCounter + 1);
```

### `prevCounter`

Represents the most recent state value available.

---

## When to Use Functional Updates?

Use when new state depends on old state.

### Examples

```js
setCounter(prev => prev + 1);
```

```js
setCounter(prev => prev - 1);
```

```js
setLikes(prev => prev + 1);
```

```js
setScore(prev => prev + 10);
```

---

# React Rendering Cycle

```txt
Initial Render
      ↓
User Clicks Button
      ↓
setCounter()
      ↓
State Updated
      ↓
React Re-renders Component
      ↓
Updated UI Displayed
```

---

# Key Interview Points

### Q1. What is useState?

> A React Hook that allows functional components to store and manage state.

---

### Q2. Why doesn't a normal variable update the UI?

> React does not track normal variables. It only re-renders when state or props change.

---

### Q3. What does useState return?

```js
const [value, setValue] = useState(initialValue);
```

Returns:

1. Current state value
2. State updater function

---

### Q4. Why use functional updates?

```js
setCounter(prev => prev + 1);
```

Because React batches state updates, and functional updates always receive the latest state.

---

## Quick Summary

* `useState()` creates state.
* State changes trigger re-rendering.
* Normal variables do not trigger re-renders.
* `setState()` updates state.
* React batches multiple updates.
* Use functional updates when new state depends on previous state.
* `onClick={functionName}` is the correct event handler syntax.

### Example

```js
const [counter, setCounter] = useState(15);

const addValue = () => {
    setCounter(prev => prev + 1);
};

const removeValue = () => {
    setCounter(prev => prev - 1);
};
```

This is your **first React Hook** and one of the most frequently asked React interview topics.

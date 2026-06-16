# React Notes: Virtual DOM, Reconciliation & Fiber Architecture

---

# 1. Why React Was Created?

Before React, updating the UI using JavaScript looked like:

```js
document.getElementById("title").innerHTML = "New Title";
```

or

```js
document.querySelector(".counter").textContent = count;
```

### Problem

When data changes:

* Browser has to manipulate the DOM.
* DOM operations are expensive.
* Large applications become slow.
* Managing updates manually becomes difficult.

React solves this problem.

---

# 2. Core Idea of React

> React is not magic. It is a JavaScript library that makes UI updates easier and more efficient.

React's main job:

```txt
Data Changes
      ↓
UI Updates
```

That's it.

---

# 3. What Happens in Traditional DOM?

Suppose we have:

```html
<div>
    <h1>Hello</h1>
    <p>Counter: 5</p>
</div>
```

When Counter changes:

```txt
5 → 6
```

Browser may need to:

* Recalculate layout
* Repaint UI
* Update DOM tree

For large applications this becomes costly.

---

# 4. Virtual DOM

## Definition

> Virtual DOM is a lightweight JavaScript representation of the real DOM.

React creates its own copy of the DOM in memory.

### Real DOM

```html
<div>
    <h1>Hello</h1>
    <p>Counter: 5</p>
</div>
```

### Virtual DOM

```js
{
  type: "div",
  children: [
    {
      type: "h1",
      children: ["Hello"]
    },
    {
      type: "p",
      children: ["Counter: 5"]
    }
  ]
}
```

---

## How It Works

```txt
Real DOM
    ↓
React Creates
Virtual DOM
```

Whenever state changes:

```txt
State Change
      ↓
New Virtual DOM Created
      ↓
Compare with Old Virtual DOM
      ↓
Find Differences
      ↓
Update Only Required Parts
```

---

# 5. Reconciliation

### Definition

> Reconciliation is React's process of comparing two Virtual DOM trees and determining what needs to change.

Also called:

```txt
Diffing Algorithm
```

---

### Example

Old Virtual DOM:

```html
<p>Counter: 5</p>
```

New Virtual DOM:

```html
<p>Counter: 6</p>
```

React compares:

```txt
5 ≠ 6
```

Only updates:

```html
<p>
```

instead of rebuilding the entire page.

---

## Reconciliation Flow

```txt
Old Virtual DOM
       ↓
Compare
       ↓
New Virtual DOM
       ↓
Find Difference
       ↓
Update Real DOM
```

---

# Interview Definition

### What is Reconciliation?

> Reconciliation is React's algorithm that compares the old Virtual DOM with the new Virtual DOM and updates only the changed parts in the Real DOM.

---

# 6. Rendering vs Reconciliation

Many beginners confuse these.

---

## Rendering

Creating React elements/components.

Example:

```jsx
<App />
```

or

```jsx
<h1>Hello</h1>
```

---

## Reconciliation

Comparing old and new Virtual DOM.

```txt
Old Tree
   ↓
Compare
   ↓
New Tree
```

Then React updates only necessary nodes.

---

# 7. React DOM vs React Native

React itself doesn't directly talk to browsers.

React only creates:

```txt
Virtual DOM
```

Different renderers use it.

### Web

```txt
React + ReactDOM
```

Updates browser DOM.

---

### Mobile

```txt
React + React Native
```

Updates native Android/iOS UI.

---

# 8. What is Fiber?

Before React 16:

React updated everything synchronously.

```txt
Start Work
      ↓
Finish Everything
      ↓
Then Show UI
```

Problem:

Large applications became slow.

---

## React Fiber

Introduced in React 16.

### Definition

> Fiber is React's new reconciliation engine that allows React to pause, prioritize, resume, and batch rendering work.

---

## Why Fiber Was Introduced?

To make:

* Animations smoother
* Large apps faster
* Updates more efficient
* User interactions more responsive

---

# Fiber Features

---

## 1. Pause Work

Instead of:

```txt
Finish Everything First
```

React can do:

```txt
Work
 ↓
Pause
 ↓
Continue Later
```

---

## 2. Assign Priorities

Example:

```txt
Button Click
```

is more important than

```txt
Background Data Update
```

React can prioritize urgent tasks.

---

## 3. Reuse Work

React doesn't always start from scratch.

It can reuse previously completed work.

---

## 4. Abort Unnecessary Work

Example:

```txt
A → B → C
```

If user immediately reaches C:

No need to show B.

React may skip unnecessary intermediate updates.

---

# 9. State Updates & Batching

You already saw this:

```js
setCounter(counter + 1);
setCounter(counter + 1);
setCounter(counter + 1);
setCounter(counter + 1);
```

Result:

```txt
15 → 16
```

not

```txt
15 → 19
```

---

## Why?

React batches updates.

Instead of processing each update separately:

```txt
Update
Update
Update
Update
```

React groups them together.

---

### Batching

```txt
Multiple State Updates
           ↓
Combine Them
           ↓
Single Re-render
```

This improves performance.

---

# 10. Functional Updates

```js
setCounter(prev => prev + 1);
```

This always uses the latest state.

Example:

```js
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);
setCounter(prev => prev + 1);
```

Result:

```txt
15 → 19
```

---

# 11. React Source Code

React is completely open source.

Important packages:

### React Core

Handles:

* Components
* Hooks
* JSX
* State

### ReactDOM

Handles:

* Browser DOM updates
* Rendering

---

### Interesting Files

Inside React source:

```txt
react/
```

Contains:

* useState
* useEffect
* useContext
* useMemo
* useRef

---

```txt
react-dom/
```

Contains:

* createRoot()
* Rendering logic
* DOM updates

---

# 12. Relationship Between Everything

```txt
State Change
      ↓
New Virtual DOM
      ↓
Reconciliation
      ↓
Fiber Algorithm
      ↓
Find Differences
      ↓
Update Real DOM
```

---

# Interview Questions

### Q1. What is Virtual DOM?

> A lightweight JavaScript representation of the Real DOM used by React to optimize UI updates.

---

### Q2. What is Reconciliation?

> The process of comparing old and new Virtual DOM trees to determine what needs updating.

---

### Q3. What is Fiber?

> React's reconciliation engine that enables scheduling, prioritization, batching, pausing, and resuming work.

---

### Q4. Why is React Fast?

Because React:

* Uses Virtual DOM
* Uses Reconciliation
* Updates only changed nodes
* Uses Fiber architecture
* Batches updates

---

### Q5. What is Batching?

> React groups multiple state updates together and performs a single re-render for better performance.

---

# Quick Revision

```txt
Virtual DOM
    ↓
JavaScript copy of Real DOM

Reconciliation
    ↓
Compare old and new Virtual DOM

Fiber
    ↓
React's rendering engine

Batching
    ↓
Combines multiple updates

ReactDOM
    ↓
Updates browser DOM

React Native
    ↓
Updates mobile UI
```

## One-Line Summary

> React creates a Virtual DOM, uses Reconciliation to compare changes, and Fiber to efficiently schedule updates so that only the necessary parts of the Real DOM are updated.

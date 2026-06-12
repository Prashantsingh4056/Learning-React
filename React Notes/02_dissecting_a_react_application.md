# React Notes - Lecture 4: Dissecting a React Application (CRA vs Vite)

> **Goal:** Understand what is happening behind the scenes in a React project instead of treating React as "magic".

---

# Why This Lecture is Important

Most beginners do:

```txt
Create Project
↓
Write Components
↓
Build Projects
```

But they never understand:

* How React gets injected into HTML
* How rendering works
* What `ReactDOM` does
* Why there is a `root` div
* Difference between CRA and Vite
* Why build commands exist

Understanding this makes React feel like:

> "Just JavaScript with some extra powers."

---

# Big Picture: How a React App Works

```txt
index.html
     ↓
root div
     ↓
main.jsx / index.js
     ↓
ReactDOM.createRoot()
     ↓
Render App Component
     ↓
App Component
     ↓
Other Components
```

---

# 1. package.json = Project Directory

The first file you should inspect in any React project is:

```txt
package.json
```

It contains:

* Project Name
* Version
* Dependencies
* Scripts

Example:

```json
{
  "name": "react-app",
  "dependencies": {},
  "scripts": {}
}
```

### Interview Question

**Q. Why is package.json important?**

It manages project metadata, dependencies, and scripts.

---

# 2. CRA Package.json vs Vite Package.json

## CRA

```json
{
  "dependencies": {
    "react",
    "react-dom",
    "react-scripts",
    "web-vitals",
    "@testing-library/*"
  }
}
```

### Characteristics

✅ Includes testing libraries

✅ Includes web-vitals

✅ Includes react-scripts

❌ Opinionated

❌ Installs many packages automatically

---

## Vite

```json
{
  "dependencies": {
    "react",
    "react-dom"
  }
}
```

### Characteristics

✅ Minimal

✅ Faster

✅ Cleaner

✅ No unnecessary packages

---

# Why Developers Prefer Vite

Vite only installs essentials:

```txt
React
ReactDOM
```

Everything else can be added later.

---

# 3. Understanding Scripts

Scripts are inside package.json.

### CRA

```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build"
  }
}
```

### Vite

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```

---

# 4. Development vs Production

## Development Mode

Used while coding.

CRA:

```bash
npm start
```

Vite:

```bash
npm run dev
```

---

## Production Mode

Used for deployment.

```bash
npm run build
```

Creates optimized files.

---

# What Happens During Build?

React code:

```jsx
<App />
```

gets converted into:

```txt
HTML
CSS
JavaScript
```

which browsers can understand.

---

# Build Folder (CRA)

After:

```bash
npm run build
```

CRA creates:

```txt
build/
│
├── index.html
├── static/
│   ├── css
│   └── js
```

These are production-ready files.

---

# 5. Understanding index.html

The most important line:

```html
<div id="root"></div>
```

### Why?

React needs a place to render UI.

This div acts as a container.

---

# SPA (Single Page Application)

React apps usually contain:

```html
<div id="root"></div>
```

and nothing else.

React dynamically updates everything inside it.

---

### Traditional Website

```txt
Home.html
About.html
Contact.html
```

Multiple pages.

---

### React SPA

```txt
index.html
```

One page.

Everything updates dynamically.

---

# 6. Where Does React Inject Content?

Inside:

```html
<div id="root"></div>
```

React grabs this element:

```js
document.getElementById("root")
```

and injects UI into it.

---

# CRA Magic

In CRA:

```html
<script src="bundle.js"></script>
```

is NOT written manually.

React Scripts inject it automatically.

---

# Vite Approach

Vite explicitly writes:

```html
<script type="module" src="/src/main.jsx"></script>
```

inside index.html.

### Difference

CRA:

```txt
Automatic Injection
```

Vite:

```txt
Manual Injection
```

---

# 7. Entry Point of React

## CRA

```txt
src/index.js
```

is the entry point.

---

## Vite

```txt
src/main.jsx
```

is the entry point.

---

# What Happens Inside?

### CRA

```jsx
const root = ReactDOM.createRoot(
    document.getElementById("root")
);

root.render(<App />);
```

---

### Vite

```jsx
createRoot(
    document.getElementById("root")
).render(<App />);
```

---

# Rendering Process

```txt
index.html
      ↓
root div
      ↓
ReactDOM
      ↓
<App />
      ↓
UI appears on screen
```

---

# 8. What is ReactDOM?

React itself handles:

* Components
* State
* Hooks

ReactDOM handles:

* Browser DOM rendering

### Architecture

```txt
React
   │
   ├── ReactDOM
   │      (Web)
   │
   └── React Native
          (Mobile)
```

---

# 9. Virtual DOM (Basic Idea)

Instructor briefly mentioned:

```txt
Browser DOM
```

and

```txt
React Virtual DOM
```

### Flow

```txt
State Changes
      ↓
Virtual DOM Updates
      ↓
Difference Calculated
      ↓
Real DOM Updated
```

Modern React uses **Fiber Architecture**, but for now remember:

> React updates only the necessary parts of the UI.

---

# 10. Simplifying App.jsx

Original CRA/Vite files contain lots of starter code.

Eventually we reduced App.jsx to:

```jsx
function App() {
  return <h1>Hello React</h1>;
}

export default App;
```

### Key Observation

A React Component is just a JavaScript function.

---

# React Component

```jsx
function App() {
  return <h1>Hello</h1>;
}
```

### Component Rules

✅ Function Name Starts With Capital Letter

```jsx
function App() {}
```

❌

```jsx
function app() {}
```

---

# 11. Creating Custom Components

Example:

### Youtube.jsx

```jsx
function Youtube() {
  return <h1>Youtube React App</h1>;
}

export default Youtube;
```

---

### App.jsx

```jsx
import Youtube from "./Youtube";

function App() {
  return (
    <>
      <h1>React App</h1>
      <Youtube />
    </>
  );
}
```

---

# Component Tree

```txt
App
 │
 └── Youtube
```

---

# 12. Why Component Names Must Start With Capital Letters

Wrong:

```jsx
<youtube />
```

Browser treats it as an HTML tag.

---

Correct:

```jsx
<Youtube />
```

React recognizes it as a component.

---

### Interview Question

Why must React component names start with a capital letter?

Because lowercase tags are interpreted as HTML elements, while uppercase tags are treated as React components.

---

# 13. Why .jsx Extension?

If a file contains:

```jsx
<h1>Hello</h1>
```

that's JSX syntax.

So:

```txt
App.jsx
Youtube.jsx
```

is preferred.

---

### Note

CRA allows:

```txt
App.js
```

also.

But Vite often prefers:

```txt
App.jsx
```

for JSX files.

---

# 14. JSX Rule: Return One Parent Element

❌ Wrong

```jsx
return (
  <h1>Hello</h1>
  <p>World</p>
);
```

---

✅ Correct

```jsx
return (
  <div>
    <h1>Hello</h1>
    <p>World</p>
  </div>
);
```

---

# React Fragment

Instead of adding unnecessary divs:

```jsx
return (
  <>
    <h1>Hello</h1>
    <p>World</p>
  </>
);
```

### Benefit

No extra DOM node is created.

---

# 15. Component as Function

Instructor demonstrated:

```jsx
<App />
```

and

```jsx
App()
```

Both work.

---

But React convention is:

```jsx
<App />
```

because:

* More readable
* Enables React optimizations
* Standard practice

---

# Folder Structure (Clean Version)

## CRA

```txt
src/
│
├── index.js
├── App.js
└── Youtube.jsx
```

---

## Vite

```txt
src/
│
├── main.jsx
├── App.jsx
└── Youtube.jsx
```

---

# CRA vs Vite Summary

| Feature           | CRA       | Vite         |
| ----------------- | --------- | ------------ |
| Entry File        | index.js  | main.jsx     |
| Script Injection  | Automatic | Manual       |
| React Scripts     | Yes       | No           |
| Testing Libraries | Included  | Not Included |
| Speed             | Slower    | Faster       |
| Modern Usage      | Less      | More         |

---

# Interview Questions

### Q1. What is the purpose of the root div?

React renders the entire application inside the root div.

---

### Q2. What is ReactDOM?

ReactDOM connects React with the browser DOM.

---

### Q3. What is the entry point in CRA?

```txt
src/index.js
```

---

### Q4. What is the entry point in Vite?

```txt
src/main.jsx
```

---

### Q5. Why does JSX require one parent element?

Because JSX expressions must return a single root element.

---

### Q6. What is a React Component?

A reusable JavaScript function that returns JSX.

---

# Quick Revision (1 Minute)

```txt
index.html
      ↓
<div id="root"></div>
      ↓
main.jsx / index.js
      ↓
ReactDOM.createRoot()
      ↓
<App />
      ↓
Components Rendered
```

### Remember

* package.json = project directory
* ReactDOM talks to browser DOM
* root div is where React mounts
* Components are just functions
* Component names start with Capital Letters
* JSX must return one parent element
* CRA injects scripts automatically
* Vite includes script manually
* Vite is faster and cleaner than CRA

---

## Most Important Takeaway

> React is not magic. A React application is ultimately JavaScript that renders components into a root DOM node using ReactDOM. Understanding `index.html → root → ReactDOM → App → Components` is the foundation for everything you'll learn next (JSX, Components, Props, State, and Hooks). 🚀

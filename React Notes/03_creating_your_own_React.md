# React Notes – Creating Your Own React & Understanding JSX

## Why Learn This?

Many beginners think React is "magic", but React is simply:

* JavaScript + DOM Manipulation
* A collection of algorithms that efficiently update the UI
* A library that helps manage the DOM easily

**Key Mindset:**

> React is not magic. It is a JavaScript library that helps manipulate the UI efficiently.

---

# How React Actually Works

In a React application, there is usually a root element:

```html
<div id="root"></div>
```

React takes control of this root element and injects UI inside it.

Example:

```html
<body>
    <div id="root"></div>
</body>
```

React renders everything inside this root container.

---

# Building a Mini React

Instead of using React, we can create our own simplified version.

## Step 1: Create a React Element Object

Instead of writing HTML directly:

```html
<a href="https://google.com">
    Click Me
</a>
```

Represent it as an object:

```js
const reactElement = {
    type: 'a',
    props: {
        href: "https://google.com",
        target: "_blank"
    },
    children: "Click me to visit google"
}
```

---

## Structure of a React Element

```js
{
    type,
    props,
    children
}
```

### type

Represents the HTML tag.

```js
type: 'a'
type: 'h1'
type: 'div'
```

### props

Represents HTML attributes.

```js
props: {
    href: "...",
    target: "_blank"
}
```

### children

Represents content inside the tag.

```js
children: "Hello World"
```

---

# Getting Root Element

```js
const mainContainer = document.querySelector("#root");
```

This selects:

```html
<div id="root"></div>
```

---

# Creating a Custom Render Function

React internally has:

```js
root.render()
```

We create our own version:

```js
function customRender(reactElement, container) {

}
```

Parameters:

| Parameter    | Meaning         |
| ------------ | --------------- |
| reactElement | What to render  |
| container    | Where to render |

---

# Creating DOM Elements

Create the actual HTML tag:

```js
const domElement =
    document.createElement(reactElement.type)
```

Example:

```js
document.createElement("a")
```

Creates:

```html
<a></a>
```

---

# Adding Text Content

```js
domElement.innerHTML =
    reactElement.children;
```

Output:

```html
<a>
    Click me to visit google
</a>
```

---

# Adding Attributes

### Basic Approach

```js
domElement.setAttribute(
    "href",
    reactElement.props.href
);

domElement.setAttribute(
    "target",
    reactElement.props.target
);
```

---

# Better Approach (Dynamic)

Instead of manually setting every attribute:

```js
for(const prop in reactElement.props){

    if(prop === "children")
        continue;

    domElement.setAttribute(
        prop,
        reactElement.props[prop]
    );
}
```

### Benefits

Works for:

```js
href
target
class
id
title
style
```

without writing separate code.

---

# Appending to DOM

```js
container.appendChild(domElement);
```

Final render:

```html
<div id="root">
    <a href="https://google.com">
        Click me to visit google
    </a>
</div>
```

---

# Final Custom Render Function

```js
function customRender(reactElement, container){

    const domElement =
        document.createElement(
            reactElement.type
        );

    domElement.innerHTML =
        reactElement.children;

    for(const prop in reactElement.props){

        if(prop === "children")
            continue;

        domElement.setAttribute(
            prop,
            reactElement.props[prop]
        );
    }

    container.appendChild(domElement);
}
```

Usage:

```js
customRender(
    reactElement,
    mainContainer
);
```

---

# Relation to Real React

Our custom element:

```js
const reactElement = {
    type: 'a',
    props: {
        href: "...",
        target: "_blank"
    },
    children: "Click me"
}
```

React internally creates a similar object structure.

---

# React.createElement()

React converts JSX into objects.

Example JSX:

```jsx
<a
  href="https://google.com"
  target="_blank"
>
    Click Me
</a>
```

becomes:

```js
React.createElement(
    'a',
    {
        href: 'https://google.com',
        target: '_blank'
    },
    'Click Me'
)
```

---

## Syntax

```js
React.createElement(
    type,
    props,
    children
)
```

### 1. type

```js
'a'
'div'
'h1'
```

### 2. props

```js
{
    href: "...",
    target: "_blank"
}
```

### 3. children

```js
"Click Me"
```

---

# Components are Just Functions

Example:

```jsx
function MyApp(){
    return(
        <h1>Custom React App</h1>
    )
}
```

Usage:

```jsx
<MyApp />
```

React simply calls:

```js
MyApp()
```

and renders whatever it returns.

---

# JSX is Just Syntax Sugar

This:

```jsx
<MyApp />
```

is essentially:

```js
MyApp()
```

React handles it behind the scenes.

---

# JSX Expressions

Inside JSX:

```jsx
<h1>{2 + 2}</h1>
```

Output:

```html
4
```

Because:

```js
2 + 2
```

is a valid JavaScript expression.

---

# Variables Inside JSX

```jsx
const username = "Prashant";
```

```jsx
<h1>{username}</h1>
```

Output:

```html
Prashant
```

---

# What Can Be Written Inside {}

Only JavaScript Expressions.

✔ Valid:

```jsx
{2 + 2}
```

```jsx
{username}
```

```jsx
{isLoggedIn ? "Yes" : "No"}
```

```jsx
{arr.length}
```

---

❌ Invalid:

```jsx
{
    if(isLoggedIn){
        return "Yes"
    }
}
```

Because `if` is a statement, not an expression.

---

# JSX Rule: Return One Parent Element

❌ Wrong

```jsx
return(
    <h1>Hello</h1>
    <h2>World</h2>
)
```

---

✔ Correct

```jsx
return(
    <div>
        <h1>Hello</h1>
        <h2>World</h2>
    </div>
)
```

---

# React Fragment

Instead of adding unnecessary divs:

```jsx
return(
    <>
        <h1>Hello</h1>
        <h2>World</h2>
    </>
)
```

React Fragment:

```jsx
<>
</>
```

groups multiple elements without creating extra DOM nodes.

---

# Vite-Specific Rule

If a file contains JSX:

❌

```js
Youtube.js
```

May cause issues.

✔

```jsx
Youtube.jsx
```

Recommended naming convention.

---

# Component Naming Rule

Component names must start with a capital letter.

✔

```jsx
function YouTube(){}
```

```jsx
<YouTube />
```

---

❌

```jsx
function youtube(){}
```

```jsx
<youtube />
```

React treats lowercase tags as HTML tags.

---

# Key Takeaways

### React is not magic

It is JavaScript that manipulates the DOM efficiently.

### React Elements are Objects

```js
{
    type,
    props,
    children
}
```

### JSX gets converted into

```js
React.createElement()
```

### Components are Functions

```jsx
function App(){}
```

### JSX must return one parent element

Use:

```jsx
<div></div>
```

or

```jsx
<>
</>
```

### Inside `{}` only JavaScript expressions are allowed

✔ Expressions

```jsx
{2+2}
{username}
```

❌ Statements

```jsx
if(){}
for(){}
```

### React ultimately renders inside

```html
<div id="root"></div>
```

---

## Interview Questions

**Q1. What is JSX?**

JSX is a syntax extension for JavaScript that allows writing HTML-like code inside JavaScript. It gets converted into `React.createElement()` calls.

---

**Q2. What does React.createElement() return?**

A React Element Object.

---

**Q3. Why must component names start with a capital letter?**

Because React treats lowercase names as HTML tags and uppercase names as custom React components.

---

**Q4. Why use React Fragments?**

To return multiple elements without adding unnecessary DOM nodes.

---

**Q5. What is the role of the root element?**

React injects and manages the entire UI inside the root element.

---

### One-Line Summary

> JSX → React.createElement() → React Element Object → ReactDOM renders it inside the root element.

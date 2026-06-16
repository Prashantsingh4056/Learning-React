# React Notes – Props & Reusable Components

---

# What are Props?

**Props (Properties)** are used to pass data from a **Parent Component** to a **Child Component**.

Think of props as **function arguments**.

```jsx
function Card(props) {
  return <h1>{props.username}</h1>;
}
```

Just like:

```js
function greet(name){
    console.log(name);
}

greet("Prashant");
```

---

# Why Props?

Without props:

```jsx
<Card />
<Card />
<Card />
```

Every card would show the same data.

With props:

```jsx
<Card username="Prashant" />
<Card username="Hitesh" />
<Card username="Rohit" />
```

Each component becomes reusable.

---

# Parent Component (App.jsx)

```jsx
<Card username="prashant" />
<Card username="hitesh" />
```

Here:

* `username` is a prop
* `"prashant"` and `"hitesh"` are values passed to the child component

---

# Receiving Props

### Method 1: Using props object

```jsx
function Card(props){
    return <h1>{props.username}</h1>
}
```

Access values using:

```jsx
props.username
```

---

### Method 2: Destructuring Props (Recommended)

```jsx
function Card({username}) {
    return <h1>{username}</h1>
}
```

Cleaner and easier to read.

---

# Default Props Values

Suppose no prop is passed:

```jsx
<Card />
```

Then:

```jsx
function Card({username = "HC"}) {
    return <h1>{username}</h1>
}
```

Output:

```
HC
```

---

### Multiple Default Values

```jsx
function Card({
    username = "HC",
    post = "Not Assigned Yet"
}) {
}
```

---

# Passing Multiple Props

```jsx
<Card
    username="Hitesh"
    post="Engineer"
/>
```

Receiving:

```jsx
function Card({username, post}) {
    return (
        <>
            <h1>{username}</h1>
            <p>{post}</p>
        </>
    )
}
```

Output:

```
Hitesh
Engineer
```

---

# Passing Arrays as Props

### Parent

```jsx
let newArr = [1,2,3,4,5];

<Card myArr={newArr}/>
```

### Child

```jsx
function Card({myArr}) {
    return <p>{myArr}</p>
}
```

Output:

```
1,2,3,4,5
```

Access individual elements:

```jsx
myArr[0]
```

---

# Passing Objects as Props

### Parent

```jsx
let myObj = {
    name: "Prashant",
    age: 21
};

<Card user={myObj}/>
```

### Child

```jsx
function Card({user}) {
    return (
        <>
            <h1>{user.name}</h1>
            <p>{user.age}</p>
        </>
    )
}
```

Output:

```
Prashant
21
```

---

# Props are Read-Only

❌ Wrong

```jsx
function Card({username}) {
    username = "Changed";
}
```

Props should never be modified.

React follows:

> "Props are immutable."

Always treat props as read-only.

---

# Component Reusability

One component:

```jsx
function Card({username, post}) {
    return (
        <>
            <h1>{username}</h1>
            <p>{post}</p>
        </>
    );
}
```

Can create multiple cards:

```jsx
<Card username="Prashant" post="Student"/>
<Card username="Hitesh" post="Engineer"/>
<Card username="Rohit" post="Developer"/>
```

This is one of React's biggest advantages.

---

# JSX Expression inside Props

Passing variable:

```jsx
let name = "Prashant";

<Card username={name}/>
```

Passing array:

```jsx
<Card myArr={newArr}/>
```

Passing object:

```jsx
<Card user={myObj}/>
```

### Rule

* Strings → quotes

```jsx
username="Prashant"
```

* Variables/Objects/Arrays → curly braces

```jsx
username={name}
myArr={newArr}
user={myObj}
```

---

# Understanding Your Code

### App.jsx

```jsx
<Card username="prashant" myArr={newArr}/>
<Card username="hitesh" post="engineer"/>
```

First card:

```jsx
username = "prashant"
post = "Not Assigned Yet" // default value
```

Second card:

```jsx
username = "hitesh"
post = "engineer"
```

---

### Card.jsx

```jsx
function Card({
    username = "HC",
    post = "Not assigned Yet"
})
```

Using destructuring with default values.

---

# Interview Questions

### Q1. What are props?

Props are data passed from a parent component to a child component.

---

### Q2. Are props mutable?

No.

Props are immutable (read-only).

---

### Q3. Why use props?

To make components reusable and dynamic.

---

### Q4. How do you pass an object as a prop?

```jsx
<Card user={myObj}/>
```

---

### Q5. How do you pass an array as a prop?

```jsx
<Card arr={myArray}/>
```

---

### Q6. What is destructuring in props?

```jsx
function Card({username, post}) {}
```

Instead of:

```jsx
function Card(props) {}
```

---

# Key Takeaways

✅ Props = Data passed Parent → Child

✅ Props make components reusable

✅ Props are read-only

✅ Strings use quotes

```jsx
username="Prashant"
```

✅ Variables, arrays, objects use `{}`

```jsx
username={name}
arr={myArr}
user={myObj}
```

✅ Destructuring props is the preferred approach

```jsx
function Card({username, post}) {}
```

✅ Default values can be provided

```jsx
function Card({
  username = "HC",
  post = "Not Assigned Yet"
}) {}
```

---

### React Learning Roadmap Progress

✅ React Setup (CRA vs Vite)

✅ React File Structure

✅ JSX Basics

✅ Custom React & React.createElement

✅ Components

✅ State (`useState`)

✅ Props & Reusable Components

🔜 Next likely topics: Rendering Lists, Hooks deeper, Events, Conditional Rendering, useEffect, API calls.

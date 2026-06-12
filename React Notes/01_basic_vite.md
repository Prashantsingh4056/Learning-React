# React Notes - Lecture 3: Creating React App Using Vite

---

# 1. Why Another Method?

Previously we learned:

```bash
npx create-react-app my-app
```

Now React documentation and modern developers prefer:

```bash
npm create vite@latest
```

because it is:

* Faster ⚡
* Lightweight
* Less opinionated
* Modern

---

# 2. What is Vite?

### Definition

Vite is a **Frontend Build Tool (Bundler)** that helps create and run modern web applications.

### Supported Frameworks

Vite is not limited to React.

It supports:

* React
* Vue
* Svelte
* Preact
* Vanilla JavaScript

This is why Vite asks:

> "Which framework do you want to use?"

---

# 3. Creating a React App with Vite

### Command

```bash
npm create vite@latest
```

### Step 1

Run command:

```bash
npm create vite@latest
```

### Step 2

Enter project name:

```txt
basic-vite
```

### Step 3

Select Framework:

```txt
React
```

### Step 4

Select Variant:

```txt
JavaScript
```

or

```txt
TypeScript
```

For beginners:

```txt
JavaScript
```

---

# 4. CRA vs Vite Creation Process

## Create React App

```bash
npx create-react-app my-app
```

### Automatically

✔ Creates files

✔ Installs dependencies

✔ Creates node_modules

✔ Ready to run

---

## Vite

```bash
npm create vite@latest
```

### Only

✔ Creates project files

❌ Doesn't install packages

❌ Doesn't create node_modules

You must do it manually.

---

# 5. Installing Dependencies

After Vite creates the project:

Move into project folder:

```bash
cd basic-vite
```

Install dependencies:

```bash
npm install
```

This command reads:

```txt
package.json
```

and installs everything listed inside it.

---

# 6. What is node_modules?

After:

```bash
npm install
```

a folder is created:

```txt
node_modules
```

### Purpose

Stores all installed packages and dependencies.

Example:

```txt
node_modules
│
├── react
├── react-dom
├── vite
└── ...
```

### Important

❌ Never edit node_modules manually.

---

# 7. Understanding package.json

## Most Important File

Whenever you open a React project:

👉 Start with package.json

Think of it as:

> The control center of the project.

---

### package.json Contains

#### Project Info

```json
{
  "name": "basic-vite",
  "version": "0.0.0"
}
```

---

#### Dependencies

```json
{
  "dependencies": {
    "react": "...",
    "react-dom": "..."
  }
}
```

---

#### Scripts

```json
{
  "scripts": {
    "dev": "...",
    "build": "...",
    "preview": "..."
  }
}
```

---

# 8. React's Actual Architecture

Many beginners think:

```txt
React
```

is everything.

Actually:

```txt
React
   │
   ├── React DOM (Web)
   │
   ├── React Native (Mobile)
   │
   └── Other Renderers
```

---

## React

Core library.

Handles:

* Components
* State
* Hooks
* Logic

---

## React DOM

Used for:

```txt
Web Applications
```

Connects React to Browser DOM.

Installed as:

```json
{
  "react-dom": "^18.x.x"
}
```

---

## React Native

Used for:

```txt
Mobile Applications
```

Android + iOS apps.

---

# 9. Why CRA is Considered Heavy

Inside CRA:

```json
{
  "react": "...",
  "react-dom": "...",
  "testing-library": "...",
  "web-vitals": "...",
  "react-scripts": "..."
}
```

Many packages are installed automatically.

Even if you don't need them.

---

## Example

Testing libraries:

* Jest
* Testing Library

Performance monitoring:

* Web Vitals

Build tools:

* React Scripts

All included by default.

---

# 10. Why Vite is Preferred

Vite installs only essentials.

Example:

```json
{
  "dependencies": {
    "react": "...",
    "react-dom": "..."
  }
}
```

Everything else can be installed later.

### Benefits

✅ Smaller

✅ Faster

✅ Cleaner

✅ Better Developer Experience

---

# 11. Running a React App

## Step 1

Move into project folder:

```bash
cd basic-vite
```

---

## Step 2

Install packages:

```bash
npm install
```

---

## Step 3

Run development server:

```bash
npm run dev
```

Output:

```txt
Local: http://localhost:5173
```

Open it in browser.

---

# 12. Understanding Scripts

Scripts are defined inside:

```txt
package.json
```

Example:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  }
}
```

Run script:

```bash
npm run dev
```

or

```bash
npm run build
```

---

# 13. Common Beginner Error

### Error

```txt
package.json not found
```

or

```txt
Missing script
```

### Cause

You're not inside the project folder.

Wrong:

```bash
npm run dev
```

from outside the project.

---

### Correct

```bash
cd basic-vite
npm run dev
```

Always ensure:

```txt
package.json
```

exists in the current directory.

---

# Interview Questions

### Q1. What is Vite?

Vite is a modern frontend build tool used to create and run web applications efficiently.

---

### Q2. Why is Vite faster than CRA?

Because it installs fewer dependencies and uses modern development tooling.

---

### Q3. What is the purpose of package.json?

It stores project information, dependencies, and scripts.

---

### Q4. What is React DOM?

React DOM connects React with the browser DOM and renders React components on web pages.

---

### Q5. What is node_modules?

A folder containing all installed packages and dependencies.

---

# CRA vs Vite Summary

| Feature          | CRA    | Vite    |
| ---------------- | ------ | ------- |
| Setup Speed      | Slow   | Fast    |
| Dependency Size  | Large  | Small   |
| Default Packages | Many   | Minimal |
| Startup Time     | Slower | Faster  |
| Modern Choice    | ❌      | ✅       |

---

# Quick Revision (1 Minute)

```txt
Vite = Modern React Setup Tool

npm create vite@latest
        ↓
Select React
        ↓
Select JavaScript
        ↓
cd project-name
        ↓
npm install
        ↓
npm run dev
```

### Important Files

```txt
package.json  ← Most Important
node_modules
src/
public/
```

### Key Concept

```txt
React      → Core Library
React DOM  → Web Applications
React Native → Mobile Apps
```

### Commands to Remember

```bash
# Create Project
npm create vite@latest

# Move Into Folder
cd project-name

# Install Packages
npm install

# Start Development Server
npm run dev
```

---

### Exam/Interview One-Liner

> Vite is a modern build tool that creates lightweight and fast React applications, while Create React App is an older, heavier setup that comes with many pre-configured dependencies. 🚀

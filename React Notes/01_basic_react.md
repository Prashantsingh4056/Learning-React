# React Notes - Lecture 2: Creating a React Project (Method 1 - Create React App)

---

# 1. Goal of This Lecture

Learn:

* Required tools for React
* How to create a React project
* What is Create React App (CRA)
* Why CRA was popular
* Basic React project setup

---

# 2. Tools Required for React Development

## 1. Node.js

React development depends on Node.js.

Even though React is a frontend library, Node.js is required for:

* Package installation
* Development server
* Build tools
* Dependency management

### Verify Installation

```bash
node -v
```

Example Output:

```bash
v20.5.0
```

### Recommended Version

* Node 18+ (LTS)
* Node 20+

---

## 2. Code Editor

Most developers use:

* VS Code ✅
* Sublime Text
* Vim
* WebStorm

### Recommended

```txt
VS Code
```

---

## 3. React Documentation

Official Documentation:

```txt
https://react.dev
```

Use it for:

* Learning concepts
* Installation
* API references
* Best practices

---

# 3. Why Use GitHub?

Before creating projects, it is good practice to:

* Create a Git repository
* Push code to GitHub
* Track progress using commits

### Git Commands Used

Initialize Git:

```bash
git init
```

Add files:

```bash
git add .
```

Commit changes:

```bash
git commit -m "Initial Commit"
```

Rename branch:

```bash
git branch -M main
```

Push to GitHub:

```bash
git push -u origin main
```

---

# 4. React Documentation Recommendation

When you visit React Documentation:

```txt
react.dev
```

You'll notice:

React Team recommends using frameworks like:

* Next.js
* Remix
* Gatsby

for production applications.

### Why?

React itself is minimal.

It doesn't provide:

* Routing
* SEO optimization
* Server-side rendering
* Advanced project structure

These features are added by frameworks.

---

# 5. What is Create React App (CRA)?

### Definition

Create React App (CRA) is a tool that automatically creates a React project with all configurations already set up.

### Command

```bash
npx create-react-app my-app
```

Example:

```bash
npx create-react-app basic-react
```

---

# 6. What is NPX?

### NPX = Node Package Executor

Allows you to run packages directly without installing them globally.

Example:

```bash
npx create-react-app basic-react
```

### Difference

#### NPM

Used to install packages

```bash
npm install react
```

#### NPX

Used to execute packages

```bash
npx create-react-app my-app
```

---

# 7. What Happens When CRA Runs?

When you execute:

```bash
npx create-react-app basic-react
```

CRA:

### Step 1

Downloads project template

### Step 2

Creates folder structure

### Step 3

Installs dependencies

### Step 4

Configures:

* React
* Babel
* Webpack
* Testing Library
* Development Server

### Step 5

Creates a ready-to-run React application

---

# 8. Why CRA Became Popular?

Before CRA:

Developers manually configured:

* Babel
* Webpack
* React
* Build Tools

This was difficult.

CRA automated everything.

### Benefit

```txt
Zero Configuration
```

Developers could immediately start coding.

---

# 9. Why CRA Is Less Popular Today?

The instructor mentions that CRA is becoming outdated.

### Problems

* Slow installation
* Large bundle size
* Too many pre-configured tools
* Less optimized

It includes things beginners may not need:

* Testing libraries
* Extra configurations

---

# 10. Modern Alternative: Vite

### Vite

A modern frontend build tool.

### Create React Project

```bash
npm create vite@latest
```

or

```bash
npm create vite@latest my-app
```

### Advantages

✅ Faster

✅ Smaller

✅ Better Developer Experience

✅ Faster Hot Reloading

---

# 11. CRA vs Vite

| Feature           | CRA        | Vite       |
| ----------------- | ---------- | ---------- |
| Startup Speed     | Slow       | Fast       |
| Build Speed       | Moderate   | Fast       |
| Configuration     | Hidden     | Cleaner    |
| Popularity Today  | Decreasing | Increasing |
| Beginner Friendly | Yes        | Yes        |

### Current Industry Preference

```txt
Vite > Create React App
```

---

# 12. Important New Terms

## Babel

Converts modern JavaScript into browser-compatible JavaScript.

Example:

```jsx
const App = () => <h1>Hello</h1>;
```

gets transformed into regular JavaScript.

---

## Bundler

Combines project files into optimized bundles.

Examples:

* Vite
* Parcel
* Webpack

---

## package.json

The heart of a JavaScript project.

Contains:

* Project information
* Dependencies
* Scripts

Example:

```json
{
  "name": "basic-react",
  "version": "1.0.0"
}
```

---

# Interview Questions

### Q1. Why do we need Node.js for React?

Node.js provides the environment needed for package management, build tools, and development servers.

---

### Q2. What is Create React App?

A tool that creates a fully configured React project with zero manual setup.

---

### Q3. What is NPX?

Node Package Executor used to run packages without globally installing them.

---

### Q4. Why is CRA becoming less popular?

Because it is slower, heavier, and less optimized compared to Vite.

---

### Q5. What is Vite?

A modern build tool used to create React applications faster than CRA.

---

# Quick Revision (30 Seconds)

* Install **Node.js** before React.
* Use **VS Code** as the editor.
* React docs: **react.dev**
* CRA command:

```bash
npx create-react-app my-app
```

* NPX = Node Package Executor.
* CRA provides zero configuration.
* CRA internally configures Babel and Webpack.
* Modern React projects prefer **Vite**.
* Vite is faster and lighter than CRA.

---

## Commands to Remember

```bash
# Check Node Version
node -v

# Create React App
npx create-react-app my-app

# Move into Project
cd my-app

# Start Development Server
npm start
```

### Personal Note for You

Since you're building toward **MERN + portfolio projects + internships**, learn CRA conceptually, but for your own projects use **Vite**. Almost all modern React tutorials, internships, and production projects now start with:

```bash
npm create vite@latest
```

So treat CRA as a learning topic and Vite as your practical tool. 🚀

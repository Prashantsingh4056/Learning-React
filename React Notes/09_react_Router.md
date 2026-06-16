to install the react router : 

> npm i react-router-dom

Study here : [Link](https://reactrouter.com/start/framework/installation)

Create folder : `Components` or `pages` in `src`

then inside `Components` : 

create :

`Header` : `Header.jsx`

`Footer` : `Footer.jsx`

`Home` : `Home.jsx` 


there are two types of link : 

> <Link/> and <NavLink/>

![alt text](image.png)

 

# Explanation : 

---

This is the point where React starts feeling like a **real frontend framework** rather than just components.

Let me explain it the same way an interviewer or senior developer would expect you to understand it.

---

# What is Routing?

Without React Router:

```text
example.com/about
```

causes the browser to request a new page from the server.

The entire page reloads.

---

With React Router:

```text
example.com/about
```

React intercepts the URL change and only changes the component being displayed.

No page reload.

```text
Home Component
       ↓
About Component
       ↓
Github Component
```

React swaps components inside the page.

---

# Step 1: Router Creation

In `main.jsx`

```jsx
const router = createBrowserRouter(
  createRoutesFromElements(
    ...
  )
)
```

Think of it as:

```text
URL ---> Which Component?
```

You are creating a map.

---

Your map looks like:

```text
/
 ├── Home
 ├── About
 ├── Github
 ├── User/:userid
 └── NotFound
```

---

# Step 2: Root Route

```jsx
<Route path='/' element={<Layout/>}>
```

This is the parent route.

Think:

```text
/
  ├── Header
  ├── Some Page
  └── Footer
```

Whenever any route matches:

```text
/about
/github
/user/101
```

React first renders:

```jsx
<Layout/>
```

---

# Step 3: Layout Component

```jsx
<>
  <Header/>
  <Outlet/>
  <Footer/>
</>
```

---

This is the most important routing concept.

### Header

Always visible.

### Footer

Always visible.

### Outlet

Changes according to route.

Think:

```text
Header

[Outlet Content]

Footer
```

---

When URL is:

```text
/
```

Outlet renders:

```jsx
<Home/>
```

---

When URL is:

```text
/about
```

Outlet renders:

```jsx
<About/>
```

---

When URL is:

```text
/github
```

Outlet renders:

```jsx
<Github/>
```

---

Visual:

```text
/about

Layout
 ├── Header
 ├── About
 └── Footer
```

---

# Step 4: Home Route

```jsx
<Route path='' element={<Home/>}/>
```

Empty path means:

```text
/
```

Root page.

---

Equivalent:

```text
localhost:5173/
```

renders:

```jsx
<Home/>
```

inside Outlet.

---

# Step 5: About Route

```jsx
<Route path='about' element={<About/>}/>
```

URL:

```text
localhost:5173/about
```

renders:

```jsx
<About/>
```

inside Outlet.

---

# Step 6: Dynamic Routing

This is important for interviews.

You wrote:

```jsx
<Route path='user/'>
  <Route path=':userid' element={<User/>}/>
</Route>
```

Meaning:

```text
/user/101
/user/prashant
/user/hitesh
```

all are valid.

---

Example:

```text
localhost:5173/user/101
```

---

React extracts:

```text
101
```

from URL.

---

Inside User component:

```jsx
const { userid } = useParams()
```

returns:

```js
{
  userid: "101"
}
```

---

Then:

```jsx
User : 101
```

is displayed.

---

Example:

```text
/user/prashant
```

returns:

```js
{
  userid: "prashant"
}
```

---

Output:

```text
User : prashant
```

---

# Step 7: useParams()

Purpose:

```text
Read dynamic values from URL
```

Example:

```jsx
const { userid } = useParams()
```

URL:

```text
/user/25
```

returns:

```js
userid = "25"
```

---

# Step 8: Navigation

Inside Header:

```jsx
<NavLink to="/about">
```

When clicked:

```text
/about
```

React Router changes URL.

No reload.

Only Outlet changes.

---

# Link vs NavLink

---

## Link

```jsx
<Link to="/about">
```

Only navigation.

---

## NavLink

```jsx
<NavLink to="/about">
```

Navigation + active state.

---

Example:

```jsx
className={({isActive}) =>
   isActive
      ? "text-orange-700"
      : "text-gray-700"
}
```

---

Current URL:

```text
/about
```

Then:

```js
isActive = true
```

About link becomes orange.

---

# Step 9: Github Route

This is where React Router becomes powerful.

---

Normal way:

```jsx
useEffect(() => {
  fetch(...)
}, [])
```

Component loads first.

Data comes later.

---

Flow:

```text
Render Page
      ↓
Show Empty UI
      ↓
Fetch Data
      ↓
Re-render
```

---

# Loader Way

Route:

```jsx
<Route
 loader={githubInfoLoader}
 path='github'
 element={<Github/>}
/>
```

---

Before Github component renders:

React Router runs:

```jsx
githubInfoLoader()
```

---

Loader:

```jsx
export const githubInfoLoader = async () => {
   const response = await fetch(...)
   return response.json()
}
```

---

Flow:

```text
Navigate to /github
       ↓
Run Loader
       ↓
Fetch Github Data
       ↓
Render Component
```

---

This means:

```text
Data Ready First
UI Render Later
```

Much cleaner.

---

# Step 10: useLoaderData()

Inside Github:

```jsx
const data = useLoaderData()
```

This automatically receives:

```js
{
 followers: 20,
 avatar_url: "...",
 ...
}
```

returned from loader.

---

No need for:

```jsx
useState()
useEffect()
```

---

# Step 11: RouterProvider

Finally:

```jsx
<RouterProvider router={router}/>
```

This makes routing available to the whole app.

Think:

```text
RouterProvider
      ↓
All Components
```

Now components can use:

```jsx
useParams()
useLoaderData()
Link
NavLink
Outlet
```

---

# Complete Flow Example

Suppose user clicks:

```text
Github
```

---

Step 1

```text
URL → /github
```

---

Step 2

Router matches:

```jsx
path="github"
```

---

Step 3

React renders:

```jsx
<Layout/>
```

---

Step 4

Loader runs:

```jsx
githubInfoLoader()
```

---

Step 5

Github API called.

---

Step 6

Data returned.

---

Step 7

Outlet receives:

```jsx
<Github/>
```

---

Step 8

Github component:

```jsx
const data = useLoaderData()
```

gets data.

---

Step 9

Screen becomes:

```text
Header

Github Followers : 20
[Avatar]

Footer
```

---

# Concepts You've Learned So Far

After completing this routing project, you know:

✅ Components
✅ Props
✅ useState
✅ useEffect
✅ Custom Hooks
✅ useRef
✅ useCallback
✅ Forms
✅ API Fetching
✅ React Router
✅ Layout Routes
✅ Nested Routes
✅ Dynamic Routes (`:userid`)
✅ useParams
✅ Link
✅ NavLink
✅ Outlet
✅ Loaders
✅ useLoaderData

At this stage, you're ready to start learning **Context API**, because that's usually the next concept after React Router in most React learning paths.

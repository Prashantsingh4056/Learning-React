This is actually a very good beginner React project because it combines:

* **Props**
* **Custom Hooks**
* **useState**
* **useEffect**
* **Component Reusability**
* **API Fetching**
* **Controlled Inputs**
* **Form Handling**

Let's go through the complete flow step-by-step.

---

# 1. Project Structure

```text
src/
│
├── Components/
│   ├── InputBox.jsx
│   └── index.js
│
├── hooks/
│   └── useCurrencyInfo.js
│
├── App.jsx
└── main.jsx
```

---

# 2. Entry Point (main.jsx)

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

### What happens?

1. React finds

```html
<div id="root"></div>
```

inside `index.html`.

2. React mounts

```jsx
<App />
```

inside it.

So:

```text
root
 └── App
```

---

# 3. App Component State

```jsx
const [amount , setAmount] = useState(0);
const [from , setFrom] = useState("usd");
const [to , setTo] = useState("inr");
const [convertedAmount , setConvertedAmount] = useState(0);
```

These are the project's states.

---

### amount

```jsx
amount = 100
```

User enters:

```text
100 USD
```

---

### from

```jsx
from = "usd"
```

Source currency.

---

### to

```jsx
to = "inr"
```

Destination currency.

---

### convertedAmount

```jsx
convertedAmount = 8600
```

Stores result.

---

# 4. Custom Hook

---

## useCurrencyInfo.js

```jsx
function useCurrencyInfo(currency)
```

Custom hook receives:

```jsx
usd
```

or

```jsx
eur
```

or

```jsx
inr
```

---

### State

```jsx
const [data , setData] = useState({});
```

Stores exchange rates.

Example:

```js
{
  inr: 86,
  eur: 0.85,
  gbp: 0.74
}
```

---

## useEffect

```jsx
useEffect(() => {
    fetch(...)
}, [currency])
```

Runs whenever:

```jsx
currency
```

changes.

---

Example:

Initially

```jsx
currency = "usd"
```

API request:

```text
.../usd.json
```

Response:

```json
{
  "usd": {
    "inr": 86,
    "eur": 0.85,
    "gbp": 0.74
  }
}
```

Then:

```jsx
setData(res[currency])
```

becomes

```jsx
setData(res["usd"])
```

which stores

```js
{
  inr: 86,
  eur: 0.85,
  gbp: 0.74
}
```

---

## Return

```jsx
return data;
```

Now App receives:

```jsx
const currencyInfo = useCurrencyInfo(from);
```

---

# 5. Creating Currency Options

Suppose

```js
currencyInfo = {
  inr:86,
  eur:0.85,
  gbp:0.74
}
```

Then

```jsx
const options = Object.keys(currencyInfo);
```

becomes

```js
[
 "inr",
 "eur",
 "gbp"
]
```

These become dropdown options.

---

# 6. InputBox Component

Used twice.

---

## First InputBox

```jsx
<InputBox
 label="from"
 amount={amount}
 selectedCurrency={from}
/>
```

Represents:

```text
FROM
[100]
[USD]
```

---

## Second InputBox

```jsx
<InputBox
 label="to"
 amount={convertedAmount}
 selectedCurrency={to}
 amountDisabled
/>
```

Represents:

```text
TO
[8600]
[INR]
```

---

# 7. Why InputBox is Reusable

Instead of writing:

```jsx
FromBox
ToBox
```

You created ONE component:

```jsx
InputBox
```

and changed its behavior using props.

This is one of React's biggest advantages.

---

# 8. useId Hook

Inside InputBox:

```jsx
const id = useId();
```

Creates unique IDs.

Example:

```html
input-1
input-2
```

Then:

```jsx
<label htmlFor={id}>
```

connects label and input.

---

# 9. Amount Change Flow

User types:

```text
100
```

inside first box.

---

Input:

```jsx
onChange={(e)=>
    onAmountChange(Number(e.target.value))
}
```

calls:

```jsx
setAmount(100)
```

from App.

---

State changes:

```jsx
amount = 100
```

React rerenders App.

---

# 10. Currency Change Flow

User selects:

```text
USD → EUR
```

---

Dropdown:

```jsx
onCurrencyChange={(currency)=>setFrom(currency)}
```

runs:

```jsx
setFrom("eur")
```

---

State changes:

```jsx
from = "eur"
```

---

App rerenders.

---

Hook runs again:

```jsx
useCurrencyInfo("eur")
```

because dependency changed.

---

New API request:

```text
eur.json
```

---

New exchange rates arrive.

---

# 11. Convert Function

```jsx
const convert = () => {
   setConvertedAmount(
      amount * currencyInfo[to]
   )
}
```

Example:

```jsx
amount = 100
to = "inr"

currencyInfo["inr"] = 86
```

Then:

```jsx
100 * 86
```

Result:

```jsx
8600
```

Stored in:

```jsx
convertedAmount
```

---

# 12. Form Submit

```jsx
<form onSubmit={...}>
```

---

Button:

```jsx
<button type="submit">
```

clicked.

---

Runs:

```jsx
e.preventDefault();
```

Prevents page reload.

---

Then:

```jsx
convert()
```

runs.

---

# 13. Swap Function

```jsx
const swap = () =>{
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
}
```

Example:

Before

```text
100 USD → INR
8600 INR
```

After swap

```text
8600 INR → USD
100 USD
```

---

### Important Interview Point

State updates are asynchronous.

This code works mostly because React batches updates, but a safer version is:

```jsx
const swap = () => {
  const temp = from;

  setFrom(to);
  setTo(temp);

  setAmount(convertedAmount);
  setConvertedAmount(amount);
}
```

---

# 14. Data Flow Diagram

```text
User Input
     ↓
 setAmount()
     ↓
 amount state updates
     ↓
 React rerenders
     ↓
 User clicks Convert
     ↓
 convert()
     ↓
 amount * exchangeRate
     ↓
 setConvertedAmount()
     ↓
 React rerenders
     ↓
 Result displayed
```

---

# React Concepts Used

| Concept               | Where                             |
| --------------------- | --------------------------------- |
| useState              | amount, from, to, convertedAmount |
| useEffect             | API fetch                         |
| Custom Hook           | useCurrencyInfo                   |
| Props                 | InputBox                          |
| useId                 | Unique input IDs                  |
| Controlled Components | Input values                      |
| Form Handling         | onSubmit                          |
| Conditional Props     | amountDisabled                    |
| Reusable Components   | InputBox                          |
| API Fetching          | Currency API                      |

### One small mistake in your code

Inside `InputBox.jsx`:

```jsx
{currencyOptions.map((currency) => (
   <option value={currency}>
      {currency}
   </option>
))}
```

React should have a `key` prop:

```jsx
{currencyOptions.map((currency) => (
   <option
      key={currency}
      value={currency}
   >
      {currency}
   </option>
))}
```

Otherwise React will show a warning in the console.

For someone who has just learned `useState`, `useEffect`, props, custom hooks, and component reuse, this project is a solid **8.5/10 beginner React project** and covers most of the fundamentals needed before moving to routing, context API, and state management.

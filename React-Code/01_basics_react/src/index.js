import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Youtube from './Youtube';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    <App />

    // this is also valid but not good practice
    // App()  
);
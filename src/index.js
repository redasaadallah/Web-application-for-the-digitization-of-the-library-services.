import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Wellcome from './wellcome.js';
import reportWebVitals from './reportWebVitals';
import Connect from './Connect';
import Inscrireetu from './Inscrireetu.js'
import Inscrireens from './Inscrireens.js'
import App from './App.js';
import Home from "./Home.js";
import Composants from './Composants.js';
import { BrowserRouter, Routes, Route } from "react-router-dom"; // ← make sure to import these
import Counter from './Counter.js';
import Test from './test.js';
import Test1 from './test1.js';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <BrowserRouter>
    <App />
  </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

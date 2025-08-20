import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import MobileApp from './MobileApp';
import './index.css';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(_jsxs(React.StrictMode, { children: [_jsx(App, {}), _jsx(MobileApp, {})] }));

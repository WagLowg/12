import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { GoogleOAuthProvider } from "@react-oauth/google";
import store from "./store/store.js";
import Home from "./pages/Home.jsx";
import Detail from "./pages/Detail.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import CreateOrEdit from "./pages/CreateOrEdit.jsx";
import "./index.css";

/**
 * Google OAuth Client ID
 * 
 * IMPORTANT: Replace with your actual Client ID from Google Console
 * 
 * Steps to get Client ID:
 * 1. Go to: https://console.cloud.google.com/apis/credentials
 * 2. Create OAuth 2.0 Client ID
 * 3. Add authorized redirect URI: http://localhost:5173
 * 4. Copy the Client ID and paste it below
 * 
 * Example format: "123456789-abcdefg.apps.googleusercontent.com"
 */
const GOOGLE_CLIENT_ID = "211543668083-fiutqiqo462tkpnhts104uq19ec3l91j.apps.googleusercontent.com";

// For testing with your accounts:
// Member: dangquanglong2601@gmail.com
// Admin: dangquanglong0603@gmail.com

/**
 * Root Component - Thiết lập toàn bộ ứng dụng
 * 
 * Bao gồm:
 * - Redux Provider: Cung cấp store cho toàn bộ app
 * - GoogleOAuthProvider: Cấu hình đăng nhập Google
 * - BrowserRouter: Quản lý routing
 */
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detail/:id" element={<Detail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/create" element={<CreateOrEdit />} />
            <Route path="/edit/:id" element={<CreateOrEdit />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </BrowserRouter>
      </GoogleOAuthProvider>
    </Provider>
  </React.StrictMode>
);

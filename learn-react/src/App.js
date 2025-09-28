import React, { useState } from "react";
import Login from "./Login";
import RegisterPage from "./Register"; 
import HomePage from "./HomePage";
import ForgotPassword from "./ForgotPassword";
import VerifyToken from "./VerifyToken";

function App() {
  const [page, setPage] = useState("login"); 

  return (
    <div>
      {page === "login" && (
        <Login
          goToRegister={() => setPage("register")}
          goToHome={() => setPage("home")}
          goToForgotPassword={() => setPage("forgot")}
        />
      )}

      {page === "register" && (
        <RegisterPage goToLogin={() => setPage("login")} />
      )}

      {page === "home" && (
        <HomePage goToLogin={() => setPage("login")} />
      )}

      {page === "forgot" && (
        <ForgotPassword goToVerifyToken={() => setPage("verify")} />
      )}

      {page === "verify" && (
        <VerifyToken goToLogin={() => setPage("login")} />
      )}
    </div>
  );
}

export default App;


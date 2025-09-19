import React from "react";
import style from "./Home.module.css";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className={style.main}>
      <form className={style.form}>
        <div className={style.box}>
          <h2>Welcome to PopX</h2>
          <p>
            Lorem ipsum dolor sit amet <br /> consectetur adipisicing elit.
          </p>
          <div className={style.btn}>
            <Link to="/register">Create Account</Link>
            <Link to="/login">Already Registered? Login</Link>
          </div>
        </div>
      </form>
    </div>
  );
}

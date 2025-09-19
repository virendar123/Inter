import React, { useState } from "react";
import style from "./Login.module.css";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className={style.main}>
      <form className={style.form}>
        <h2>
          Sign to your <br /> PopX account
        </h2>
        <p>
          Lorem ipsum dolor sit amet <br />
          consectetur adipisicing elit,
        </p>

        <div className={style.inputField}>
          <input type="email" placeholder=" " id="email" name="email" />
          <label htmlFor="email">
            Email address <sup>*</sup>
          </label>
        </div>

        <div className={style.inputField}>
          <input
            type="password"
            placeholder=" "
            id="password"
            name="password"
          />
          <label htmlFor="password">
            Password <sup>*</sup>
          </label>
        </div>

        <div className={style.bottomBtn}>
          <Link to="/account" type="submit" className={style.createAccount}>
            Login
          </Link>
        </div>
      </form>
    </div>
  );
}

import React, { useState } from "react";
import style from "./Signup.module.css";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({
    fullname: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // check if all fields are filled
    if (
      form.fullname &&
      form.phone &&
      form.email &&
      form.password &&
      form.company &&
      form.agency
    ) {
      navigate("/account"); // ✅ move to account page
    } else {
      alert("Please fill all fields"); // ⚠️ minimum feedback
    }
  };

  return (
    <div className={style.main}>
      <form className={style.form} onSubmit={handleSubmit}>
        <h2>
          Create your <br /> PopX account
        </h2>

        <div className={style.inputField}>
          <input
            type="text"
            placeholder=" "
            id="fullname"
            name="fullname"
            value={form.fullname}
            onChange={handleChange}
          />
          <label htmlFor="fullname">
            Full Name <sup>*</sup>
          </label>
        </div>

        <div className={style.inputField}>
          <input
            type="text"
            placeholder=" "
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
          <label htmlFor="phone">
            Phone number <sup>*</sup>
          </label>
        </div>

        <div className={style.inputField}>
          <input
            type="email"
            placeholder=" "
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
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
            value={form.password}
            onChange={handleChange}
          />
          <label htmlFor="password">
            Password <sup>*</sup>
          </label>
        </div>

        <div className={style.inputField}>
          <input
            type="text"
            placeholder=" "
            id="company"
            name="company"
            value={form.company}
            onChange={handleChange}
          />
          <label htmlFor="company">
            Company name <sup>*</sup>
          </label>
        </div>

        <p className={style.agency}>
          Are you an Agency?<sup>*</sup>
        </p>
        <div className={style.radioGroup}>
          <label>
            <input
              type="radio"
              name="agency"
              value="yes"
              checked={form.agency === "yes"}
              onChange={handleChange}
            />{" "}
            Yes
          </label>
          <label>
            <input
              type="radio"
              name="agency"
              value="no"
              checked={form.agency === "no"}
              onChange={handleChange}
            />{" "}
            No
          </label>
        </div>

        <div className={style.bottomBtn}>
          <button type="submit" className={style.createAccount}>
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
}

import React from "react";
import style from "./Account.module.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera } from "@fortawesome/free-solid-svg-icons"; // 👈 yeh import karo

export default function Account() {
  return (
    <div className={style.container}>
      <div className={style.header}>
        <h3>Account Settings</h3>
      </div>

      <div className={style.main}>
        <div className={style.top}>
          <div className={style.imageWrapper}>
            <img
              src="/profileImage.jpeg"
              alt="profile_image"
              className={style.image}
            />
            <div className={style.icon}>
              <FontAwesomeIcon icon={faCamera} color="white" />
            </div>
          </div>
          <p className={style.email}>Marry@Gmail.Com</p>
        </div>

        <div className={style.para}>
          <p className={style.desc}>
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
          <hr />
          <hr className={style.bottom} />
        </div>
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import menu from "../../assets/hamburger.svg";
import hamburger from "../../assets/logo.svg";
import live from "../../assets/live.svg";
import mic from "../../assets/mic.svg";
import apps from "../../assets/apps.svg";
import notification from "../../assets/notification.svg";
import search from "../../assets/Vector.png";

function Header() {
  return (
    <div className="h-[56px] flex justify-between items-center px-[16px] bg-[#212121] ">
      <div className="flex gap-3">
        <img src={menu} alt="" className="cursor-pointer" />
        <Link to="/">
          {" "}
          <img src={hamburger} alt="" />
        </Link>
      </div>
      <div className="flex items-center gap-[4px]">
        <div className="flex gap-[7px] py-[2px] pl-[1px] w-[426px]  bg-[#303030] rounded-[2px]">
          <input
            type="text"
            placeholder="Search"
            className="outline-none text-[#AAAAAA] pl-[8px] flex-1 bg-[#121212] "
          />

          <img src={search} alt="" className="px-[16px] py-[9px]" />
        </div>
        <div className="w-[40px] h-[40px] bg-[#000000] rounded-full flex items-center justify-center">
          <img src={mic} alt="" />
        </div>
      </div>
      <div className="flex gap-[8px] items-center">
        <img className="p-[8px]" src={live} alt="" />
        <img className="p-[8px]" src={apps} alt="" />
        <img className="p-[8px]" src={notification} alt="" />
        <Link to="/login" className="text-white">
          Login
        </Link>
      </div>
    </div>
  );
}

export default Header;

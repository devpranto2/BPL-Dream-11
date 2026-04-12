import React from "react";
import logo from '../../assets/logo.png'
import dollerIcon from "../../assets/DoubleDollar.png"
const Navbar = ({coin}) => {
  return (
    <div className=" mx-auto">
      <div className="navbar bg-base-100 shadow-sm">
        <div className="w-11/12 mx-auto flex">
            <div className="flex-1 w-20 h-20">
          <img className="" src={logo} alt="" />
        </div>
        <div className="flex ">
          <ul className="text-lg  text-gray-500 flex gap-4 menu-horizontal px-1 items-center">
            <li><a href="">Home</a></li>
            <li><a href="">Fixture</a></li>
            <li><a href="">Teams</a></li>
            <li><a href="">Schedules</a></li>
            <button className="btn">{coin} coin <img src={dollerIcon} alt="" /></button>
          </ul>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

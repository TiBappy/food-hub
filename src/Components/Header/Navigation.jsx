import React from "react";
import navImg from "../../assets/logo.png";

const Navigation = () => {
  return (
    <div>
      <header className="bg-linear-90 to-pink-300 from-purple-400 py-2">
        <nav className="flex justify-between items-center w-11/12 mx-auto ">
          <div className="nav-left flex items-center gap-2">
            <h3 className="text-2xl">Food Hub</h3>
            <img className="w-12 h-12" src={navImg} alt="" />
          </div>
          <div className="nav-middle">
            <ul className="flex gap-8 text-xl ">
              <li>Home</li>
              <li>About</li>
              <li>Foods</li>
              <li>Blogs</li>
              <li>Contact</li>
            </ul>
          </div>
          <div className="nav-right">
            <button className="btn btn-primary">Sign In</button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navigation;

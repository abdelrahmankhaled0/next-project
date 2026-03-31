import React from "react";
import Navigation from "./navigation";

const Header = () => {
  return (
    <header className="bg-black shadow-md">
      <div className="flex justify-between items-center px-10 py-5">
        <p>Logo</p>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;

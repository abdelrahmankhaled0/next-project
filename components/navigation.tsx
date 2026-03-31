"use client";

import ItemLink from "./link";

const Navigation = () => {
  // interface navItemTypes {
  //   name: string;
  //   path: string;
  // }
  const navItem = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "Products",
      path: "/products",
    },
    {
      name: "About",
      path: "/about",
    },
  ];
  
  return (
    <nav className="space-x-6">
      {navItem.map((item) => (
        <ItemLink key={item.path} {...item}/>
      ))}
    </nav>
  );
};

export default Navigation;

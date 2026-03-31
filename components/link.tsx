"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface itemTypes {
  path: string;
  name: string;
}

const ItemLink = (item: itemTypes) => {
  const usePath = usePathname();
  return (
    <Link
      className={
        usePath == item.path ? "text-amber-500" : "hover:text-gray-600"
      }
      href={item.path}
    >
      {item.name}
    </Link>
  );
};

export default ItemLink;

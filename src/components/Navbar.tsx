import React from "react";

interface NavbarProps {
  brand: string;
  links: { name: string; href: string }[];
}

const Navbar: React.FC<NavbarProps> = ({ brand, links }) => {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold">{brand}</h1>
      <ul className="flex gap-6">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="hover:text-yellow-400 transition-colors"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;

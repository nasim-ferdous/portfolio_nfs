import React from "react";

const Header = () => {
  return (
    <header className="py-8">
      <div className="flex justify-between items-center container mx-auto px-6 lg:px-8">
        <div className="font-extrabold text-2xl">Nasim Ferdous</div>
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center space-x-10 text-lg">
            <li>
              <a className="text-brand-purple font-semibold" href="#">
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-brand-purple transition-colors"
                href="#projects"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                className="hover:text-brand-purple transition-colors"
                href="#about"
              >
                About
              </a>
            </li>
            <li>
              <a
                className="hover:text-brand-purple transition-colors"
                href="#skills"
              >
                Skills
              </a>
            </li>
          </ul>
        </nav>
        <div data-purpose="theme-toggle">
          <button
            aria-label="Toggle theme"
            className="w-10 h-10 bg-brand-black rounded-full"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;

import React from "react";

const Header = (props) => {
  return (
    <>
      {/* <!-- Top Navigation (visible on small screens) --> */}
      <header className="md:hidden bg-white dark:bg-gray-800 shadow px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <i className="fa-solid fa-hourglass-half text-indigo-600 text-xl"></i>
          <span className="font-bold text-lg">{props.title}</span>
        </div>
        <i className="fa-solid fa-bars text-gray-600 dark:text-gray-300 text-xl"></i>
      </header>
    </>
  );
};

export default Header;

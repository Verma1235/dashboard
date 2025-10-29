import React from "react";

const Header = () => {
  return (
    <>
      {/* <!-- Header --> */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search for ..."
          className="border rounded-lg px-4 py-2 w-full sm:w-80 focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:border-gray-700 dark:placeholder-gray-400"
        />

        <div className="flex items-center space-x-5 text-gray-600 dark:text-gray-300">
          <i className="fa-regular fa-bell text-xl"></i>
          <i className="fa-regular fa-user text-xl"></i>
          <div className="w-10 h-10 bg-indigo-200 dark:bg-indigo-700 flex items-center justify-center rounded-full">
            <i className="fa-solid fa-user text-indigo-700 dark:text-indigo-200"></i>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;

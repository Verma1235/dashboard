import React from "react";
import Option from "./leftbar-components/Options.sidebar";

const Leftsidebar = ({title,optdata,changeMode,mode}) => {

  let modeprop=mode?"fa-solid fa-moon mr-3":"fa-solid fa-sun mr-3";
  return (
    <>
      {/* <!-- Left Sidebar --> */}
      <aside className="hidden md:flex w-64 bg-white dark:bg-gray-800 flex-col justify-between shadow-lg">
        <div>
          <div className="flex items-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <i className="fa-solid fa-hourglass-half text-xl text-indigo-600"></i>
            <span className="ml-3 font-bold text-lg dark:text-gray-100">
              {title}
            </span>
          </div>

          <nav className="mt-6">
            
            <a href="#" className="flex items-center px-6 py-3 hover:bg-gray-100 dark:hover:bg-gray-700" onClick={changeMode}><i className={modeprop}></i> Mode</a>
            {optdata.map((data, idx) => {
              return <Option key={idx} data={data} />;
            })}
          </nav>
        </div>

        <div className="m-6 bg-indigo-50 dark:bg-indigo-900/30 rounded-2xl p-4 text-center shadow-inner">
          <i className="fa-solid fa-rocket text-4xl text-indigo-600 mb-2"></i>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
            Upgrade your paid package to get the latest features
          </p>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
            UPGRADE NOW
          </button>
        </div>
      </aside>
    </>
  );
};

export default Leftsidebar;

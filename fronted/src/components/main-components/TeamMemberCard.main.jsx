import React from "react";

const TeamMemCard = (props) => {
  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex flex-col items-center ">
        <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mb-3">
          {/* <i className="fa-solid fa-user text-gray-500 text-2xl dark:text-gray-300"></i> */}
          <img
            src={props.data?.image}
            className="w-16 h-16 rounded-full object-cover"
          ></img>
        </div>
        <p className="font-semibold">{props.data?.name}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {props.data?.role}
        </p>
       
        <p className="text-xs text-gray-400 mt-1">
          {props.data.projectsAssigned} Assigned Projects
        </p>
         <button className="bg-green-900 text-white text-sm py-0 px-3 rounded-full hover:bg-green-600 mt-1">
          know more...
        </button>
      </div>
    </>
  );
};

export default TeamMemCard;

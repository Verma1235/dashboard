import React from "react";

const ProjectCard = () => {
  return (
    <>
      <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
        <h3 className="font-semibold">Graphic Design</h3>
        <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium mt-1">
          HIGH PRIORITY
        </p>
        <div className="mt-3 bg-gray-100 dark:bg-gray-700 h-2 rounded-full">
          <div className="bg-indigo-600 h-2 rounded-full w-1/2"></div>
        </div>
        <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
          Task Done: 15 / 30
        </p>
      </div>
    </>
  );
};

export default ProjectCard;

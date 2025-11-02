import React from "react";

const Rightsidebar = ({data}) => {
  return (
    <>
      {/* <!-- Right Sidebar --> */}
      <aside className="hidden lg:flex w-80 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 px-6 py-6 flex-col justify-between">
        <div>
          <div className="flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-indigo-200 dark:bg-indigo-700 rounded-full flex items-center justify-center">
              <img
            src={data[0]?.img}
            className="w-20 h-20 rounded-full object-cover"
          ></img>
            </div>
            <h3 className="font-semibold mt-3">{data[0]?.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {data[0]?.role}
            </p>
            <p className="text-xs text-gray-400 mt-1">
              {data[0]?.profileSetup}% completed your profile
            </p>
          </div>

          <div className="mt-8">
            <h4 className="font-semibold mb-2">Messages</h4>
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
              <div className="flex items-start space-x-3">
                <i className="fa-solid fa-user text-gray-400 dark:text-gray-500 mt-1"></i>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-100">
                    Brent Kirlin
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    How is the project going?
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fa-solid fa-user text-gray-400 dark:text-gray-500 mt-1"></i>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-100">
                    Ava Lindgren
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    The design is done
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-2">Invitations</h4>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
            You have 6 invitations
          </p>
          <div className="border dark:border-gray-700 p-3 rounded-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <i className="fa-solid fa-envelope text-indigo-600 dark:text-indigo-400"></i>
              <p className="text-sm">Stewart Hills invited you</p>
            </div>
            <i className="fa-solid fa-chevron-right text-gray-400 dark:text-gray-500"></i>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Rightsidebar;

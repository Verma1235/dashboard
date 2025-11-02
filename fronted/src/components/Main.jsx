import React from "react";
import Header from "./main-components/Header.main";
import TeamMemCard from "./main-components/TeamMemberCard.main";
import ProjectCard from "./main-components/ProjectCard.main";

const Main = ({TMdata,Proj_data}) => {
  return (
    <>
      {/* <!-- Main Content --> */}
      <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 overflow-y-auto h-screen scroll-smooth">
        <Header />
        {/* <!-- Team Members --> */}
        <section className="mt-8">
          <h2 className="text-xl font-semibold mb-4">Team Members</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            { TMdata.map((val,idx)=>{
              return  <TeamMemCard key={idx} data={val}/>
            })}
{/*            
            <TeamMemCard />
            <TeamMemCard />
            <TeamMemCard />
            <TeamMemCard />
            <TeamMemCard /> */}
     
          </div>
        </section>

        {/* <!-- My Projects --> */}
        <section className="mt-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">My Projects</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 hidden sm:block">
              <i className="fa-regular fa-calendar"></i> July, 2020
            </p>
          </div>
          {/* projects assigned card */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* project card list */}

            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />
            <ProjectCard />

            <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
              <h3 className="font-semibold">Web Design</h3>
              <p className="text-xs text-yellow-600 dark:text-yellow-400 font-medium mt-1">
                MEDIUM PRIORITY
              </p>
              <div className="mt-3 bg-gray-100 dark:bg-gray-700 h-2 rounded-full">
                <div className="bg-yellow-500 h-2 rounded-full w-1/4"></div>
              </div>
              <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
                Task Done: 05 / 50
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
              <h3 className="font-semibold">Logo Design</h3>
              <p className="text-xs text-gray-500 font-medium mt-1">
                LOW PRIORITY
              </p>
              <div className="mt-3 bg-gray-100 dark:bg-gray-700 h-2 rounded-full"></div>
              <p className="text-xs mt-1 text-gray-500 dark:text-gray-400">
                Task Done: 00 / 10
              </p>
            </div>


          </div>
        </section>
      </main>
    </>
  );
};

export default Main;

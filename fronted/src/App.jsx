import { useEffect, useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Main from "./components/Main";
import Rightsidebar from "./components/Rightsidebar";
import Leftsidebar from "./components/Leftsidebar";

function App() {
  const [SideBarOptList, setSideBarOptList] = useState([]);
  const [TeamMdata, setTeamMdata] = useState([]);
  const [RightUserData, setRightUserData] = useState([]);
  const [mode, setmode] = useState(true);
  const [projectsData, setprojectsData] = useState([]);

  let sortname = "TechQv";
  let fullName = "Tech Quantum verma";

  useEffect(() => {
    // sidebar static array options
    let LeftSideBArOptions = [
      {
        optname: "Dashboard",
        iconname: "fa-table-columns",
        link: "#",
        active: 1,
      },
      {
        optname: "Projects",
        iconname: "fa-diagram-project",
        link: "#",
        active: 0,
      },
      {
        optname: "Messages",
        iconname: "fa-message",
        link: "#",
        active: 0,
      },
      {
        optname: "Accounts",
        iconname: "fa-user",
        link: "#",
        active: 0,
      },
      {
        optname: "Tasks",
        iconname: "fa-list-check",
        link: "#",
        active: 0,
      },
      {
        optname: "Settings",
        iconname: "fa-gear",
        link: "#",
        active: 0,
      },
      {
        optname: "Contact",
        iconname: "fa-address-book",
        link: "#",
        active: 0,
      },
    ];
    setSideBarOptList(LeftSideBArOptions);
    // team meber static data array
    const teamMembers = [
      {
        id: 1,
        name: "Jaiden Keebler",
        role: "UI/UX Designer",
        projectsAssigned: 2,
        skills: ["Figma", "Adobe XD", "Sketch", "HTML", "CSS"],
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      },
      {
        id: 2,
        name: "Norris Shields",
        role: "Web Developer",
        projectsAssigned: 7,
        skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
        image: "https://randomuser.me/api/portraits/men/46.jpg",
      },
      {
        id: 3,
        name: "Savanah Hegmann",
        role: "Frontend Developer",
        projectsAssigned: 4,
        skills: ["React", "TypeScript", "Next.js", "Sass"],
        image: "https://randomuser.me/api/portraits/women/65.jpg",
      },
      {
        id: 4,
        name: "Brent Kirlin",
        role: "Backend Engineer",
        projectsAssigned: 5,
        skills: ["Node.js", "Express.js", "MongoDB", "PostgreSQL"],
        image: "https://randomuser.me/api/portraits/men/22.jpg",
      },
      {
        id: 5,
        name: "Ava Lindgren",
        role: "Full Stack Developer",
        projectsAssigned: 3,
        skills: ["React", "Node.js", "GraphQL", "Docker", "AWS"],
        image: "https://randomuser.me/api/portraits/women/51.jpg",
      },
      {
        id: 6,
        name: "Genesis Emmerich",
        role: "Product Manager",
        projectsAssigned: 6,
        skills: ["Agile", "Scrum", "Jira", "Figma"],
        image: "https://randomuser.me/api/portraits/men/32.jpg",
      },
      {
        id: 7,
        name: "Stewart Hills",
        role: "DevOps Engineer",
        projectsAssigned: 4,
        skills: ["AWS", "Kubernetes", "CI/CD", "Terraform"],
        image: "https://randomuser.me/api/portraits/men/56.jpg",
      },
      {
        id: 8,
        name: "Eliana Novak",
        role: "Backend Developer",
        projectsAssigned: 3,
        skills: ["Node.js", "Express.js", "MySQL", "Redis"],
        image: "https://randomuser.me/api/portraits/women/72.jpg",
      },
      {
        id: 9,
        name: "Lucas Varela",
        role: "Mobile App Developer",
        projectsAssigned: 5,
        skills: ["React Native", "Flutter", "Firebase", "TypeScript"],
        image: "https://randomuser.me/api/portraits/men/81.jpg",
      },
    ];
    setTeamMdata(teamMembers);
    // logined user
    const userData = [
      {
        name: "Dinesh verma",
        role: "Backend + Fronted Engineer",
        profileSetup: 50,
        img: "https://randomuser.me/api/portraits/men/46.jpg",
      },
    ];
    setRightUserData(userData);
    // project data
    const Projects = [
      {
        projectName: "Graphic Design",
        level: 0,
        Tot_tasks: 15,
        Com_tasks: 5,
        Task_ass_Id: "",
      },
      {
        projectName: "Graphic Design",
        level: 0,
        Tot_tasks: 15,
        Com_tasks: 5,
        Task_ass_Id: "",
      },
      {
        projectName: "Graphic Design",
        level: 0,
        Tot_tasks: 15,
        Com_tasks: 5,
        Task_ass_Id: "",
      },
      {
        projectName: "Graphic Design",
        level: 0,
        Tot_tasks: 15,
        Com_tasks: 5,
        Task_ass_Id: "",
      },
      {
        projectName: "Graphic Design",
        level: 0,
        Tot_tasks: 15,
        Com_tasks: 5,
        Task_ass_Id: "",
      },
    ];

    setprojectsData(Projects);
  }, []);

  // dark mode apply property
  useEffect(() => {
    document.querySelector("html").style.transition = "0.5s all";
    if (mode) {
      document.querySelector("html").classList.add("dark");
    } else {
      document.querySelector("html").classList.remove("dark");
    }
  }, [mode]);

  // dark mode toggle
  function changeMode() {
    setmode(!mode);
  }

  // return all components
  return (
    <>
      <Header title={fullName} />
      <div className="flex flex-1 flex-col md:flex-row">
        <Leftsidebar
          title={sortname}
          optdata={SideBarOptList}
          changeMode={changeMode}
          mode={mode}
        />
        <Main TMdata={TeamMdata}  Proj_data={projectsData}/>
        <Rightsidebar data={RightUserData} />
      </div>
    </>
  );
}

export default App;

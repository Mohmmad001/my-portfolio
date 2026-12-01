import "./App.css";
import NavBar from "./NavBar.jsx";
import Container from "./Container.jsx";
import Intro from "./Intro.jsx";
import About from "./About.jsx";
import Projects from "./Projects.jsx";
import Skills from "./Skills.jsx";
import Contact from "./Contact.jsx";

import galaxy from "./assets/galaxy.mp4";
import blackhole from "./assets/blackhole.mp4";
import project1 from "./assets/project1.mp4";
import project2 from "./assets/typetest.mp4";
import project3 from "./assets/personalDatabase.mp4";
import project4 from "./assets/podcast.mp4";

import { createContext } from "react";

// Create context outside App
export const ProjectsContext = createContext([]);

function App() {
  const projects = [
    {
      title: "Crypto Tracker",
      description:
        "A responsive cryptocurrency tracker that retrieves real-time market data through the CoinGecko API. Uses React Context API for shared state management, React Router for navigation, and Recharts to display interactive price charts.",
      video: project1,
      github: "https://github.com/Mohmmad001/Crypto-Price-Website",
      demo: "https://steady-bombolone-1c733f.netlify.app/",
    },
    {
      title: "Typing Speed Test",
      description:
        "An interactive typing test application that calculates typing speed (WPM) and accuracy in real time. Uses JavaScript event handling, DOM manipulation, timers, and localStorage to manage test sessions and save personal-best scores.",
      video: project2,
      github: "https://github.com/Mohmmad001/typing-test",
      demo: "https://mohmmad001.github.io/typing-test/",
    },
    {
      title: "Personal Database Manager",
      description:
        "A command-line database management application that allows users to create databases and perform CRUD operations on records. Uses Python file handling and CSV storage to organize data, with automated tests to verify functionality.",
      video: project3,
      github: "https://github.com/Mohmmad001/Personal-Database-manager-",
      demo: "https://github.com/Mohmmad001/Personal-Database-manager-",
    },
    {
      title: "Podcast Player",
      description:
        "A podcast streaming application built with React, featuring audio playback controls, a searchable podcast library, and customizable playlists. Implements shared state management using Context API, dynamic UI updates with React Hooks, client-side routing with React Router, and audio playback using the HTML5 Audio API.",
      video: project4,
      github: "https://github.com/Mohmmad001/simple-Podcast-Player-in-react",
      demo: "https://sunny-gumption-acb374.netlify.app/",
    },
  ];

  return (
    <>
      <div className="background">
        <video
          src={galaxy}
          className="galaxy"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
        <video
          src={blackhole}
          className="blackhole"
          muted
          loop
          playsInline
          preload="none"
        />
      </div>

      <NavBar />

      <ProjectsContext.Provider value={projects}>
        <Container>
          <Intro />
          <About />
          <Projects />
          <Skills></Skills>
          <Contact></Contact>
        </Container>
      </ProjectsContext.Provider>
    </>
  );
}

export default App;

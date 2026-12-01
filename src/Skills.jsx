import "./Skills.css";
import brain from "./assets/brain.png";
import TerminalIcon from "@mui/icons-material/Terminal";
import LaptopIcon from "@mui/icons-material/Laptop";

import html from "./assets/html.png";
import css from "./assets/css.png";
import js from "./assets/javascript.png";
import figma from "./assets/figma.png";
import tawiland from "./assets/tawiland.png";

const skillsList = [html, css, js, figma, tawiland];
const doubled = [...skillsList, ...skillsList];
const skillsImage = doubled.map((src, i) => <img src={src} alt="" key={i} />);

export default function Skills() {
  return (
    <div className="section autoBlur" id="Skills">
      <h2 className="section-title">My Skills</h2>

      <div className="skills">
        <div className="skills-sec">
          <div className="problem-solver">
            <div className="title">
              Problem Solver
              <TerminalIcon />
            </div>

            <div className="desc">
              Solid foundation in Data Structures, Algorithms, and logical
              thinking, built through C++ and Java projects. I enjoy tackling
              challenging problems and finding efficient solutions.
            </div>
          </div>

          <div className="brain-sec">
            <img src={brain} alt="Brain illustration" />
          </div>

          <div className="developer">
            <div className="title">
              Developer
              <LaptopIcon />
            </div>

            <div className="desc">
              Building websites with JavaScript and React, and using C++, Java
              and Python in my coursework. Exploring new technologies and
              turning ideas into functional applications.
            </div>
          </div>
        </div>

        <div className="skills-wrapper">
          <div className="skills-list">{skillsImage}</div>
        </div>
      </div>
    </div>
  );
}

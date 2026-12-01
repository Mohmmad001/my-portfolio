import "./NavBar.css";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import logo from "./assets/logo.png";

export default function NavBar() {
  const scrollToSection = (e, id) => {
    e.preventDefault();

    document.getElementById(id).scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="Header">
      <div className="logo">
        <a href="#">
          <img src={logo} alt="MH Logo" />
        </a>
      </div>

      <div className="Nav-bar">
        <div className="About-head">
          <a href="#About" onClick={(e) => scrollToSection(e, "About")}>
            About
          </a>
        </div>

        <div className="Skills">
          <a href="#Skills" onClick={(e) => scrollToSection(e, "Skills")}>
            Skills
          </a>
        </div>

        <div className="Projects">
          <a href="#Projects" onClick={(e) => scrollToSection(e, "Projects")}>
            Projects
          </a>
        </div>
      </div>

      <div className="Socials">
        <a
          href="https://github.com/Mohmmad001"
          target="_blank"
          rel="noreferrer"
        >
          <GitHubIcon />
        </a>

        <a
          href="https://www.linkedin.com/in/mohammad-naser-0b8bb832a/"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
}

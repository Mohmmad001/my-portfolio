import "./Intro.css";
import DiamondIcon from "@mui/icons-material/Diamond";
import hero from "./assets/hero-video.mp4";
import SendIcon from "@mui/icons-material/Send";
import DownloadIcon from "@mui/icons-material/Download";

export default function Intro() {
  return (
    <div className="intro">
      <div className="first-sec">
        <div className="job-desc">
          <DiamondIcon />
          <span>web developer portfolio</span>
        </div>

        <div className="title ">Developing ideas into digital experiences.</div>

        <div className="desc">
          I'm a Computer Science student at HTU learning web development with
          React. I'm looking for an internship where I can gain practical
          experience. Take a look at my skills and projects.
        </div>

        <div className="hero-buttons">
          <a className="Contact contact-button" href="#Contact">
            <SendIcon /> Contact me
          </a>

          <a
            className="Contact cv-button"
            href="/Mohammad_Naser_CV.pdf"
            download="Mohammad_Naser_CV.pdf"
          >
            <DownloadIcon /> Download CV
          </a>
        </div>
      </div>

      <div className="second-sec">
        <video
          src={hero}
          muted
          loop
          playsInline
          preload="none"
          type="video/mp4"
        />
      </div>

      <div className="scroll"></div>
    </div>
  );
}

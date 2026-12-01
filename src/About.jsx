import "./About.css";
import portal from "./assets/portal.png";
import stack from "./assets/stack.png";
import globe from "./assets/glob_alpha.webm";
import code from "./assets/code1.png";

export default function About() {
  return (
    <div className="section autoBlur" id="About">
      <h2 className="section-title">About Me</h2>

      <div className="About">
        <div className="About-me">
          <img src={portal} alt="" />
          <div className="title">Hello there, I'm Mohammad</div>
          <div className="desc">
            I'm a Computer Science student at HTU who enjoys building things
            and learning how technology works.
          </div>
        </div>

        <div className="tech-stack">
          <img src={stack} alt="" />
          <div className="title">Tech stack</div>
          <div className="desc">
            I'm learning the MERN stack, with React and JavaScript as my main
            tools.
          </div>
        </div>

        <div className="work-flexability">
          <video src={globe} muted loop playsInline preload="none"></video>

          <div className="title">Time zone and location</div>
          <div className="desc">
            I'm based in Jordan, but flexible to work across different time
            zones and locations.
          </div>

          <a
            className="contact"
            href="#Contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("Contact").scrollIntoView({
                behavior: "smooth",
                block: "center",
              });
            }}
          >
            Contact me
          </a>
        </div>

        <div className="passion-coding">
          <img src={code} alt="" />

          <div className="title">My passion for coding</div>
          <div className="desc">
            I enjoy solving problems and building things through code. I'm
            still early in my journey, but I love learning new technologies and
            improving my skills through practical projects.
          </div>
        </div>
      </div>
    </div>
  );
}

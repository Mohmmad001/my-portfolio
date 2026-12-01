import "./Contact.css";
import EmailIcon from "@mui/icons-material/Email";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import DownloadIcon from "@mui/icons-material/Download";

export default function Contact() {
  return (
    <div className="portfolio-contact autoBlur" id="Contact">
      <div className="portfolio-contact-heading">
        <h1>Let's Connect</h1>
        <p>
          I'm looking for a software development internship. If you have an
          opportunity or just want to say hello, feel free to reach out!
        </p>
      </div>

      <div className="portfolio-contact-links">
        <a href="mailto:moh.dev0101@gmail.com">
          <EmailIcon />
          <span>Email Me</span>
        </a>

        <a
          href="https://github.com/Mohmmad001"
          target="_blank"
          rel="noreferrer"
        >
          <GitHubIcon />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/mohammad-naser-0b8bb832a/"
          target="_blank"
          rel="noreferrer"
        >
          <LinkedInIcon />
          <span>LinkedIn</span>
        </a>

        <a href="/Mohammad_Naser_CV.pdf" download="Mohammad_Naser_CV.pdf">
          <DownloadIcon />
          <span>Download CV</span>
        </a>
      </div>

      <footer className="portfolio-contact-footer">
        Designed & Built by Me © 2026
      </footer>
    </div>
  );
}

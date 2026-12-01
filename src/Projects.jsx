
import "./Projects.css";
import { useContext, useEffect } from "react";
import { ProjectsContext } from "./App";
import GitHubIcon from "@mui/icons-material/GitHub";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";

export default function Projects() {
  const projects = useContext(ProjectsContext);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches;
    const videos = document.querySelectorAll(".project video");

    // Load clips ahead of time, but only when a project approaches the viewport.
    const loadObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting && !video.src) {
            video.src = video.dataset.src;
            video.load();
          }
        });
      },
      { rootMargin: "450px 0px", threshold: 0.01 }
    );

    videos.forEach((video) => loadObserver.observe(video));

    // On touch devices, playback follows actual visibility.
    let playObserver;

    if (isTouch) {
      playObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const video = entry.target;

            if (entry.isIntersecting) {
              if (!video.src) {
                video.src = video.dataset.src;
                video.load();
              }

              video.play().catch(() => {});
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.35 }
      );

      videos.forEach((video) => playObserver.observe(video));
    }

    return () => {
      loadObserver.disconnect();
      playObserver?.disconnect();
    };
  }, []);

  return (
    <div className="section" id="Projects">
      <h2 className="section-title">My Projects</h2>

      <p className="desktop-notice">
        <span>💻</span> For the best experience, view this page on a laptop or desktop.
      </p>

      <div className="project-section">
        {projects.map((obj, index) => (
          <div
            className={`project project-${index + 1} autoBlur`}
            key={obj.title}
          >
            <div className="video">
              <video
                data-src={obj.video}
                preload="none"
                muted
                loop
                playsInline
                onMouseEnter={(e) => {
                  const video = e.currentTarget;

                  if (!video.src) {
                    video.src = video.dataset.src;
                    video.load();
                  }

                  video.play().catch(() => {});
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.pause();
                  e.currentTarget.currentTime = 0;
                }}
              />
            </div>

            <div className="info">
              <div className="title">{obj.title}</div>

              <div className="project-desc">
                {obj.description}
              </div>

              <div className="links">
                <a
                  className="demo"
                  href={obj.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <OpenInNewIcon /> Live Demo
                </a>

                <a
                  className="github"
                  href={obj.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon /> GitHub
                </a>
              </div>
            </div>
          </div>
        ))}

        <div className="github-cta">
          <p>Explore more of my projects on GitHub!</p>

          <a
            className="github"
            href="https://github.com/Mohmmad001"
            target="_blank"
            rel="noreferrer"
          >
            <GitHubIcon /> My GitHub
          </a>
        </div>
      </div>
    </div>
  );
}

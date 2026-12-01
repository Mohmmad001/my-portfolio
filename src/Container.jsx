import { useEffect } from "react";
import "./Container.css";

export default function Container({ children }) {
  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );


    document.querySelectorAll(".autoBlur").forEach((element) => revealObserver.observe(element));


    // Play decorative videos only while they are close to the viewport.
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { rootMargin: "150px", threshold: 0.01 },
    );


    document
      .querySelectorAll(".blackhole, .second-sec video, .work-flexability video")
      .forEach((video) => videoObserver.observe(video));


    // Pause the fixed galaxy video during active scrolling, then resume after a pause.
    const galaxy = document.querySelector(".galaxy");
    let resumeTimer;
    const onScroll = () => {
      if (!galaxy) return;
      galaxy.pause();
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (!document.hidden) galaxy.play().catch(() => {});
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Pause decorative video playback when the tab is hidden.
    const onVisibilityChange = () => {
      if (document.hidden) {
        document.querySelectorAll("video").forEach((video) => video.pause());
      } else {
        document.querySelectorAll(".galaxy, .blackhole, .second-sec video, .work-flexability video")
          .forEach((video) => {
            const rect = video.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) video.play().catch(() => {});
          });
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      revealObserver.disconnect();
      videoObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.clearTimeout(resumeTimer);
    };
  }, []);


  return (
    <div className="Container">
      <div className="content">{children}</div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import "./styles/About.css";
import gsap from "gsap-trial";
import { ScrollTrigger } from "gsap-trial/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!aboutRef.current) return;

    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 85%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className="about-section" id="about" ref={aboutRef}>
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Full-stack developer with hands-on experience in MERN applications and real dataset processing. Skilled in API
          development, authentication, databases, dashboards, and cross-team collaboration. Seeking roles where I can contribute
          to organizational growth with maintainable and optimized code.
        </p>
        <h4>Education</h4>
        <p>Zeal College of Engineering and Research, Pune - Bachelor of Engineering in Computer Engineering (2022–2026)</p>
        <p>Muktangan English School & Jr College, PVG - HSC (2021–2022), SSC (2019–2020)</p>
        <h4>Achievements</h4>
        <p>• 1st Runner-up – Snapchat AR/VR Hackathon, Mumbai</p>
        <p>• 1st Runner-up – National Level Coding Hackathon, RV University, Bengaluru</p>
        <h4>Leadership & Activities</h4>
        <p>Managed and executed large concerts, esports tournaments, and events. Competed in multiple national-level hackathons, building solutions under strict timelines in team environments. Coordinated sponsors, artists, and on-ground operations. Strengthened communication, leadership, crisis management, team coordination and cross-team collaboration skills.</p>
      </div>
    </div>
  );
};

export default About;

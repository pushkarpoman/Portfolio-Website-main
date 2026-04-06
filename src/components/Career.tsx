import { useEffect, useRef } from "react";
import "./styles/Career.css";
import gsap from "gsap-trial";
import { ScrollTrigger } from "gsap-trial/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Career = () => {
  const careerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!careerRef.current) return;

    gsap.fromTo(
      careerRef.current,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: careerRef.current,
          start: "top 95%",
          end: "top 30%",
          toggleActions: "play none none none",
          scrub: false,
          markers: false,
        },
      }
    );
  }, []);

  return (
    <div className="career-section section-container" ref={careerRef}>
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Web Development Intern</h4>
                <h5>Edunet Foundation, Pune</h5>
              </div>
            </div>
            <p>
              • Built production-ready food delivery web app using MERN stack
              • Created and validated REST APIs, implemented JWT authentication
              • Deployed services to cloud platforms, optimized React UI
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Developer Intern</h4>
                <h5>Rubicon, Pune</h5>
              </div>
            </div>
            <p>
              • Developed e-commerce backend logic using Django fundamentals
              • Processed structured data and built automation modules
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Data Analyst</h4>
                <h5>YuDi IT Services Pvt Ltd</h5>
              </div>
            </div>
            <p>
              • Collected, cleaned, and analyzed data to drive business decisions
              • Used SQL, Microsoft Excel, Power BI, and Tableau for reporting and visualization
              • Identified trends, created reports, and communicated insights for stakeholder action
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Engineering Intern (SDE)</h4>
                <h5>Dessar Systems, Pune</h5>
              </div>
            </div>
            <p>
              • Developed scalable backend features and reusable modules
              • Optimized database queries and API performance
              • Debugged production issues and contributed to code reliability
              • Worked in Agile teams, participated in code reviews
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

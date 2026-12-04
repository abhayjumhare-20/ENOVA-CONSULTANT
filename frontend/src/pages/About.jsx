import {
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Lightbulb,
  Users,
  ArrowRight,
  ArrowUpRight,
  Mail,
} from "lucide-react";

import { Link } from "react-router-dom";

import director from "../assets/team/director.jpg";
import sneha from "../assets/team/codirector-sneha.jpg";
import rohit from "../assets/team/codirector-rohit.jpg";
import priya from "../assets/team/senior-consultant.jpg";
import aman from "../assets/team/consultant.jpg";
import neha from "../assets/team/operations-manager.jpg";

const teamMembers = [
  {
    name: "Abhay Jumhare",
    role: "Director",
    description:
      "Visionary leader focused on innovation, business development and long-term growth.",
    image: director,
  },
  {
    name: "Sneha Sharma",
    role: "Co-Director",
    description:
      "Strategic thinker focused on building sustainable solutions and strong client relationships.",
    image: sneha,
  },
  {
    name: "Rohit Verma",
    role: "Co-Director",
    description:
      "Bringing expertise in business strategy, planning and operational excellence.",
    image: rohit,
  },
  {
    name: "Priya Singh",
    role: "Senior Consultant",
    description:
      "Specialized in market research and business consulting with a data-driven approach.",
    image: priya,
  },
  {
    name: "Aman Gupta",
    role: "Consultant",
    description:
      "Focused on technology solutions, business improvement and digital transformation.",
    image: aman,
  },
  {
    name: "Neha Patel",
    role: "Operations Manager",
    description:
      "Ensuring smooth operations and delivering a consistent client experience.",
    image: neha,
  },
];

function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">ABOUT ENOVA</span>

          <h1>
            Building Clarity.
            <span className="text-teal"> Creating Progress.</span>
          </h1>

          <p>
            We help businesses understand their challenges, explore
            opportunities and move forward with confidence.
          </p>
        </div>
      </section>

      <section className="about-section">
        <div className="container about-grid">
          <div className="about-left">
            <span className="eyebrow">
              <span className="eyebrow-line"></span>
              WHO WE ARE
            </span>

            <h2>
              A Consulting Partner for Your
              <span className="text-teal"> Next Chapter.</span>
            </h2>
          </div>

          <div className="about-right">
            <p className="section-description">
              ENOVA CONSULTANT is a business consulting partner focused
              on helping organizations approach challenges with clarity
              and practical thinking.
            </p>

            <p className="section-description" style={{ marginTop: 18 }}>
              Our approach emphasizes understanding business
              requirements, identifying opportunities and developing
              solutions aligned with business goals.
            </p>

            <Link to="/contact" className="text-link">
              Connect With Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line"></span>
                WHAT GUIDES US
              </span>

              <h2>
                Our Purpose &
                <span className="text-teal"> Principles.</span>
              </h2>
            </div>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <Target size={30} />
              <h3>Our Mission</h3>
              <p>
                To help businesses make informed decisions through
                structured thinking and practical consulting.
              </p>
            </div>

            <div className="value-card">
              <Eye size={30} />
              <h3>Our Vision</h3>
              <p>
                To be a trusted consulting partner for businesses
                seeking clarity, improvement and sustainable progress.
              </p>
            </div>

            <div className="value-card">
              <Heart size={30} />
              <h3>Our Values</h3>
              <p>
                We value transparency, collaboration, responsibility
                and a commitment to meaningful outcomes.
              </p>
            </div>

            <div className="value-card">
              <ShieldCheck size={30} />
              <h3>Trust & Integrity</h3>
              <p>
                We believe in honest communication, responsible
                decisions and building lasting professional relationships.
              </p>
            </div>

            <div className="value-card">
              <Lightbulb size={30} />
              <h3>Innovation</h3>
              <p>
                We encourage fresh thinking and practical ideas to
                approach business challenges.
              </p>
            </div>

            <div className="value-card">
              <Users size={30} />
              <h3>Collaboration</h3>
              <p>
                We believe meaningful progress comes from understanding
                people and working together.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* MEET OUR TEAM */}
      <section className="team-section">
        <div className="container">
          <div className="team-heading">
            <span className="eyebrow">THE PEOPLE BEHIND ENOVA</span>

            <h2>
              Meet Our <span className="text-teal">Team.</span>
            </h2>

            <p>
              Meet the people working together to create meaningful
              solutions and help businesses move forward.
            </p>
          </div>

          {/* LEADERSHIP TEAM */}
          <h3 className="team-subheading">Our Leadership</h3>

          <div className="team-leadership">
            {teamMembers.slice(0, 3).map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="team-info">
                  <span className="team-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>

                  <div className="team-socials">
                    <a href="mailto:info@enovaconsultant.com">
                      <Mail size={17} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* OTHER TEAM MEMBERS */}
          <h3 className="team-subheading">Our Team</h3>

          <div className="team-grid">
            {teamMembers.slice(3).map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>

                <div className="team-info">
                  <span className="team-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p>{member.description}</p>

                  <div className="team-socials">
                    <a href="mailto:info@enovaconsultant.com">
                      <Mail size={17} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">LET'S WORK TOGETHER</span>
            <h2>
              Let's Build Something
              <span> Meaningful.</span>
            </h2>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Contact Us <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;

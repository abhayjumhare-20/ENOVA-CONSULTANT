
import {
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Lightbulb,
  Users,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import teamData from "../data/teamData";

function About() {
  const leadershipMembers = teamData.filter(
    (member) => member.category === "leadership"
  );

  const teamMembers = teamData.filter(
    (member) => member.category === "team"
  );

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

            <p
              className="section-description"
              style={{ marginTop: 18 }}
            >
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

          {/* LEADERSHIP */}
          {leadershipMembers.length > 0 && (
            <>
              <h3 className="team-subheading">Our Leadership</h3>

              <div className="team-leadership">
                {leadershipMembers.map((member) => (
                  <Link
                    to={`/team/${member.slug}`}
                    className="team-card"
                    key={member.id}
                  >
                    <div className="team-image">
                      <img
                        src={member.image}
                        alt={member.name}
                      />
                    </div>

                    <div className="team-info">
                      <span className="team-role">
                        {member.designation}
                      </span>

                      <h3>{member.name}</h3>

                      <p>{member.shortDescription}</p>

                      <span className="team-view-profile">
                        View Profile <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}

          {/* OTHER TEAM MEMBERS */}
          {teamMembers.length > 0 && (
            <>
              <h3 className="team-subheading">Our Team</h3>

              <div className="team-grid">
                {teamMembers.map((member) => (
                  <Link
                    to={`/team/${member.slug}`}
                    className="team-card"
                    key={member.id}
                  >
                    <div className="team-image">
                      <img
                        src={member.image}
                        alt={member.name}
                      />
                    </div>

                    <div className="team-info">
                      <span className="team-role">
                        {member.designation}
                      </span>

                      <h3>{member.name}</h3>

                      <p>{member.shortDescription}</p>

                      <span className="team-view-profile">
                        View Profile <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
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

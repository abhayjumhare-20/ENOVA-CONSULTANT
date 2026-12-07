import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import teamData from "../data/teamData";

function TeamProfile() {
  const { slug } = useParams();

  const member = teamData.find(
    (person) => person.slug === slug
  );

  if (!member) {
    return (
      <section className="team-profile-section">
        <div className="container team-profile-not-found">
          <h1>Profile Not Found</h1>
          <p>The team member profile you're looking for doesn't exist.</p>

          <Link to="/about" className="btn btn-primary">
            <ArrowLeft size={17} /> Back to About
          </Link>
        </div>
      </section>
    );
  }

  const detailSections = [
    { title: "Areas of Expertise", items: member.expertise },
    { title: "Professional Experience", items: member.experience },
    { title: "Key Responsibilities", items: member.responsibilities },
    { title: "Education", items: member.education },
    { title: "Achievements", items: member.achievements },
  ];

  return (
    <>
      <Helmet>
        <title>{member.name} | ENOVA CONSULTANT</title>
        <meta
          name="description"
          content={member.shortDescription}
        />
      </Helmet>

      <section className="team-profile-section">
        <div className="container">
          <Link to="/about" className="profile-back-link">
            <ArrowLeft size={17} />
            Back to Our Team
          </Link>

          <div className="team-profile-card">
            <div className="team-profile-image">
              <img src={member.image} alt={member.name} />
            </div>

            <div className="team-profile-content">
              <span className="eyebrow">
                {member.category === "leadership"
                  ? "ENOVA LEADERSHIP"
                  : "MEET OUR TEAM"}
              </span>

              <h1>{member.name}</h1>

              <h2>{member.designation}</h2>

              <p className="team-profile-description">
                {member.shortDescription}
              </p>

              <div className="team-profile-socials">
                {member.email && (
                  <a href={`mailto:${member.email}`}>
                    <Mail size={18} />
                    Email
                  </a>
                )}

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>in</span>
                    LinkedIn
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="team-profile-details">
            <div className="team-profile-about">
              <span className="eyebrow">PROFILE OVERVIEW</span>
              <h2>
                About <span className="text-teal"> {member.name}.</span>
              </h2>
              <p>{member.about}</p>
            </div>

            {detailSections.map(
              (section) =>
                section.items?.length > 0 && (
                  <div
                    className="team-detail-section"
                    key={section.title}
                  >
                    <h3>{section.title}</h3>

                    <ul>
                      {section.items.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )
            )}
          </div>

          <div className="team-profile-cta">
            <div>
              <h2>Connect With ENOVA CONSULTANT</h2>
              <p>
                Have a business enquiry or want to work with our team?
              </p>
            </div>

            <Link to="/contact" className="btn btn-primary">
              Contact Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default TeamProfile;

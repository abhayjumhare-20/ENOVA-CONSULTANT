import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Lightbulb,
  TrendingUp,
  BriefcaseBusiness,
  Settings,
  Users,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const services = [
  {
    icon: Target,
    title: "Business Consulting",
    description:
      "Practical business guidance to help organizations solve challenges and build sustainable growth.",
  },
  {
    icon: Lightbulb,
    title: "Strategy & Planning",
    description:
      "Build clear business objectives, strategic priorities and actionable plans.",
  },
  {
    icon: TrendingUp,
    title: "Growth & Marketing",
    description:
      "Discover opportunities to strengthen market presence and accelerate growth.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Financial Advisory",
    description:
      "Make informed financial decisions through better planning and analysis.",
  },
  {
    icon: Settings,
    title: "Technology Solutions",
    description:
      "Improve business processes with practical technology-driven solutions.",
  },
  {
    icon: Users,
    title: "Management Consulting",
    description:
      "Improve organizational processes, coordination and management practices.",
  },
];

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-grid-pattern"></div>

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              <span className="eyebrow-line"></span>
              CONSULTING · STRATEGY · GROWTH
            </div>

            <h1>
              Transforming
              <br />
              Ideas Into
              <br />
              <span className="heading-accent">Business Growth.</span>
            </h1>

            <p className="hero-description">
              We help businesses discover opportunities, overcome
              challenges and build a clear path toward sustainable
              success through practical consulting and strategic thinking.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Let's Talk <ArrowUpRight size={18} />
              </Link>

              <Link to="/services" className="btn btn-outline">
                Explore Services <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-note">
              <span className="note-dot"></span>
              A partner in progress.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-core">
              <span className="core-letter">E</span>
              <span className="core-caption">ENOVA</span>
            </div>

            <div className="floating-card card-top">
              <div className="floating-icon">
                <TrendingUp size={22} />
              </div>
              <div>
                <strong>Business Growth</strong>
                <small>Moving forward</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <div className="floating-icon">
                <Target size={22} />
              </div>
              <div>
                <strong>Strategic Focus</strong>
                <small>Clear direction</small>
              </div>
            </div>

            <div className="visual-label">
              THINK · PLAN · GROW
            </div>
          </div>
        </div>

        <div className="container hero-bottom">
          <span>STRATEGIC THINKING</span>
          <span>PRACTICAL SOLUTIONS</span>
          <span>SUSTAINABLE GROWTH</span>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div className="container intro-inner">
          <p>
            Every successful business begins with a clear direction.
          </p>
          <Link to="/about">
            DISCOVER ENOVA <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section">
        <div className="container about-grid">
          <div className="about-left">
            <span className="eyebrow">
              <span className="eyebrow-line"></span>
              WHO WE ARE
            </span>

            <h2>
              Clarity That Drives
              <span className="text-teal"> Progress.</span>
            </h2>

            <p className="section-description">
              ENOVA CONSULTANT works with businesses to understand
              challenges, identify opportunities and create practical
              strategies for meaningful progress.
            </p>

            <Link to="/about" className="text-link">
              More About Us <ArrowRight size={16} />
            </Link>
          </div>

          <div className="about-right">
            <div className="about-feature">
              <span className="feature-number">01</span>
              <div>
                <h3>Understand</h3>
                <p>
                  We begin by understanding your business, goals and
                  challenges.
                </p>
              </div>
            </div>

            <div className="about-feature">
              <span className="feature-number">02</span>
              <div>
                <h3>Strategize</h3>
                <p>
                  We explore opportunities and develop practical
                  approaches.
                </p>
              </div>
            </div>

            <div className="about-feature">
              <span className="feature-number">03</span>
              <div>
                <h3>Move Forward</h3>
                <p>
                  We focus on actionable solutions that support
                  sustainable progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section home-services">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line"></span>
                WHAT WE DO
              </span>
              <h2>
                Our <span className="text-teal">Services.</span>
              </h2>
            </div>

            <p className="heading-description">
              Practical consulting solutions designed to help businesses
              make better decisions and move forward with confidence.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={23} />
                    </div>
                    <span className="service-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link to="/services" className="service-link">
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              );
            })}
          </div>

          <Link to="/services" className="text-link">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="approach-section">
        <div className="container approach-grid">
          <div className="approach-copy">
            <span className="eyebrow light-eyebrow">
              <span className="eyebrow-line"></span>
              HOW WE WORK
            </span>

            <h2>
              A Thoughtful Approach.
              <span> Meaningful Results.</span>
            </h2>

            <p>
              Good decisions start with understanding. Our structured
              approach helps turn business challenges into clear,
              practical steps.
            </p>

            <Link to="/approach" className="btn btn-primary">
              Explore Our Approach <ArrowRight size={17} />
            </Link>
          </div>

          <div className="approach-points">
            {[
              "Understand your business needs",
              "Analyze challenges and opportunities",
              "Build a practical strategy",
              "Take action and improve continuously",
            ].map((point, index) => (
              <div className="approach-point" key={point}>
                <CheckCircle2 size={20} />
                <span>{point}</span>
                <small>0{index + 1}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">
              LET'S WORK TOGETHER
            </span>

            <h2>
              Ready to Move
              <span> Forward?</span>
            </h2>

            <p>
              Let's discuss your goals and explore how we can help.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Start a Conversation <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
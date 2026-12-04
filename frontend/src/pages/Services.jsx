import {
  BriefcaseBusiness,
  Target,
  TrendingUp,
  ChartNoAxesCombined,
  Laptop,
  Users,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";

const services = [
  {
    icon: BriefcaseBusiness,
    title: "Business Consulting",
    description:
      "Understand business challenges, identify opportunities and discover practical ways to improve performance.",
    features: [
      "Business assessment",
      "Problem identification",
      "Operational improvement",
    ],
  },
  {
    icon: Target,
    title: "Strategy & Planning",
    description:
      "Develop clear business objectives, strategic priorities and actionable plans for long-term direction.",
    features: [
      "Strategic planning",
      "Goal setting",
      "Business development",
    ],
  },
  {
    icon: TrendingUp,
    title: "Growth & Marketing",
    description:
      "Explore opportunities to strengthen market presence, reach customers and support business growth.",
    features: [
      "Market analysis",
      "Growth planning",
      "Marketing strategy",
    ],
  },
  {
    icon: ChartNoAxesCombined,
    title: "Financial Advisory",
    description:
      "Improve financial planning and support informed decisions through structured financial thinking.",
    features: [
      "Financial planning",
      "Budget analysis",
      "Performance insights",
    ],
  },
  {
    icon: Laptop,
    title: "Technology Solutions",
    description:
      "Explore technology-driven solutions to improve business processes, productivity and efficiency.",
    features: [
      "Digital transformation",
      "Process improvement",
      "Technology planning",
    ],
  },
  {
    icon: Users,
    title: "Management Consulting",
    description:
      "Improve organizational processes, coordination and management practices for better outcomes.",
    features: [
      "Management improvement",
      "Team coordination",
      "Process optimization",
    ],
  },
];

function Services() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">OUR SERVICES</span>

          <h1>
            Practical Solutions.
            <span className="text-teal"> Real Progress.</span>
          </h1>

          <p>
            Explore consulting services designed to help organizations
            understand challenges, make informed decisions and pursue
            meaningful business growth.
          </p>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-line"></span>
                HOW WE CAN HELP
              </span>

              <h2>
                What We
                <span className="text-teal"> Offer.</span>
              </h2>

              <p className="heading-description">
                Our services focus on practical business needs and
                thoughtful approaches to solving challenges.
              </p>
            </div>
          </div>

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={24} />
                    </div>

                    <span className="service-number">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <ul className="service-features">
                    {service.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="service-link">
                    Enquire Now <ArrowUpRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">HAVE A BUSINESS CHALLENGE?</span>

            <h2>
              Let's Find the Right
              <span> Direction.</span>
            </h2>

            <p>
              Tell us what you are working towards.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Discuss Your Needs <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Services;
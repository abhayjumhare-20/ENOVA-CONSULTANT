import {
  Search,
  Lightbulb,
  ClipboardCheck,
  Rocket,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Understand",
    description:
      "We begin by understanding your business, objectives, requirements and the challenges you are facing.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Analyze",
    description:
      "We examine the available information, identify gaps and explore opportunities for improvement.",
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Plan",
    description:
      "We develop a structured and practical plan aligned with your business priorities and goals.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Execute",
    description:
      "We focus on turning plans into actionable steps and supporting effective implementation.",
  },
  {
    icon: RefreshCw,
    number: "05",
    title: "Improve",
    description:
      "We review progress, learn from outcomes and identify opportunities for continuous improvement.",
  },
];

function Approach() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">OUR APPROACH</span>

          <h1>
            Think Clearly.
            <span className="text-teal"> Act Strategically.</span>
          </h1>

          <p>
            A structured approach to understanding challenges,
            developing practical strategies and supporting meaningful
            business progress.
          </p>
        </div>
      </section>

      <section className="approach-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow light-eyebrow">
                <span className="eyebrow-line"></span>
                OUR PROCESS
              </span>

              <h2>
                From Understanding
                <span> to Action.</span>
              </h2>

              <p className="heading-description">
                Every business is different. Our process gives us a
                practical framework to understand your needs and work
                towards your objectives.
              </p>
            </div>
          </div>

          <div className="process-list">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <article className="process-card" key={step.number}>
                  <span className="process-number">
                    {step.number}
                  </span>

                  <div className="process-icon">
                    <Icon size={24} />
                  </div>

                  <div className="process-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-inner">
          <div>
            <span className="eyebrow">YOUR NEXT STEP STARTS HERE</span>

            <h2>
              Let's Move Your Business
              <span> Forward.</span>
            </h2>

            <p>
              Start a conversation about your business goals.
            </p>
          </div>

          <Link to="/contact" className="btn btn-primary">
            Get In Touch <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

export default Approach;
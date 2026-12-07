
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Approach from "./pages/Approach";
import Contact from "./pages/Contact";
import TeamProfile from "./pages/TeamProfile";

const seoData = {
  "/": {
    title: "ENOVA CONSULTANT | Multi-Service Business Consultancy",
    description:
      "ENOVA CONSULTANT helps businesses grow through business consulting, strategic planning, financial advisory and technology solutions.",
  },

  "/about": {
    title: "About Us | ENOVA CONSULTANT",
    description:
      "Learn about ENOVA CONSULTANT, our vision, values and commitment to helping businesses achieve sustainable growth.",
  },

  "/services": {
    title: "Our Services | ENOVA CONSULTANT",
    description:
      "Explore ENOVA CONSULTANT services including business consulting, strategy, financial advisory, marketing and technology solutions.",
  },

  "/approach": {
    title: "Our Approach | ENOVA CONSULTANT",
    description:
      "Discover how ENOVA CONSULTANT understands challenges, develops strategies and helps businesses achieve measurable progress.",
  },

  "/contact": {
    title: "Contact Us | ENOVA CONSULTANT",
    description:
      "Get in touch with ENOVA CONSULTANT to discuss your business goals and explore the right consulting solutions.",
  },
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Helmet>
                  <title>{seoData["/"].title}</title>
                  <meta
                    name="description"
                    content={seoData["/"].description}
                  />
                </Helmet>
                <Home />
              </>
            }
          />

          <Route
            path="/about"
            element={
              <>
                <Helmet>
                  <title>{seoData["/about"].title}</title>
                  <meta
                    name="description"
                    content={seoData["/about"].description}
                  />
                </Helmet>
                <About />
              </>
            }
          />

          <Route
            path="/services"
            element={
              <>
                <Helmet>
                  <title>{seoData["/services"].title}</title>
                  <meta
                    name="description"
                    content={seoData["/services"].description}
                  />
                </Helmet>
                <Services />
              </>
            }
          />

          <Route
            path="/approach"
            element={
              <>
                <Helmet>
                  <title>{seoData["/approach"].title}</title>
                  <meta
                    name="description"
                    content={seoData["/approach"].description}
                  />
                </Helmet>
                <Approach />
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <>
                <Helmet>
                  <title>{seoData["/contact"].title}</title>
                  <meta
                    name="description"
                    content={seoData["/contact"].description}
                  />
                </Helmet>
                <Contact />
              </>
            }
          />

          {/* Dynamic Team Profile Route */}
          <Route
            path="/team/:slug"
            element={<TeamProfile />}
          />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

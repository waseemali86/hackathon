import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import styles from "./index.module.css";

// Book Parts Data
const bookParts = [
  {
    title: "Part 1: Introduction to Physical AI",
    description:
      "Explore the world of embodied intelligence and humanoid robotics basics.",
    icon: "💡",
  },
  {
    title: "Part 2: ROS 2 Essentials",
    description:
      "Learn ROS 2 framework, Python nodes, and modeling for humanoid robots.",
    icon: "⚙️",
  },
  {
    title: "Part 3: Simulations with Gazebo & Unity",
    description:
      "Create realistic robot simulations using physics engines and 3D environments.",
    icon: "🕹️",
  },
  {
    title: "Part 4: NVIDIA Isaac & AI Tools",
    description:
      "Harness GPU acceleration and Isaac ROS for advanced robotic tasks.",
    icon: "🖥️",
  },
  {
    title: "Part 5: Vision-Language-Action (VLA)",
    description:
      "Combine AI models, voice commands, and perception for intelligent control.",
    icon: "🤖",
  },
  {
    title: "Part 6: Hands-on Labs & Capstone",
    description:
      "Implement real-world robotics projects with guided lab exercises.",
    icon: "🔬",
  },
  {
    title: "Part 7: Portfolio & Projects",
    description:
      "Build your portfolio with weekly projects and practical assessments.",
    icon: "📁",
  },
];

// Why Different Data
const whyDifferent = [
  {
    title: "Interactive Learning",
    description:
      "Practice with real code, simulations, and robots — not just lectures.",
    icon: "🖥️",
  },
  {
    title: "Complete Robotics Pipeline",
    description: "From basics → simulation → safety → real-world deployment.",
    icon: "🔗",
  },
  {
    title: "Free Access & Open Source",
    description: "All content, exercises, and code are fully free to use.",
    icon: "📦",
  },
  {
    title: "AI-Enhanced Assistance",
    description:
      "Built-in chat widget for questions and guidance in real-time.",
    icon: "🤖",
  },
  {
    title: "Professional Tools",
    description: "Work with ROS 2, Gazebo, Unity, and NVIDIA Isaac like pros.",
    icon: "🛠️",
  },
  {
    title: "Theory Meets Practice",
    description:
      "Combine academic foundations with hands-on engineering projects.",
    icon: "🎓",
  },
];

// Target Audience Data
const audiences = [
  {
    title: "Aspiring Students",
    description:
      "Learn robotics from scratch with step-by-step tutorials and exercises.",
    icon: "🎓",
  },
  {
    title: "Hobby Makers",
    description:
      "Hands-on projects to build your own humanoid robots and experiments.",
    icon: "🛠️",
  },
  {
    title: "AI & Robotics Researchers",
    description:
      "Dive into VLA models, simulations, and advanced AI integrations.",
    icon: "🔬",
  },
  {
    title: "Professional Engineers",
    description:
      "Implement production-ready ROS 2 systems with safety and deployment in mind.",
    icon: "⚙️",
  },
  {
    title: "Instructors & Educators",
    description:
      "Use a complete curriculum with labs, projects, and assessments for teaching.",
    icon: "📘",
  },
];

function HeroSection() {
  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <h1 className={styles.heroTitle}>
          Physical AI & AI Powered Humanoid Robotics
        </h1>
        <p className={styles.heroSubtitle}>
          A complete journey from fundamentals to advanced humanoid robotics.
          Work with ROS 2, Gazebo, Unity, NVIDIA Isaac, and modern Vision
          Language Action models.
        </p>
        <div className={styles.heroButtons}>
          <Link className={styles.primaryButton} to="/preface">
            Start Reading →
          </Link>
          <Link
            className={styles.secondaryButton}
            to="https://github.com/waseemali86/hackathon"
          >
            View on GitHub
          </Link>
        </div>
        <p className={styles.heroHint}>
          🤖 Ask your questions anytime using the chat widget at the bottom
          right.
        </p>
      </div>
    </header>
  );
}

function BookPartsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>What You Will Learn</h2>
        <p className={styles.sectionSubtitle}>
          A complete seven part learning path from fundamentals to autonomous
          humanoid robot development.{" "}
        </p>
        <div className={styles.partsGrid}>
          {bookParts.map((part, idx) => (
            <div key={idx} className={styles.partCard}>
              <span className={styles.partIcon}>{part.icon}</span>
              <h3 className={styles.partTitle}>{part.title}</h3>
              <p className={styles.partDescription}>{part.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyDifferentSection() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Why This Book Stands Out</h2>
        <p className={styles.sectionSubtitle}>
          More than a robotics textbook — a hands-on, AI-powered learning
          journey from fundamentals to real-world humanoid projects.{" "}
        </p>
        <div className={styles.featuresGrid}>
          {whyDifferent.map((item, idx) => (
            <div key={idx} className={styles.featureCard}>
              <span className={styles.featureIcon}>{item.icon}</span>
              <h3 className={styles.featureTitle}>{item.title}</h3>
              <p className={styles.featureDescription}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudienceSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Who Can Benefit?</h2>
        <p className={styles.sectionSubtitle}>
          Whether you’re a student, hobbyist, researcher, or engineer this
          curriculum guides you step by step into building real humanoid robots.{" "}
        </p>
        <div className={styles.audienceGrid}>
          {audiences.map((audience, idx) => (
            <div key={idx} className={styles.audienceCard}>
              <span className={styles.audienceIcon}>{audience.icon}</span>
              <h3 className={styles.audienceTitle}>{audience.title}</h3>
              <p className={styles.audienceDescription}>
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.ctaSection}>
      <div className={styles.container}>
        <h2 className={styles.ctaTitle}>Ready to Get Started with Robotics?</h2>
        <p className={styles.ctaSubtitle}>
          Kickstart your learning in Physical AI and Humanoid Robotics now.
        </p>
        <div className={styles.ctaButtons}>
          <Link className={styles.primaryButton} to="/preface">
            Start Reading →
          </Link>
          <Link
            className={styles.secondaryButton}
            to="/part-1-foundations/intro"
          >
            View Book
          </Link>
          <Link
            className={styles.outlineButton}
            to="https://github.com/waseemali86/hackathon"
          >
            GitHub Repository
          </Link>
        </div>
      </div>
    </section>
  );
}

function FooterLinks() {
  return (
    <section className={styles.footerLinks}>
      <div className={styles.container}>
        <div className={styles.footerGrid}>
          <div className={styles.footerColumn}>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/preface">Preface</Link>
              </li>
              <li>
                <Link to="/part-1-foundations/intro">Part 1: Foundations</Link>
              </li>
              <li>
                <Link to="/part-2-ros2/intro">Part 2: ROS 2</Link>
              </li>
              <li>
                <Link to="/hardware-and-labs">Hardware & Labs</Link>
              </li>
            </ul>
          </div>
          <div className={styles.footerColumn}>
            <h4>Resources</h4>
            <ul>
              <li>
                <Link to="https://github.com/waseemali86/hackathon">
                  GitHub Repository
                </Link>
              </li>
              <li>
                <Link to="https://github.com/panaversity">Panaversity</Link>
              </li>
              <li>
                <Link to="https://github.com/waseemali86">My GitHub</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Technologies</h4>
            <ul>
              <li>ROS 2 Humble/Iron</li>
              <li>Gazebo</li>
              <li>Unity Made</li>
              <li>NVIDIA Isaac</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home(): React.JSX.Element {
  return (
    <Layout
      title="Physical AI & Humanoid Robotics"
      description="A comprehensive textbook on Physical AI and Humanoid Robotics — from theory to simulation to real-world deployment."
    >
      <main>
        <HeroSection />
        <BookPartsSection />
        <WhyDifferentSection />
        <AudienceSection />
        <CTASection />
        <FooterLinks />
      </main>
    </Layout>
  );
}

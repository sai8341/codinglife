import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/core/lib/client/exports/useDocusaurusContext";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";

// ─── Course Syllabus Directory Data ──────────────────────────────────────────
const COURSE_GROUPS = [
  {
    title: "Java Fundamentals",
    desc: "Start your journey here with the absolute basics of core Java development.",
    items: [
      {
        title: "Introduction to Java",
        desc: "Setting up JDK, compiling source code, and understanding the JVM structure.",
        path: "/docs/java/core-java-basics/fundamentals/what-is-java",
        icon: ""
      },
      {
        title: "First Java Program",
        desc: "Anatomy of a Java class, compile processes, and print output commands.",
        path: "/docs/java/core-java-basics/fundamentals/first-java-program",
        icon: ""
      },
      {
        title: "Variables & Data Types",
        desc: "Primitives, reference types, constant constants, and variable declarations.",
        path: "/docs/java/core-java-basics/fundamentals/variables",
        icon: ""
      },
      {
        title: "Type Casting",
        desc: "Widening and narrowing casting conversions, data safety, and operations.",
        path: "/docs/java/core-java-basics/fundamentals/type-casting",
        icon: ""
      },
      {
        title: "Object-Oriented Java (OOP)",
        desc: "Classes, objects, constructors, inheritance, interfaces, and polymorphism.",
        path: "/docs/java/oop",
        icon: ""
      },
      {
        title: "Strings & Manipulation",
        desc: "String memory management, StringBuilder pool, and mutable buffers.",
        path: "/docs/java/strings",
        icon: ""
      }
    ]
  },
  {
    title: "Advanced Core Java & Internals",
    desc: "Delve deeper into robust data structures, execution logic, and JVM performance.",
    items: [
      {
        title: "Java Collections Framework",
        desc: "Store and manage groups of objects with Lists, Sets, and Maps structures.",
        path: "/docs/java/collections",
        icon: ""
      },
      {
        title: "Exception Handling & I/O",
        desc: "try/catch/finally structures, custom exceptions, and buffered file access.",
        path: "/docs/java/exception-handling",
        icon: ""
      },
      {
        title: "JVM Architecture & Memory",
        desc: "ClassLoader subsystem, memory partitions, and Garbage Collection routines.",
        path: "/docs/java/jvm",
        icon: ""
      },
      {
        title: "Java Multithreading",
        desc: "Processes, threads, execution cycles, sync locks, and concurrent code.",
        path: "/docs/java/multithreading",
        icon: ""
      }
    ]
  },
  {
    title: "Modern Java & Enterprise Readiness",
    desc: "Connect to databases, apply design solutions, and prepare for interviews.",
    items: [
      {
        title: "Advanced Features (Java 8+)",
        desc: "Lambdas, Stream API transformations, Optionals, and sealed classes.",
        path: "/docs/java/java8",
        icon: ""
      },
      {
        title: "Database Access (JDBC)",
        desc: "Connect to databases, execute statement queries, and parse result sets.",
        path: "/docs/java/jdbc",
        icon: ""
      },
      {
        title: "Spring Boot & APIs",
        desc: "Build REST APIs, manage entities with JPA, and build microservices.",
        path: "/docs/java/springboot",
        icon: ""
      },
      {
        title: "Design Patterns",
        desc: "Implementing Singleton, Factory, and Builder design solutions in Java.",
        path: "/docs/java/design-patterns",
        icon: ""
      },
      {
        title: "Interview Prep Guide",
        desc: "Core technical questions and conceptual deep-dives for job readiness.",
        path: "/docs/java/interview",
        icon: ""
      }
    ]
  }
];

const STATS = [
  { value: "12+", label: "Learning Modules" },
  { value: "60+", label: "Step-by-Step Lessons" },
  { value: "100+", label: "Technical Q&As" },
  { value: "Free", label: "No Sign-Up Required" }
];

// ─── Component Sections ──────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      className="bg-grid-pattern"
      style={{
        padding: "100px 24px 70px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        borderBottom: "1px solid var(--card-border)"
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: "absolute",
          top: "5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          maxWidth: 1000,
          height: 400,
          background: "var(--hero-glow)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 0,
          filter: "blur(40px)"
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 900, margin: "0 auto" }}>
        {/* Badges Bar */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 10, marginBottom: 28 }}>
          <span className="badge-pill">
            Java 21 LTS Ready
          </span>
          <span className="badge-pill" style={{ borderColor: "rgba(245, 158, 11, 0.3)", background: "rgba(245, 158, 11, 0.08)", color: "#f59e0b" }}>
            Built-in Compiler
          </span>
          <span className="badge-pill" style={{ borderColor: "rgba(16, 185, 129, 0.3)", background: "rgba(16, 185, 129, 0.08)", color: "#10b981" }}>
            Free & Open Source
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(2.8rem, 7vw, 4.8rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            margin: "0 0 20px",
            letterSpacing: "-0.03em"
          }}
        >
          Master Java Engineering <br />
          <span className="gradient-text">From Zero to Senior Developer</span>
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontSize: "clamp(1.15rem, 2.5vw, 1.35rem)",
            color: "var(--ifm-color-emphasis-700)",
            maxWidth: 680,
            margin: "0 auto 40px",
            lineHeight: 1.65,
            fontWeight: 400
          }}
        >
          Structured roadmap, JVM memory deep dives, modern Java 8 to 21 features, and an interactive in-browser coding playground in one platform.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 16 }}>
          <Link
            to="/docs/intro"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)",
              color: "#fff",
              padding: "15px 36px",
              borderRadius: 12,
              fontWeight: 700,
              fontSize: "1.05rem",
              textDecoration: "none",
              boxShadow: "0 8px 30px rgba(14, 165, 233, 0.35)",
              transition: "transform 0.2s, box-shadow 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 12px 35px rgba(14, 165, 233, 0.45)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 30px rgba(14, 165, 233, 0.35)";
            }}
          >
            Start Learning Free
          </Link>

          <Link
            to="/java-online-compiler-by-coding-life"
            target="_blank"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "var(--card-bg)",
              border: "1px solid var(--card-border)",
              color: "var(--ifm-heading-color)",
              padding: "15px 32px",
              borderRadius: 12,
              fontWeight: 600,
              fontSize: "1.05rem",
              textDecoration: "none",
              boxShadow: "var(--card-shadow)",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--ifm-color-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--card-border)";
            }}
          >
            Open Java Playground
          </Link>
        </div>
      </div>
    </section>
  );
}

function CodeShowcaseSection() {
  return (
    <section style={{ padding: "60px 24px", borderBottom: "1px solid var(--card-border)" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div
          className="glass-card"
          style={{
            borderRadius: 16,
            overflow: "hidden",
            border: "1px solid rgba(56, 189, 248, 0.2)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3)"
          }}
        >
          {/* Window Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justify: "space-between",
              padding: "12px 20px",
              background: "rgba(15, 23, 42, 0.9)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ef4444" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#f59e0b" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#10b981" }} />
            </div>
            <span style={{ fontSize: 13, color: "#94a3b8", fontFamily: "var(--ifm-font-family-monospace)" }}>
              Main.java - Live Interactive Compiler
            </span>
            <Link
              to="/java-online-compiler-by-coding-life"
              target="_blank"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: "#38bdf8",
                textDecoration: "none",
                background: "rgba(56, 189, 248, 0.15)",
                padding: "4px 10px",
                borderRadius: 6
              }}
            >
              Run Code
            </Link>
          </div>

          {/* Code Body */}
          <pre
            style={{
              margin: 0,
              padding: 24,
              background: "#090d16",
              color: "#e2e8f0",
              fontFamily: "var(--ifm-font-family-monospace)",
              fontSize: "0.95rem",
              lineHeight: 1.6,
              overflowX: "auto"
            }}
          >
            <code>
              <span style={{ color: "#f43f5e" }}>public class</span> Main &#123;{"\n"}
              {"    "}<span style={{ color: "#f43f5e" }}>public static void</span> main(String[] args) &#123;{"\n"}
              {"        "}<span style={{ color: "#38bdf8" }}>// Welcome to Coding Life Java Masterclass</span>{"\n"}
              {"        "}var course = <span style={{ color: "#10b981" }}>"Zero to Hero Java"</span>;{"\n"}
              {"        "}System.out.println(<span style={{ color: "#10b981" }}>"Ready to code: "</span> + course);{"\n"}
              {"    "}&#125;{"\n"}
              &#125;
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section style={{ padding: "50px 24px", borderBottom: "1px solid var(--card-border)", background: "var(--card-hover-bg)" }}>
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 30,
          textAlign: "center"
        }}
      >
        {STATS.map((s) => (
          <div key={s.label} style={{ padding: 12 }}>
            <div
              style={{
                fontSize: "2.2rem",
                fontWeight: 800,
                color: "var(--ifm-color-primary)",
                lineHeight: 1.2,
                letterSpacing: "-0.02em"
              }}
            >
              {s.value}
            </div>
            <div style={{ color: "var(--ifm-color-emphasis-700)", fontSize: "0.95rem", marginTop: 6, fontWeight: 500 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function LearningDirectory() {
  return (
    <section style={{ padding: "90px 24px" }} className="bg-grid-pattern">
      <div style={{ maxWidth: 1150, margin: "0 auto" }}>
        {/* Section header */}
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span className="badge-pill" style={{ marginBottom: 12 }}>
            TUTORIAL DIRECTORY
          </span>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", fontWeight: 800, margin: "12px 0 16px", letterSpacing: "-0.02em" }}>
            Explore Our Learning Modules
          </h2>
          <p style={{ color: "var(--ifm-color-emphasis-700)", maxWidth: 600, margin: "0 auto", lineHeight: 1.7, fontSize: "1.05rem" }}>
            Step-by-step curriculum with real-world code examples, JVM architecture deep-dives, and interview guides.
          </p>
        </div>

        {/* Groups Column */}
        {COURSE_GROUPS.map((group) => (
          <div key={group.title} style={{ marginBottom: 70 }}>
            {/* Group Header */}
            <div style={{ borderLeft: "4px solid var(--ifm-color-primary)", paddingLeft: 20, marginBottom: 28 }}>
              <h3 style={{ fontSize: "1.5rem", fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.01em" }}>
                {group.title}
              </h3>
              <p style={{ color: "var(--ifm-color-emphasis-600)", fontSize: "0.95rem", margin: 0 }}>
                {group.desc}
              </p>
            </div>

            {/* Cards Grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: 24
              }}
            >
              {group.items.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  className="glass-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    textDecoration: "none",
                    padding: "28px 24px",
                    position: "relative"
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                      <h4 style={{ margin: 0, fontSize: "1.15rem", fontWeight: 700, color: "var(--ifm-heading-color)" }}>
                        {item.title}
                      </h4>
                    </div>
                    <p style={{ margin: 0, color: "var(--ifm-color-emphasis-700)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                      {item.desc}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function Home() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title={`${siteConfig.title}`}
      description="From Zero to Professional Java Developer. Structured online tutorials, roadmap, and interview prep."
    >
      <Head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Course",
            "name": "Coding Life - Complete Java Masterclass",
            "description": "Master Java from zero to professional developer. Free course with interactive playground, OOP, Data Structures, JVM, and Spring Boot.",
            "provider": {
              "@type": "Organization",
              "name": "Coding Life",
              "sameAs": "https://codinglife.in"
            }
          })}
        </script>
      </Head>
      <div style={{ minHeight: "100vh" }}>
        <HeroSection />
        <CodeShowcaseSection />
        <StatsBar />
        <LearningDirectory />
      </div>
    </Layout>
  );
}


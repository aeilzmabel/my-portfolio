import proj1 from "./assets/proj1.png";
import proj2 from "./assets/proj2.png";
import proj3 from "./assets/proj3.png";
import proj4 from "./assets/proj4.png";
import proj5 from "./assets/proj5.png";
import proj6 from "./assets/proj6.png";

export default function SchoolProjectsPage({ t, dark, setDark, onBack }) {
  const projectImages = [proj1, proj2, proj3, proj4, proj5, proj6];

  return (
    <div style={{
      background: t.bg,
      color: t.text,
      minHeight: "100vh",
      fontFamily: "'Lora', Georgia, serif",
      transition: "background 0.4s, color 0.4s",
      width: "100%",
      textAlign: "left",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=DM+Mono:wght@300;400;500&family=Playfair+Display:ital,wght@0,700;0,900;1,700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: ${t.bg}; }
        .school-shell {
          width: min(1100px, calc(100vw - 96px));
          margin: 0 auto;
        }
        .centered-intro {
          max-width: 760px;
          margin: 0 auto;
          text-align: center;
        }
        .project-gallery {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
          gap: 28px;
        }
        .project-placeholder {
          min-height: 380px;
          border: 1px dashed ${t.border};
          border-radius: 16px;
          background: linear-gradient(180deg, ${t.surface} 0%, ${t.surfaceAlt} 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          text-align: center;
          overflow: hidden;
          position: relative;
        }
        .project-image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          background: ${t.surface};
        }
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          border: 1px solid ${t.border};
          border-radius: 999px;
          padding: 10px 18px;
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: ${t.textMuted};
          text-decoration: none;
          background: ${t.surface};
          cursor: pointer;
        }
        @media (max-width: 900px) {
          .school-shell {
            width: min(1100px, calc(100vw - 48px));
          }
          .project-gallery {
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          }
          .project-placeholder {
            min-height: 320px;
          }
        }
      `}</style>

      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 32px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: dark ? "rgba(19,17,16,0.92)" : "rgba(247,245,242,0.92)",
        backdropFilter: "blur(16px)",
        borderBottom: `1px solid ${t.border}`,
      }}>
        <button type="button" className="back-link" onClick={onBack}>
          ← Back
        </button>

        <button
          onClick={() => setDark((value) => !value)}
          style={{
            background: t.surfaceAlt,
            border: `1px solid ${t.border}`,
            color: "#C4622D",
            borderRadius: 100,
            width: 36,
            height: 36,
            cursor: "pointer",
            fontSize: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "background 0.25s",
          }}
        >
          {dark ? "☀" : "☾"}
        </button>
      </nav>

      <main style={{ padding: "132px 48px 96px" }}>
        <div className="school-shell">
          <div className="centered-intro" style={{ marginBottom: 64 }}>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 900,
              fontSize: "clamp(32px, 4.5vw, 56px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: t.text,
              marginBottom: 18,
            }}>
              School <span style={{ fontStyle: "italic", color: t.accent }}> Projects
              </span>
            </h1>
            <p style={{
              fontSize: 16,
              lineHeight: 1.8,
              color: t.textMuted,
              maxWidth: 620,
              margin: "0 auto",
            }}>
              A curated collection of technical projects developed during my Computer Engineering studies at De La Salle University, ranging from full-stack web applications to complex network simulations.
            </p>
          </div>

          <div className="project-gallery">
            {[1, 2, 3, 4, 5,6].map((slot, index) => (
              <div key={slot} className="project-placeholder">
                {projectImages[index] ? (
                  <img
                    src={projectImages[index]}
                    alt={`Project ${slot}`}
                    className="project-image"
                  />
                ) : (
                  <div>
                    <div style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: t.accent,
                      marginBottom: 14,
                    }}>
                      Project {slot}
                    </div>

                    <h2 style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 24,
                      color: t.text,
                      marginBottom: 10,
                    }}>
                      Add your image here
                    </h2>

                    <p style={{
                      fontSize: 14,
                      lineHeight: 1.7,
                      color: t.textMuted,
                      maxWidth: 240,
                    }}>
                      Replace this placeholder with your screenshot, mockup, or final project visual.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { ChevronUp, Download, Mail, Linkedin, Github, MapPin, ExternalLink, Award } from 'lucide-react';

export default function Portfolio() {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const downloadResume = () => {
  const link = document.createElement('a');
  link.href = '/resume.pdf';
  link.download = 'Sairam_Vadlakonda_Resume.pdf';
  link.click();
};

  return (
 <div style={{fontFamily: "system-ui, -apple-system, sans-serif", backgroundColor: "#0a0a0a", color: "#ffffff"}}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.8; } }
        @keyframes letterFall {
          0% {
            opacity: 0;
            transform: translateY(-100px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .hero-name {
          font-size: 72px;
          font-weight: bold;
          color: #5b7c99;
          line-height: 1.1;
          margin-bottom: 16px;
        }
        .hero-name span {
          display: inline-block;
          animation: letterFall 0.6s ease-out forwards;
        }
      `}</style>

      {/* Navigation */}
      <nav style={{position: "fixed", top: 0, left: 0, right: 0, backgroundColor: "rgba(10, 10, 10, 0.95)", boxShadow: "0 2px 8px rgba(0,0,0,0.3)", zIndex: 40, borderBottom: "1px solid rgba(91,124,153,0.2)"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto", padding: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
          <h1 style={{fontSize: "24px", fontWeight: "bold", color: "#5b7c99"}}></h1>
          <div style={{display: "flex", gap: "24px"}}>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('home')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>Home</button>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('about')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>About</button>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('skills')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>Skills</button>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('projects')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>Projects</button>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('education')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>Education</button>
            <button style={{background: "none", border: "none", cursor: "pointer", fontSize: "16px", fontWeight: "500", color: "#cbd5e1", transition: "color 0.3s"}} onClick={() => scrollToSection('contact')} onMouseEnter={(e) => e.target.style.color = '#5b7c99'} onMouseLeave={(e) => e.target.style.color = '#cbd5e1'}>Contact</button>
          </div>
        </div>
      </nav>

      {/* Resume Button */}
      <button style={{position: "fixed", right: "24px", top: "96px", backgroundColor: "#5b7c99", color: "white", padding: "12px 16px", borderRadius: "9999px", border: "none", cursor: "pointer", boxShadow: "0 8px 16px rgba(91,124,153,0.4)", display: "flex", alignItems: "center", gap: "8px", zIndex: 50, fontWeight: "600", transition: "all 0.3s"}} onClick={downloadResume} onMouseEnter={(e) => {e.target.style.transform = 'scale(1.08)'; e.target.style.boxShadow = '0 12px 24px rgba(91,124,153,0.5)';}} onMouseLeave={(e) => {e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 8px 16px rgba(91,124,153,0.4)';}}>
        <Download size={20} />
        <span>Resume</span>
      </button>

      {/* Scroll to Top Button */}
      {showScroll && (
        <button style={{position: "fixed", bottom: "24px", right: "24px", backgroundColor: "#5b7c99", color: "white", padding: "12px", borderRadius: "9999px", border: "none", cursor: "pointer", boxShadow: "0 8px 16px rgba(91,124,153,0.4)", zIndex: 40, transition: "all 0.3s"}} onClick={scrollToTop} onMouseEnter={(e) => {e.target.style.transform = 'scale(1.1)'; e.target.style.boxShadow = '0 12px 24px rgba(91,124,153,0.5)';}} onMouseLeave={(e) => {e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 8px 16px rgba(91,124,153,0.4)';}}>
          <ChevronUp size={24} />
        </button>
      )}

      {/* Hero Section */}
      <section id="home" style={{paddingTop: "96px", paddingBottom: "80px", minHeight: "100vh", display: "flex", alignItems: "center", backgroundImage: "linear-gradient(rgba(10, 10, 10, 0.7), rgba(10, 10, 10, 0.7)), url('/bg-img.jpg')", backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed", position: "relative"}}>
         <div style={{maxWidth: "1280px", margin: "0 auto", padding: "0 16px", width: "100%", position: "relative", zIndex: 1, textAlign: "center"}}>
          <div className="hero-name">
            {Array.from("Hi, I'm Sairam Vadlakonda").map((char, idx) => (
              <span key={idx} style={{animationDelay: `${idx * 0.05}s`}}>
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
          <p style={{fontSize: "24px", color: "#cbd5e1", marginBottom: "16px", fontWeight: "600"}}>Backend Engineer | Spring Boot Specialist | Java Developer</p>
          <p style={{fontSize: "18px", color: "#cbd5e1", lineHeight: "1.8", marginBottom: "32px", maxWidth: "800px", margin: "16px auto 32px"}}>
            I build scalable, secure backend systems and REST APIs. With expertise in Java, Spring Boot, and microservices, I solve real-world problems.
          </p>
          <div style={{display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center"}}>
            <button style={{backgroundColor: "transparent", color: "#5b7c99", padding: "12px 32px", borderRadius: "8px", border: "2px solid #5b7c99", cursor: "pointer", fontWeight: "600", fontSize: "16px", transition: "all 0.3s"}} onClick={() => scrollToSection('contact')} onMouseEnter={(e) => {e.target.style.backgroundColor = 'rgba(91,124,153,0.1)'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)';}}>
              view my work
            </button>
            <button style={{backgroundColor: "transparent", color: "#5b7c99", padding: "12px 32px", borderRadius: "8px", border: "2px solid #5b7c99", cursor: "pointer", fontWeight: "600", fontSize: "16px", transition: "all 0.3s"}} onClick={() => scrollToSection('contact')} onMouseEnter={(e) => {e.target.style.backgroundColor = 'rgba(91,124,153,0.1)'; e.target.style.transform = 'translateY(-2px)';}} onMouseLeave={(e) => {e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)';}}>
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{padding: "80px 16px", backgroundColor: "rgba(30, 41, 59, 0.5)"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "48px", textAlign: "center", color: "#ffffff"}}>About Me</h3>
          <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px"}}>
            <div>
              <p style={{color: "#cbd5e1", marginBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
                I'm a passionate Backend Engineer based in Hyderabad. Completed BTech in Artificial Intelligence, I specialize in building scalable, secure backend systems.
              </p>
              <p style={{color: "#cbd5e1", marginBottom: "16px", lineHeight: "1.6", fontSize: "16px"}}>
                My expertise includes Spring Boot, REST API design, JWT authentication, and microservices. I'm driven by creating robust solutions while maintaining code quality.
              </p>
            </div>
            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "24px", borderRadius: "12px", border: "1px solid rgba(91,124,153,0.3)"}}>
              <h4 style={{fontWeight: "bold", fontSize: "18px", marginBottom: "16px", color: "#5b7c99"}}>Quick Facts</h4>
              <p style={{marginBottom: "12px", color: "#cbd5e1"}}>📍 Hyderabad, Telangana</p>
              <p style={{marginBottom: "12px", color: "#cbd5e1"}}>🎓 BTech CS - 7.36 CGPA</p>
              <p style={{marginBottom: "12px", color: "#cbd5e1"}}>🏆 Hackathon Finalist (3rd)</p>
              <p style={{marginBottom: "12px", color: "#cbd5e1"}}>💼 3 Major Projects</p>
              <p style={{color: "#cbd5e1"}}>🚀 Java developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{padding: "80px 16px", backgroundColor: "#0a0a0a"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "48px", textAlign: "center", color: "#ffffff"}}>Technical Skills</h3>
          <div style={{display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px"}}>
            {[{title: "Languages", items: ["Java", "Python"]}, {title: "Frameworks", items: ["Spring Boot", "REST APIs","Microservices",]}, {title: "APIs & Security", items: [, "JWT Security", "Spring Security","Swagger/OpenAPI"]}, {title: "Databases", items: ["MySQL", "MongoDB", "JPA/Hibernate"]}, {title: "DevOps & Tools", items: ["Git/GitHub", "Docker-(Basics)", "Postman"]}, {title: "Advanced", items: ["API Design", "DB Optimization"]}].map((skill, idx) => (
              <div key={idx} style={{padding: "24px", borderRadius: "12px", backgroundColor: "rgba(30, 41, 59, 0.5)", border: "2px solid rgba(91,124,153,0.3)", borderTop: "4px solid #5b7c99", transition: "all 0.3s ease", cursor: "pointer"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.borderTopColor = '#6b8fb5';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderTopColor = '#5b7c99';}}>
                <h4 style={{fontSize: "18px", fontWeight: "bold", marginBottom: "16px", color: "#5b7c99"}}>{skill.title}</h4>
                {skill.items.map((item, i) => (
                  <p key={i} style={{fontSize: "14px", marginBottom: "8px", fontWeight: "600", color: "#cbd5e1"}}>• {item}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" style={{padding: "80px 16px", backgroundColor: "rgba(30, 41, 59, 0.5)"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "48px", textAlign: "center", color: "#ffffff"}}>Featured Projects</h3>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px"}}>
            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "32px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderTop: "4px solid #5b7c99", transition: "all 0.3s ease", cursor: "pointer"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 16px 40px rgba(91,124,153,0.5)'; e.currentTarget.style.transform = 'translateY(-12px)'; e.currentTarget.style.borderColor = '#6b8fb5'; e.currentTarget.style.borderTopColor = '#7ba0d0';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(91,124,153,0.3)'; e.currentTarget.style.borderTopColor = '#5b7c99';}}>
              <h4 style={{fontSize: "24px", fontWeight: "bold", marginBottom: "8px", color: "#ffffff"}}>Bus Booking System</h4>
              <p style={{fontSize: "13px", color: "#94a3b8", fontStyle: "italic", marginBottom: "16px"}}>Backend Architecture for Ticketing</p>
              <p style={{fontSize: "15px", color: "#cbd5e1", lineHeight: "1.6", marginBottom: "16px"}}>Scalable backend with 3 user roles, JWT auth, QR code generation, and REST APIs with Swagger docs.</p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px"}}>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Java</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Spring Boot</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Microservices</span>
              </div>
              <a href="https://github.com/Sriram00000/Bus-booking-system" target="_blank" rel="noopener noreferrer" style={{display: "inline-flex", alignItems: "center", gap: "8px", color: "#5b7c99", textDecoration: "none", fontWeight: "600"}} onMouseEnter={(e) => e.target.style.color = '#6b8fb5'} onMouseLeave={(e) => e.target.style.color = '#5b7c99'}>
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "32px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderTop: "4px solid #5b7c99", transition: "all 0.3s ease", cursor: "pointer"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 16px 40px rgba(91,124,153,0.5)'; e.currentTarget.style.transform = 'translateY(-12px)'; e.currentTarget.style.borderColor = '#6b8fb5'; e.currentTarget.style.borderTopColor = '#7ba0d0';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(91,124,153,0.3)'; e.currentTarget.style.borderTopColor = '#5b7c99';}}>
              <h4 style={{fontSize: "24px", fontWeight: "bold", marginBottom: "8px", color: "#ffffff"}}>Campus Complaint Tracker</h4>
              <p style={{fontSize: "13px", color: "#94a3b8", fontStyle: "italic", marginBottom: "16px"}}>Issue Resolution System</p>
              <p style={{fontSize: "15px", color: "#cbd5e1", lineHeight: "1.6", marginBottom: "16px"}}>Complaint tracking with role-based access, JWT authentication, state transitions, and REST APIs.</p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px"}}>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Java</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Spring Boot</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>REST APIs</span>
              </div>
              <a href="https://github.com/Sriram00000/CampusComplaintTracker" target="_blank" rel="noopener noreferrer" style={{display: "inline-flex", alignItems: "center", gap: "8px", color: "#5b7c99", textDecoration: "none", fontWeight: "600"}} onMouseEnter={(e) => e.target.style.color = '#6b8fb5'} onMouseLeave={(e) => e.target.style.color = '#5b7c99'}>
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>

            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "32px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderTop: "4px solid #5b7c99", transition: "all 0.3s ease", cursor: "pointer"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 16px 40px rgba(91,124,153,0.5)'; e.currentTarget.style.transform = 'translateY(-12px)'; e.currentTarget.style.borderColor = '#6b8fb5'; e.currentTarget.style.borderTopColor = '#7ba0d0';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(91,124,153,0.3)'; e.currentTarget.style.borderTopColor = '#5b7c99';}}>
              <h4 style={{fontSize: "24px", fontWeight: "bold", marginBottom: "8px", color: "#ffffff"}}>POLLBASE</h4>
              <p style={{fontSize: "13px", color: "#94a3b8", fontStyle: "italic", marginBottom: "16px"}}>Currently Working 🚀</p>
              <p style={{fontSize: "15px", color: "#cbd5e1", lineHeight: "1.6", marginBottom: "16px"}}>Innovative polling platform with scalable backend architecture, real-time data processing, and microservices.</p>
              <div style={{display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "16px"}}>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Java</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Spring Boot</span>
                <span style={{backgroundColor: "rgba(91,124,153,0.3)", color: "#5b7c99", padding: "4px 12px", borderRadius: "9999px", fontSize: "12px", fontWeight: "600"}}>Real-time</span>
              </div>
              <a href="https://github.com/Sriram00000/POLLBASE" target="_blank" rel="noopener noreferrer" style={{display: "inline-flex", alignItems: "center", gap: "8px", color: "#5b7c99", textDecoration: "none", fontWeight: "600"}} onMouseEnter={(e) => e.target.style.color = '#6b8fb5'} onMouseLeave={(e) => e.target.style.color = '#5b7c99'}>
                View on GitHub <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" style={{padding: "80px 16px", backgroundColor: "#0a0a0a"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "48px", textAlign: "center", color: "#ffffff"}}>Education</h3>
          <div style={{display: "grid", gap: "32px", maxWidth: "800px", margin: "0 auto"}}>
            <div style={{backgroundColor: "rgba(30, 41, 59, 0.5)", padding: "32px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99", transition: "all 0.3s ease"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateX(8px)';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateX(0)';}}>
              <div style={{display: "flex", alignItems: "flex-start", gap: "16px"}}>
                <div style={{marginTop: "4px"}}>
                  <Award size={28} color="#5b7c99" />
                </div>
                <div style={{flex: 1}}>
                  <h4 style={{fontSize: "22px", fontWeight: "bold", color: "#ffffff", marginBottom: "4px"}}>Bachelor of Technology in Artificial Intelligence</h4>
                  <p style={{fontSize: "16px", color: "#5b7c99", fontWeight: "600", marginBottom: "8px"}}>Vidhya Jyothi Institute of Science and Technology</p>
                  <p style={{fontSize: "14px", color: "#cbd5e1", marginBottom: "12px"}}>2020 - 2024</p>
                  <div style={{display: "flex", gap: "24px", flexWrap: "wrap"}}>
                    <div>
                      <p style={{fontSize: "13px", color: "#94a3b8"}}>CGPA</p>
                      <p style={{fontSize: "18px", fontWeight: "bold", color: "#5b7c99"}}>7.36 / 10.0</p>
                    </div>
                    <div>
                      <p style={{fontSize: "13px", color: "#94a3b8"}}>Location</p>
                      <p style={{fontSize: "16px", fontWeight: "600", color: "#cbd5e1"}}>Hyderabad</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{backgroundColor: "rgba(30, 41, 59, 0.5)", padding: "32px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99"}}>
              <h4 style={{fontSize: "20px", fontWeight: "bold", color: "#ffffff", marginBottom: "16px"}}>Key Courses & Skills</h4>
              <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px"}}>
                <p style={{fontSize: "14px", color: "#cbd5e1"}}>• Data Structures & Algorithms</p>
                <p style={{fontSize: "14px", color: "#cbd5e1"}}>• Database Management Systems</p>
                <p style={{fontSize: "14px", color: "#cbd5e1"}}>• Object-Oriented Programming</p>
                <p style={{fontSize: "14px", color: "#cbd5e1"}}>• Web Development & APIs</p>
                <p style={{fontSize: "14px", color: "#cbd5e1"}}>• Software Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

        <section id="certifications" style={{padding: "80px 16px", backgroundColor: "rgba(30, 41, 59, 0.5)"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "48px", textAlign: "center", color: "#ffffff"}}>Certifications & Achievements</h3>
          <div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px"}}>
            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "24px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99", transition: "all 0.3s ease"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateY(-8px)';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)';}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px"}}>
                <span style={{fontSize: "24px"}}>☕</span>
                <h4 style={{fontSize: "18px", fontWeight: "bold", color: "#ffffff"}}>Java Programming & Software Engineering</h4>
              </div>
              <p style={{fontSize: "14px", color: "#94a3b8", marginBottom: "8px"}}>Great Learning</p>
              <p style={{fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6"}}>Comprehensive training in Java fundamentals, OOP concepts, and software engineering best practices.</p>
            </div>

            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "24px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99", transition: "all 0.3s ease"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateY(-8px)';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)';}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px"}}>
                <span style={{fontSize: "24px"}}>🌱</span>
                <h4 style={{fontSize: "18px", fontWeight: "bold", color: "#ffffff"}}>Spring Framework for Beginners</h4>
              </div>
              <p style={{fontSize: "14px", color: "#94a3b8", marginBottom: "8px"}}>Great Learning</p>
              <p style={{fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6"}}>Certification in Spring Framework fundamentals and core concepts for building enterprise applications.</p>
            </div>

            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "24px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99", transition: "all 0.3s ease"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateY(-8px)';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)';}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px"}}>
                <span style={{fontSize: "24px"}}>🤖</span>
                <h4 style={{fontSize: "18px", fontWeight: "bold", color: "#ffffff"}}>Machine Learning with Python</h4>
              </div>
              <p style={{fontSize: "14px", color: "#94a3b8", marginBottom: "8px"}}>Great Learning</p>
              <p style={{fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6"}}>Training in ML fundamentals, data analysis, and Python libraries for intelligent systems development.</p>
            </div>

            <div style={{backgroundColor: "rgba(15, 23, 42, 0.8)", padding: "24px", borderRadius: "12px", border: "2px solid rgba(91,124,153,0.3)", borderLeft: "6px solid #5b7c99", transition: "all 0.3s ease"}} onMouseEnter={(e) => {e.currentTarget.style.boxShadow = '0 12px 28px rgba(91,124,153,0.4)'; e.currentTarget.style.transform = 'translateY(-8px)';}} onMouseLeave={(e) => {e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)';}}>
              <div style={{display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px"}}>
                <span style={{fontSize: "24px"}}>🏆</span>
                <h4 style={{fontSize: "18px", fontWeight: "bold", color: "#ffffff"}}>Hackathon Finalist</h4>
              </div>
              <p style={{fontSize: "14px", color: "#94a3b8", marginBottom: "8px"}}>3rd Place Achievement</p>
              <p style={{fontSize: "14px", color: "#cbd5e1", lineHeight: "1.6"}}>Secured 3rd place in college-level coding challenge showcasing innovative backend solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{padding: "80px 16px", background: "linear-gradient(135deg, rgba(91,124,153,0.3) 0%, rgba(107,143,181,0.3) 100%)", color: "#ffffff", textAlign: "center", borderTop: "1px solid rgba(91,124,153,0.3)"}}>
        <div style={{maxWidth: "1280px", margin: "0 auto"}}>
          <h3 style={{fontSize: "36px", fontWeight: "bold", marginBottom: "16px"}}>Let's Connect</h3>
          <p style={{fontSize: "18px", marginBottom: "32px", color: "#cbd5e1"}}>Always interested in exciting projects and connecting with developers.</p>
          <div style={{display: "flex", gap: "16px", justifyContent: "center", marginBottom: "48px", flexWrap: "wrap"}}>
            <a href="mailto:sairamvadlakonda3@gmail.com" target="_blank" rel="noopener noreferrer" style={{border: "1px solid rgba(91,124,153,0.4)", color: "#5b7c99", padding: "12px 32px", borderRadius: "8px", textDecoration: "none", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s"}} onMouseEnter={(e) => {e.target.style.backgroundColor = 'rgba(91,124,153,0.2)'; e.target.style.transform = 'translateY(-3px)';}} onMouseLeave={(e) => {e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)';}}>
              <Mail size={20} /> Email
            </a>
            <a href="https://www.linkedin.com/in/sai-ram-vadlakonda-6a4468228" target="_blank" rel="noopener noreferrer" style={{border: "1px solid rgba(91,124,153,0.4)", color: "#5b7c99", padding: "12px 32px", borderRadius: "8px", textDecoration: "none", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s"}} onMouseEnter={(e) => {e.target.style.backgroundColor = 'rgba(91,124,153,0.2)'; e.target.style.transform = 'translateY(-3px)';}} onMouseLeave={(e) => {e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)';}}>
              <Linkedin size={20} /> LinkedIn
            </a>
            <a href="https://github.com/Sriram00000" target="_blank" rel="noopener noreferrer" style={{border: "1px solid rgba(91,124,153,0.4)", color: "#5b7c99", padding: "12px 32px", borderRadius: "8px", textDecoration: "none", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px", transition: "all 0.3s"}} onMouseEnter={(e) => {e.target.style.backgroundColor = 'rgba(91,124,153,0.2)'; e.target.style.transform = 'translateY(-3px)';}} onMouseLeave={(e) => {e.target.style.backgroundColor = 'transparent'; e.target.style.transform = 'translateY(0)';}}>
              <Github size={20} /> GitHub
            </a>
          </div>
          <div style={{display: "flex", flexDirection: "column", gap: "12px"}}>
            <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"}}>
              <Mail size={20} />
              <p>sairamvadlakonda3@gmail.com</p>
            </div>
            <div style={{display: "flex", alignItems: "center", justifyContent: "center", gap: "8px"}}>
              <MapPin size={20} />
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{backgroundColor: "#0a0a0a", color: "#cbd5e1", padding: "32px 16px", textAlign: "center", borderTop: "1px solid rgba(91,124,153,0.2)"}}>
        <p style={{opacity: 0.75}}>© 2024 Sairam Vadlakonda. All rights reserved.</p>
        <p style={{fontSize: "13px", opacity: 0.5, marginTop: "8px"}}>Built with React</p>
      </footer>
    </div>
  );
}
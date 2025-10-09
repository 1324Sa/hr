import React, { useState } from "react";
import "./App.css";

const siteData = {
  ownerName: "Saleh khaled Alzhrani",
  bio: "Professional Certifications & Achievements Portfolio",
  certificates: [
    {
      title: "IBM Cybersecurity Analyst Professional Certificate",
      date: "2025-01-15",
      link: "https://www.credly.com/badges/77207f6d-b649-41e4-8599-3ef162dc8727/public_url",
      description: "Completed IBM Cybersecurity Analyst Professional Certificate",
    },
    {
      title: "MCIT Jr Data Scientist",
      date: "2025-03-20",
      link: "https://certs.ine.com/4ead1d39-dc93-4319-ab82-92373142a563#acc.PMvQufkR",
      description: "Completed MCIT Jr Data Scientist Certification.",
    },
    {
      title: "IBM Data Analyst Professional Certificate",
      date: "2025-05-10",
      link: "https://www.credly.com/badges/3136ecfd-298d-4f8e-b1c6-061db0c3c54e/public_url",
      description: "Completed IBM Data Analyst Professional Certificate.",
    },
    {
      title: "IBM DevOps and Software Engineering Professional Certificate",
      date: "2025-04-05",
      link: "https://www.credly.com/org/coursera/badge/ibm-devops-and-software-engineering-professional-ce",
      description: "Completed IBM DevOps and Software Engineering Professional Certificate.",
    },
    {
      title: "IBM Full Stack Software Developer Professional Certificate",
      date: "2025-05-15",
      link: "https://www.credly.com/org/ibm/badge/ibm-full-stack-software-developer-professional-cert",
      description: "Completed IBM Full Stack Software Developer Professional Certificate.",
    },
  ],
  achievements: [
    "Built a personal portfolio website. | Computer Science Data Scientist ",
    "Contributed to open-source projects. | LinkedIn https://www.linkedin.com/in/salehkhaledal-zhrani",
    "Best regards Saleh Khaled Al-Zahrani |CV https://drive.google.com/file/d/1-kR4NVFXhJVlR2-IqXPVE5fzf1FNYlZ8/view?usp=sharing",
  ],
};

function App() {
  const [lang, setLang] = useState("en");

  const toggleLang = () => {
    setLang(lang === "en" ? "ar" : "en");
  };

  return (
    <div className="App" dir={lang === "ar" ? "rtl" : "ltr"}>
      <header className="App-header">
        <h1>{siteData.ownerName}</h1>
        <p>{siteData.bio}</p>
        <button className="lang-btn" onClick={toggleLang}>
          {lang === "en" ? "Switch to Arabic" : "التبديل للإنجليزية"}
        </button>

        <section>
          <h2>{lang === "en" ? "Certificates" : "الشهادات"}</h2>
          <div className="cards">
            {siteData.certificates.map((cert, index) => (
              <div key={index} className="card">
                <h3>{cert.title}</h3>
                <span className="date">{cert.date}</span>
                <p>{cert.description}</p>
                <a href={cert.link} target="_blank" rel="noopener noreferrer">
                  {lang === "en" ? "View Certificate" : "عرض الشهادة"}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2>{lang === "en" ? "Achievements" : "الإنجازات"}</h2>
          <ul className="achievements">
            {siteData.achievements.map((ach, index) => (
              <li key={index}>{ach}</li>
            ))}
          </ul>
        </section>
      </header>
    </div>
  );
}

export default App;
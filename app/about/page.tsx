"use client";

import Link from "next/link";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiDownload } from "react-icons/fi";
import ContactForm from "@/components/contactForm";
import { useLanguage } from "@/components/language-provider";

type DomainItem = {
  title: string;
  note: string;
  href?: string;
};

type Domain = {
  index: string;
  title: string;
  description: string;
  items: DomainItem[];
};

type Experience = {
  role: string;
  company: string;
  period: string;
  bullets: string[];
};

type Education = {
  degree: string;
  school: string;
  period: string;
};

type SkillGroup = {
  label: string;
  skills: string[];
};

const frenchDomains: Domain[] = [
  {
    index: "01",
    title: "Développement web",
    description: "Je conçois et développe des applications web modernes, responsives et accessibles, de l'interface jusqu'à l'API : React, Next.js, TypeScript, Node.js et PostgreSQL.",
    items: [
      { title: "StudyBoard — Portails Teacher, Student et Parent", note: "Gestion scolaire · React, Tailwind CSS", href: "https://instructor.bmlsms.com/" },
      { title: "LUMUS Health — Gestion hospitalière", note: "Patients, chambres, pharmacie et services · React, Tailwind CSS", href: "https://testnet.bmlhms.com/auth/sign-in" },
      { title: "MRHE — Ministère des Ressources Hydrauliques et de l'Électricité", note: "Portail institutionnel · React, Tailwind CSS", href: "https://zealous-bay-0181b8e0f.4.azurestaticapps.net/" },
      { title: "Set of Flutes Kinshasa — Site officiel", note: "Collectif musical · responsive et SEO", href: "https://www.setoffluteskin.com/" },
    ],
  },
  {
    index: "02",
    title: "Enseignement & formation",
    description: "Diplômée en pédagogie générale, je transmets le numérique avec des supports clairs et adaptés : initiation à l'informatique, ateliers TIC et suivi individualisé des apprenants.",
    items: [
      { title: "École du poste Miba — Stage d'enseignement", note: "2019 · supports pédagogiques innovants et suivi individualisé des élèves" },
      { title: "StudyBoard — Plateforme scolaire", note: "Un outil numérique pensé pour les enseignants, les élèves et les parents", href: "https://instructor.bmlsms.com/" },
      { title: "Diplôme d'État en Pédagogie générale", note: "ESGTK/MIBA · 2013–2019" },
    ],
  },
  {
    index: "03",
    title: "IT Support & assistance technique",
    description: "J'accompagne les utilisateurs et les équipes dans l'usage des outils numériques : diagnostic et résolution d'anomalies, configuration, bases de données et documentation.",
    items: [
      { title: "Support applicatif — Applications BML", note: "Diagnostic et correction d'anomalies sur StudyBoard, LUMUS Health et MRHE" },
      { title: "Déploiement & environnements", note: "Render, Azure Static Web Apps, Vercel, Git/GitHub et Azure DevOps" },
      { title: "Bases de données & outils", note: "PostgreSQL, Paquet Office, Canva, Figma et Asana" },
    ],
  },
];

const englishDomains: Domain[] = [
  {
    index: "01",
    title: "Web development",
    description: "I design and build modern, responsive, accessible web applications, from the interface to the API: React, Next.js, TypeScript, Node.js and PostgreSQL.",
    items: [
      { title: "StudyBoard — Teacher, Student and Parent portals", note: "School management · React, Tailwind CSS", href: "https://instructor.bmlsms.com/" },
      { title: "LUMUS Health — Hospital management", note: "Patients, rooms, pharmacy and services · React, Tailwind CSS", href: "https://testnet.bmlhms.com/auth/sign-in" },
      { title: "MRHE — Ministry of Water Resources and Electricity", note: "Institutional portal · React, Tailwind CSS", href: "https://zealous-bay-0181b8e0f.4.azurestaticapps.net/" },
      { title: "Set of Flutes Kinshasa — Official website", note: "Music collective · responsive design and SEO", href: "https://www.setoffluteskin.com/" },
    ],
  },
  {
    index: "02",
    title: "Teaching & training",
    description: "With a degree in general education, I teach digital skills through clear, adapted materials: computer basics, ICT workshops and individual follow-up for learners.",
    items: [
      { title: "École du poste Miba — Teaching placement", note: "2019 · creative teaching materials and individual student follow-up" },
      { title: "StudyBoard — School platform", note: "A digital tool designed for teachers, students and parents", href: "https://instructor.bmlsms.com/" },
      { title: "State Diploma in General Education", note: "ESGTK/MIBA · 2013–2019" },
    ],
  },
  {
    index: "03",
    title: "IT support & technical assistance",
    description: "I help users and teams get the most out of digital tools: troubleshooting, configuration, databases and documentation.",
    items: [
      { title: "Application support — BML applications", note: "Diagnosing and fixing issues in StudyBoard, LUMUS Health and MRHE" },
      { title: "Deployment & environments", note: "Render, Azure Static Web Apps, Vercel, Git/GitHub and Azure DevOps" },
      { title: "Databases & tools", note: "PostgreSQL, Microsoft Office, Canva, Figma and Asana" },
    ],
  },
];

const frenchExperiences: Experience[] = [
  {
    role: "Développeuse frontend",
    company: "BML Business Center",
    period: "Jan 2025 – Déc 2026",
    bullets: [
      "Conception, développement et maintenance d'interfaces web modernes et responsives.",
      "Développement de fonctionnalités avec React.js, Next.js, TypeScript et Tailwind CSS.",
      "Intégration et consommation d'API REST pour connecter les interfaces aux services backend.",
      "Optimisation des performances et de l'accessibilité des applications.",
      "Correction des anomalies et collaboration avec l'équipe backend.",
    ],
  },
  {
    role: "Stagiaire en enseignement",
    company: "École du poste Miba",
    period: "Jan – Fév 2019",
    bullets: [
      "Création de supports pédagogiques innovants pour favoriser l'apprentissage des élèves.",
      "Organisation d'activités culturelles et linguistiques pour immerger les élèves dans la langue française.",
      "Suivi individualisé des progrès des élèves et adaptation des méthodes d'enseignement.",
    ],
  },
];

const englishExperiences: Experience[] = [
  {
    role: "Frontend developer",
    company: "BML Business Center",
    period: "Jan 2025 – Dec 2026",
    bullets: [
      "Designed, built and maintained modern, responsive web interfaces.",
      "Developed features with React.js, Next.js, TypeScript and Tailwind CSS.",
      "Integrated and consumed REST APIs to connect interfaces with backend services.",
      "Improved application performance and accessibility.",
      "Fixed bugs and collaborated with the backend team.",
    ],
  },
  {
    role: "Teaching intern",
    company: "École du poste Miba",
    period: "Jan – Feb 2019",
    bullets: [
      "Created creative teaching materials to support student learning.",
      "Organised cultural and language activities to immerse students in French.",
      "Followed each student's progress individually and adapted teaching methods.",
    ],
  },
];

const frenchEducation: Education[] = [
  { degree: "Licence en Sciences informatiques et de gestion (LMD)", school: "Institut Supérieur Pédagogique (ISP), Kinshasa", period: "En cours · L2" },
  { degree: "Formation en développement web et mobile (Bac+2)", school: "Kadea Academy, Kinshasa", period: "2024" },
  { degree: "Diplôme d'État en Pédagogie générale", school: "ESGTK/MIBA, Mbujimayi", period: "2013 – 2019" },
];

const englishEducation: Education[] = [
  { degree: "Bachelor's degree in Computer Science and Management (LMD)", school: "Institut Supérieur Pédagogique (ISP), Kinshasa", period: "In progress · Year 2" },
  { degree: "Web and mobile development training (Bac+2)", school: "Kadea Academy, Kinshasa", period: "2024" },
  { degree: "State Diploma in General Education", school: "ESGTK/MIBA, Mbujimayi", period: "2013 – 2019" },
];

const frenchSkillGroups: SkillGroup[] = [
  { label: "Développement web", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Node.js", "Express", "Adonis", "Java", "PostgreSQL", "API REST", "Git", "GitHub", "Azure DevOps", "Render"] },
  { label: "Enseignement & formation", skills: ["Pédagogie générale", "Création de supports pédagogiques", "Animation d'ateliers TIC", "Initiation à l'informatique", "Suivi individualisé"] },
  { label: "Support & outils", skills: ["Assistance utilisateurs", "Diagnostic & résolution d'anomalies", "Documentation technique", "Paquet Office", "Canva", "Figma", "Asana"] },
];

const englishSkillGroups: SkillGroup[] = [
  { label: "Web development", skills: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Node.js", "Express", "Adonis", "Java", "PostgreSQL", "REST API", "Git", "GitHub", "Azure DevOps", "Render"] },
  { label: "Teaching & training", skills: ["General education", "Teaching materials design", "ICT workshop facilitation", "Computer basics", "Individual follow-up"] },
  { label: "Support & tools", skills: ["User assistance", "Troubleshooting", "Technical documentation", "Microsoft Office", "Canva", "Figma", "Asana"] },
];

export default function About() {
  const { language } = useLanguage();
  const isEnglish = language === "en";
  const domains = isEnglish ? englishDomains : frenchDomains;
  const experiences = isEnglish ? englishExperiences : frenchExperiences;
  const education = isEnglish ? englishEducation : frenchEducation;
  const skillGroups = isEnglish ? englishSkillGroups : frenchSkillGroups;

  return (
    <main id="main-content" className="about-page">
      <section className="about-intro" aria-labelledby="about-title">
        <div>
          <p className="section-kicker">{isEnglish ? "The person behind the work" : "Derrière les projets"}</p>
          <h1 id="about-title">{isEnglish ? "About me" : "À propos de moi"}</h1>
        </div>
        <div className="about-intro-copy">
          <h2>{isEnglish ? "Full-stack developer, ICT trainer and IT support assistant, with a background in general education." : "Développeuse full-stack, formatrice en informatique et support technique, diplômée en pédagogie générale."}</h2>
          <p>
            {isEnglish
              ? "I’m looking for meaningful opportunities where I can build accessible web products, teach digital skills and support users in their day-to-day tools. I enjoy solving problems, learning new technologies and shaping ideas into useful experiences. Outside of code, I’m inspired by music, design and the people I work with."
              : "Je recherche des opportunités enrichissantes où je peux créer des produits web accessibles, transmettre le numérique et accompagner les utilisateurs dans leurs outils du quotidien. J’aime résoudre des problèmes, apprendre de nouvelles technologies et transformer des idées en expériences utiles. En dehors du code, la musique, le design et les rencontres nourrissent ma curiosité."}
          </p>
          <div className="home-actions">
            <a className="brand-button" href={isEnglish ? "/CV_Antho_Belebele_EN.pdf" : "/CV_Antho_Belebele_FR.pdf"} download={isEnglish ? "Antoinette_Belebele_CV_EN.pdf" : "Antoinette_Belebele_CV_FR.pdf"}>
              {isEnglish ? "Download my CV" : "Télécharger mon CV"} <FiDownload aria-hidden="true" />
            </a>
            <a className="text-link" href={isEnglish ? "/CV_Antho_Belebele_FR.pdf" : "/CV_Antho_Belebele_EN.pdf"} download={isEnglish ? "Antoinette_Belebele_CV_FR.pdf" : "Antoinette_Belebele_CV_EN.pdf"}>
              {isEnglish ? "CV en français" : "CV in English"}
            </a>
            <a className="social-link" href="https://www.linkedin.com/in/antoinette-belebele-443943260/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedinIn aria-hidden="true" /></a>
            <a className="social-link" href="https://github.com/AntoBbk9" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <div className="about-photo-grid" aria-label={isEnglish ? "Selected photos" : "Quelques photos"}>
        <img src="/img2.jpg" alt="" />
        <img src="/img.jpg" alt="" />
        <img src="/img3.jpg" alt="" />
        <img src="/img4.jpg" alt="" />
        <img src="/img5.jpg" alt="" />

      </div>

      <section className="about-domains" aria-labelledby="domains-title">
        <div className="about-domains-head">
          <div>
            <p className="section-kicker">{isEnglish ? "What I do" : "Ce que je fais"}</p>
            <h2 id="domains-title">{isEnglish ? "Development, teaching and support" : "Développement, enseignement et support"}</h2>
          </div>
          <Link href="/projects/projects-development" className="text-link">
            {isEnglish ? "Browse all projects" : "Tous les projets"} <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="about-domains-grid">
          {domains.map((domain) => (
            <article key={domain.index} className="domain-card">
              <div className="domain-card-head">
                <h3>{domain.title}</h3>
                <span className="domain-index" aria-hidden="true">{domain.index}</span>
              </div>
              <p className="domain-copy">{domain.description}</p>
              <div className="domain-extras">
                <p className="domain-list-title">{isEnglish ? "Projects & experience" : "Projets & expériences"}</p>
                <ul className="domain-list">
                  {domain.items.map((item) => (
                    <li key={item.title}>
                      {item.href ? (
                        <a className="domain-item-title domain-item-link" href={item.href} target="_blank" rel="noopener noreferrer">
                          <span>{item.title}</span>
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="domain-item-title">{item.title}</span>
                      )}
                      <span className="domain-item-note">{item.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="experience-title">
        <div>
          <p className="section-kicker">{isEnglish ? "Experience" : "Parcours"}</p>
          <h2 id="experience-title">{isEnglish ? "Where I’ve contributed" : "Mes expériences"}</h2>
        </div>
        <div>
          {experiences.map((experience) => (
            <div key={`${experience.company}-${experience.role}`} className="experience-item">
              <div className="experience-title">
                <h3>{experience.role}</h3>
                <span>{experience.period}</span>
              </div>
              <p className="experience-company">{experience.company}</p>
              <ul className="experience-list">
                {experience.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="education-title">
        <div>
          <p className="section-kicker">{isEnglish ? "Education" : "Formation"}</p>
          <h2 id="education-title">{isEnglish ? "Training & degrees" : "Formation & diplômes"}</h2>
        </div>
        <div>
          {education.map((item) => (
            <div key={item.degree} className="education-item">
              <div className="experience-title">
                <h3>{item.degree}</h3>
                <span>{item.period}</span>
              </div>
              <p className="experience-company">{item.school}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" aria-labelledby="skills-title">
        <div>
          <p className="section-kicker">{isEnglish ? "What I work with" : "Mes outils"}</p>
          <h2 id="skills-title">{isEnglish ? "Skills & tools" : "Compétences & outils"}</h2>
        </div>
        <div>
          <p className="about-section-copy">
            {isEnglish
              ? "I keep developing my skills across web development, teaching and technical support, exploring tools and methods that help me build modern, reliable and user-focused products."
              : "Je développe continuellement mes compétences en développement web, en pédagogie et en support technique, en explorant les outils et méthodes qui permettent de créer des produits modernes, fiables et centrés sur les utilisateurs."}
          </p>
          <div className="skill-groups">
            {skillGroups.map((group) => (
              <div key={group.label} className="skill-group">
                <p className="skill-group-label">{group.label}</p>
                <div className="skill-list">
                  {group.skills.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}

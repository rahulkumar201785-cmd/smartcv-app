import { createContext, useContext, useState } from "react";

const ResumeContext = createContext();

const defaultResume = {
  id: null,
  title: "",
  template: "classic",
  accentColor: "#10b981",
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
    photo: "",
    jobTitle: "",
  },
  summary: "",
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
};

export function ResumeProvider({ children }) {
  const [currentResume, setCurrentResume] = useState(defaultResume);
  const [resumes, setResumes] = useState(() => {
    const saved = localStorage.getItem("smartcv_resumes");
    return saved ? JSON.parse(saved) : [];
  });

  const updateResume = (updates) => {
    setCurrentResume((prev) => ({ ...prev, ...updates }));
  };

  const updatePersonalInfo = (field, value) => {
    setCurrentResume((prev) => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value },
    }));
  };

  const addItem = (section, item) => {
    setCurrentResume((prev) => ({
      ...prev,
      [section]: [...prev[section], { ...item, id: Date.now() }],
    }));
  };

  const updateItem = (section, id, updates) => {
    setCurrentResume((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    }));
  };

  const removeItem = (section, id) => {
    setCurrentResume((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  };

  const saveResume = () => {
    const resumeToSave = {
      ...currentResume,
      id: currentResume.id || Date.now(),
      updatedAt: new Date().toISOString(),
    };

    setResumes((prev) => {
      const existing = prev.find((r) => r.id === resumeToSave.id);
      const updated = existing
        ? prev.map((r) => (r.id === resumeToSave.id ? resumeToSave : r))
        : [...prev, resumeToSave];
      localStorage.setItem("smartcv_resumes", JSON.stringify(updated));
      return updated;
    });

    setCurrentResume(resumeToSave);
    return resumeToSave;
  };

  const loadResume = (resumeId) => {
    const resume = resumes.find((r) => r.id === parseInt(resumeId));
    if (resume) {
      setCurrentResume(resume);
    }
  };

  const deleteResume = (resumeId) => {
    setResumes((prev) => {
      const updated = prev.filter((r) => r.id !== parseInt(resumeId));
      localStorage.setItem("smartcv_resumes", JSON.stringify(updated));
      return updated;
    });
  };

  const generateSummary = (level) => {
    const summaries = {
      junior: `Proven ${currentResume.personalInfo.jobTitle || "Professional"} with 1-2 years of experience in developing and deploying applications. Skilled in modern technologies and frameworks. Eager to learn new technologies and contribute to innovative projects with a growth mindset.`,
      mid: `Highly skilled ${currentResume.personalInfo.jobTitle || "Professional"} with 3+ years of experience in building and maintaining complex applications. Proficient in multiple technologies and frameworks. Passionate about creating user-centric and responsive experiences.`,
      senior: `Senior ${currentResume.personalInfo.jobTitle || "Professional"} with 6+ years of experience, expertly designing, developing, and deploying high-performance, scalable solutions. Proficient in advanced technologies, consistently delivering complex, user-centric solutions that drive business success and innovation.`,
    };
    return summaries[level] || summaries.mid;
  };

  const value = {
    currentResume,
    resumes,
    updateResume,
    updatePersonalInfo,
    addItem,
    updateItem,
    removeItem,
    saveResume,
    loadResume,
    deleteResume,
    generateSummary,
  };

  return (
    <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within ResumeProvider");
  }
  return context;
}

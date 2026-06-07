export default function ResumePreview({ resume }) {
  const { personalInfo, summary, experience, education, skills, projects, certifications, languages, template, accentColor } = resume

  const getTemplateStyles = () => {
    switch (template) {
      case 'modern':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'border-b-2 pb-4 mb-6',
          name: `text-3xl font-bold mb-1`,
          title: 'text-lg text-gray-600 mb-3',
          section: 'mb-6',
          sectionTitle: `text-lg font-bold uppercase tracking-wider mb-3 pb-1 border-b-2`,
          accent: accentColor,
        }
      case 'minimal-image':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'flex items-start gap-6 mb-6',
          name: 'text-3xl font-bold mb-1',
          title: 'text-lg text-gray-500 mb-2',
          section: 'mb-5',
          sectionTitle: `text-sm font-bold uppercase tracking-widest mb-3`,
          accent: accentColor,
        }
      case 'minimal':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'mb-6',
          name: 'text-3xl font-light mb-1',
          title: 'text-base text-gray-500 mb-3',
          section: 'mb-5',
          sectionTitle: `text-sm font-semibold uppercase tracking-wide mb-2 pb-1 border-b`,
          accent: accentColor,
        }
      default:
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'text-center border-b-2 pb-4 mb-6',
          name: 'text-3xl font-bold mb-1',
          title: 'text-lg text-gray-600 mb-2',
          section: 'mb-5',
          sectionTitle: `text-lg font-bold mb-3 pb-1 border-b-2`,
          accent: accentColor,
        }
    }
  }

  const styles = getTemplateStyles()

  const renderContactInfo = () => {
    const items = []
    if (personalInfo?.email) items.push({ icon: '✉', text: personalInfo.email })
    if (personalInfo?.phone) items.push({ icon: '✆', text: personalInfo.phone })
    if (personalInfo?.location) items.push({ icon: '◎', text: personalInfo.location })
    if (personalInfo?.linkedin) items.push({ icon: 'in', text: personalInfo.linkedin })
    if (personalInfo?.website) items.push({ icon: '🔗', text: personalInfo.website })

    return (
      <div className={`flex flex-wrap gap-3 text-sm text-gray-600 ${template === 'classic' ? 'justify-center' : ''}`}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-1">
            <span style={{ color: accentColor }}>{item.icon}</span> {item.text}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className={styles.container} style={{ minHeight: '297mm' }}>
      <div className={styles.header} style={{ borderColor: template === 'classic' ? accentColor : undefined }}>
        {template === 'minimal-image' && personalInfo?.photo && (
          <img 
            src={personalInfo.photo} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-2"
            style={{ borderColor: accentColor }}
          />
        )}
        <div className="flex-1">
          <h1 className={styles.name} style={{ color: template === 'modern' ? accentColor : undefined }}>
            {personalInfo?.fullName || 'Your Name'}
          </h1>
          <p className={styles.title}>{personalInfo?.jobTitle || 'Professional Title'}</p>
          {renderContactInfo()}
        </div>
      </div>

      {summary && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            {template === 'modern' ? 'Professional Summary' : 'Summary'}
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">{summary}</p>
        </div>
      )}

      {experience?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            {template === 'modern' ? 'Professional Experience' : 'Experience'}
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-sm text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ''}</p>
                  </div>
                  <span className="text-sm text-gray-500">{exp.startDate} - {exp.endDate || 'Present'}</span>
                </div>
                {exp.description && (
                  <ul className="mt-2 space-y-1">
                    {exp.description.split('\n').map((line, i) => (
                      line.trim() && <li key={i} className="text-sm text-gray-600 pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-gray-400">{line.trim()}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {education?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-sm text-gray-600">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                </div>
                <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {skills?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill.id} className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: accentColor + '15', color: accentColor, border: `1px solid ${accentColor}30` }}>
                {skill.name} {skill.rating > 0 && `(${skill.rating}/5)`}
              </span>
            ))}
          </div>
        </div>
      )}

      {projects?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                <p className="text-sm text-gray-600">{proj.description}</p>
                {proj.link && <p className="text-sm" style={{ color: accentColor }}>{proj.link}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {certifications?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            Certifications
          </h2>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span className="text-sm font-medium text-gray-900">{cert.name}</span>
                <span className="text-sm text-gray-500">{cert.issuer} • {cert.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {languages?.length > 0 && (
        <div className={styles.section}>
          <h2 className={styles.sectionTitle} style={{ color: accentColor, borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined }}>
            Languages
          </h2>
          <div className="flex flex-wrap gap-3">
            {languages.map((lang) => (
              <span key={lang.id} className="text-sm text-gray-700">
                {lang.name} <span className="text-gray-400">({lang.proficiency})</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import React from 'react';
import { Calendar, MapPin, Building, Award } from 'lucide-react';

interface ExperienceItem {
  id: number;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string | 'Present';
  description: string[];
  technologies: string[];
  achievements?: string[];
}

interface EducationItem {
  id: number;
  degree: string;
  school: string;
  location: string;
  year: string;
  highlights: string[];
  status: 'Current' | 'Completed';
}

interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  status: 'In Progress' | 'Completed' | 'Certified';
}

const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      company: 'CBL Group',
      position: 'Software Developer (Intern)',
      location: 'Sri Lanka',
      startDate: '2023 NOV',
      endDate: '2024 MAY',
      description: [
        'Played a key role in the development process by contributing to the front end (React) and back end (NestJS) development of the Change Request Management System',
        'Assisted in the development and improvement of CBL Force using PHP and PostgreSQL',
        'Contributed to preparing and organizing documentation for CBL Focus India',
        'Actively participated in auditing processes for the helpdesk'
      ],
      technologies: ['React', 'NestJS', 'PHP', 'PostgreSQL', 'JavaScript', 'TypeScript'],
      achievements: [
        'Successfully contributed to Change Request Management System development',
        'Improved CBL Force application functionality and performance',
        'Organized comprehensive documentation for international projects',
        'Supported helpdesk audit processes ensuring quality standards'
      ]
    }
  ];

  const education: EducationItem[] = [
    {
      id: 1,
      degree: 'HD in Computing and Software Engineering',
      school: 'ICBT (Awarded By Cardiff Metropolitan University)',
      location: 'Sri Lanka',
      year: '2024 May - Present',
      highlights: ['Higher Diploma in Computing', 'Software Engineering Specialization'],
      status: 'Current'
    },
    {
      id: 2,
      degree: 'Full Stack Development Course',
      school: 'University of Moratuwa',
      location: 'Sri Lanka',
      year: '2023 AUG - 2024 FEB',
      highlights: ['Full Stack Development', 'Modern Web Technologies'],
      status: 'Completed'
    },
    {
      id: 3,
      degree: 'NVQ Level 1 - Computer Science (BCS01)',
      school: 'Avinya Academy Bandaragama',
      location: 'Sri Lanka',
      year: '2023 JAN - 2023 AUG',
      highlights: ['National Vocational Qualification', 'Computer Science Foundation'],
      status: 'Completed'
    },
    {
      id: 4,
      degree: 'G.C.E. Advanced Level - Mathematics Stream',
      school: 'St. Thomas\' College Matara',
      location: 'Matara, Sri Lanka',
      year: '2008 - 2022',
      highlights: ['Mathematics Stream', 'G.C.E. O/L (2018): 7 As, 2 Bs', 'Strong Foundation in Mathematics and Sciences'],
      status: 'Completed'
    }
  ];

  const certifications: CertificationItem[] = [

    {
      title: 'Full Stack Development Certification',
      issuer: 'University of Moratuwa',
      year: '2024',
      status: 'Completed'
    },
    {
      title: 'NVQ Level 1 - Computer Science (BCS01)',
      issuer: 'Avinya Academy Bandaragama',
      year: '2023',
      status: 'Certified'
    },
        {
      title: 'Dialog Telecommunication Technician',
      issuer: 'Dialog Axiata PLC',
      year: '2024',
      status: 'Certified'
    },
  ];

  return (
    <section
      id="experience"
      className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 experience-slide-in">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Experience & Education
            <span className="block w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mt-4 timeline-grow"></span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed experience-slide-in exp-delay-200">
            My professional journey and the experiences that have shaped my expertise in software development.
          </p>
        </div>

        {/* Professional Experience Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 flex items-center justify-center experience-slide-in exp-delay-400">
            <Building className="w-6 h-6 mr-3 text-emerald-600 icon-spin" />
            Professional Experience
          </h3>
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-600 to-teal-600 timeline-grow exp-delay-600"></div>
              
              {experiences.map((exp, index) => (
                <div key={exp.id} className={`relative flex items-start mb-12 last:mb-0 card-float-in exp-delay-${800 + (index * 200)}`}>
                  {/* Timeline Dot */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center shadow-lg z-10 timeline-pulse">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Experience Card */}
                  <div className="ml-8 flex-1 bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-gray-100 dark:border-gray-700 group">
                    {/* Header */}
                    <div className="mb-4">
                      <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                        {exp.position}
                      </h4>
                      <div className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                        {exp.company}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {exp.startDate} - {exp.endDate}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-gray-600 dark:text-gray-300 flex items-start">
                          <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    {/* Achievements */}
                    {exp.achievements && (
                      <div className="mb-4">
                        <h5 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                          <Award className="w-4 h-4 mr-1 text-yellow-500" />
                          Key Achievements
                        </h5>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                              <span className="w-1 h-1 bg-yellow-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={tech}
                          className={`px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 rounded-full skill-tag-bounce transform transition-all duration-300 hover:scale-110 hover:bg-emerald-100 dark:hover:bg-emerald-800/50 certification-fade exp-delay-${100 + (techIndex * 50)}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 flex items-center justify-center experience-slide-in exp-delay-1000">
            <Award className="w-6 h-6 mr-3 text-emerald-600 icon-spin" />
            Education
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {education.map((edu, index) => (
              <div key={edu.id} className={`bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 education-slide-up exp-delay-${1200 + (index * 200)} transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group`}>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 text-lg">
                  {edu.degree}
                </h4>
                <div className="text-emerald-600 dark:text-emerald-400 font-medium mb-2">
                  {edu.school}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-3 flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  {edu.location} • {edu.year}
                </div>
                <div className="mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    edu.status === 'Current' 
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                  }`}>
                    {edu.status}
                  </span>
                </div>
                <div className="space-y-2">
                  {edu.highlights.map((highlight, idx) => (
                    <div key={idx} className={`text-sm text-gray-600 dark:text-gray-300 flex items-center certification-fade exp-delay-${1400 + (idx * 50)} transform transition-all duration-200 hover:translate-x-1`}>
                      <span className="w-2 h-2 bg-emerald-600 rounded-full mr-3 flex-shrink-0 timeline-pulse"></span>
                      {highlight}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

           

        {/* Certifications Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 flex items-center justify-center experience-slide-in exp-delay-1600">
            <Award className="w-6 h-6 mr-3 text-emerald-600 icon-spin" />
            Certifications
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <div key={index} className={`bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 certification-fade exp-delay-${1800 + (index * 100)} transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 group text-center`}>
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 timeline-pulse">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-200">
                  {cert.title}
                </h4>
                <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-2">
                  {cert.issuer}
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{cert.year}</span>
                  <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                    cert.status === 'In Progress' 
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                      : cert.status === 'Completed' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                  }`}>
                    {cert.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
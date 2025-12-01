import React from 'react';
import { 
  Code2, 
  Database, 
  Server, 
  Smartphone,
  Globe,
  Zap
} from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: Code2,
      skills: ['React', 'TypeScript', 'Angular', 'Tailwind CSS'],
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Backend Development',
      icon: Server,
      skills: ['Node.js', 'Python', 'Nest.js', 'PHP'],
      color: 'from-teal-500 to-cyan-500',
    },
    {
      title: 'Mobile Development',
      icon: Smartphone,
      skills: ['React Native', 'Android Studio'],
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['SQL','PostgreSQL','Firebase'],
      color: 'from-amber-500 to-orange-500',
    },

  ];

  const achievements = [
    { icon: Globe, label: 'Web Applications', count: '5+' },
    { icon: Smartphone, label: 'Mobile Apps', count: '3+' },
    { icon: Zap, label: 'API Integrations', count: '2+' },
    
  ];

  return (
    <section
      id="skills"
      className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Skills & Expertise
            <span className="block w-20 h-1 bg-gradient-to-r from-emerald-600 to-teal-600 mx-auto mt-4"></span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I specialize in modern web technologies and have experience across the full development lifecycle, 
            from conception to deployment and maintenance.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 mb-20 justify-items-center max-w-4xl mx-auto">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="group relative bg-white dark:bg-gray-900 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 w-full max-w-md text-center"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${category.color} rounded-xl mb-6 transform group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                <category.icon className="w-8 h-8 text-white" />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 lg:p-12 shadow-xl border border-gray-100 dark:border-gray-700">
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">
            Project Achievements
          </h3>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement) => (
              <div
                key={achievement.label}
                className="text-center group cursor-pointer"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {achievement.count}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Ready to bring your ideas to life with cutting-edge technology?
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group inline-flex items-center px-8 py-4 text-lg font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full hover:from-emerald-700 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            Let's Work Together
            <div className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">
              →
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
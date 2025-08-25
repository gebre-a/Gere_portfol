// import React from 'react';
// import { Code, Database, Network, Brain } from 'lucide-react';

// const Skills = () => {
//   const skillCategories = [
//     {
//       icon: Brain,
//       title: "Data Science",
//       skills: [
//         { name: "Python", level: 95 },
//         { name: "R", level: 85 },
//         { name: "Machine Learning", level: 90 },
//         { name: "Deep Learning", level: 80 },
//         { name: "Statistical Analysis", level: 92 }
//       ]
//     },
//     {
//       icon: Network,
//       title: "Network Engineering",
//       skills: [
//         { name: "Network Design", level: 88 },
//         { name: "Cisco Technologies", level: 85 },
//         { name: "Network Security", level: 80 },
//         { name: "Troubleshooting", level: 93 },
//         { name: "Protocol Analysis", level: 87 }
//       ]
//     },
//     {
//       icon: Database,
//       title: "Database & Analytics",
//       skills: [
//         { name: "SQL", level: 90 },
//         { name: "MongoDB", level: 75 },
//         { name: "Tableau", level: 85 },
//         { name: "Power BI", level: 80 },
//         { name: "Apache Spark", level: 70 }
//       ]
//     },
//     {
//       icon: Code,
//       title: "Programming",
//       skills: [
//         { name: "Python", level: 95 },
//         { name: "Java", level: 80 },
//         { name: "JavaScript", level: 75 },
//         { name: "C++", level: 70 },
//         { name: "Bash/Shell", level: 85 }
//       ]
//     }
//   ];

//   return (
//     <section id="skills" className="py-20 bg-slate-800/50">
//       <div className="container mx-auto px-6">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
//             Technical <span className="text-blue-400">Skills</span>
//           </h2>
//           <p className="text-xl text-gray-400 max-w-2xl mx-auto">
//             Expertise across multiple domains in data science and network engineering
//           </p>
//         </div>
        
//         <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
//           {skillCategories.map((category, index) => (
//             <div key={index} className="bg-slate-900/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300">
//               <div className="flex items-center gap-3 mb-6">
//                 <div className="bg-blue-600 p-3 rounded-lg">
//                   <category.icon className="text-white" size={24} />
//                 </div>
//                 <h3 className="text-xl font-bold text-white">{category.title}</h3>
//               </div>
              
//               <div className="space-y-4">
//                 {category.skills.map((skill, idx) => (
//                   <div key={idx}>
//                     <div className="flex justify-between items-center mb-2">
//                       <span className="text-gray-300 font-medium">{skill.name}</span>
//                       <span className="text-blue-400 text-sm">{skill.level}%</span>
//                     </div>
//                     <div className="w-full bg-slate-700 rounded-full h-2">
//                       <div 
//                         className="bg-gradient-to-r from-blue-600 to-blue-400 h-2 rounded-full transition-all duration-1000 ease-out"
//                         style={{ width: `${skill.level}%` }}
//                       ></div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Skills;
import React, { useEffect, useState } from 'react';
import { Network, Shield, Database, Cloud, Users, Wrench } from 'lucide-react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('skills-section');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      title: 'Network & Security',
      icon: <Shield className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-700',
      skills: [
        { name: 'Network Security', level: 90 },
        { name: 'Risk Assessment and Mitigation', level: 85 },
        { name: 'Data Center Management', level: 80 },
        { name: 'Technology Implementation', level: 88 }
      ]
    },
    {
      title: 'Data Science',
      icon: <Database className="w-8 h-8" />,
      color: 'from-teal-500 to-teal-700',
      skills: [
        { name: 'Data Analysis', level: 92 },
        { name: 'Data ETL Skills', level: 85 },
        { name: 'Data Visualization', level: 88 },
        { name: 'Power BI', level: 80 }
      ]
    },
    {
      title: 'Cloud & Systems',
      icon: <Cloud className="w-8 h-8" />,
      color: 'from-green-500 to-green-700',
      skills: [
        { name: 'Virtualization and Cloud Computing', level: 85 },
        { name: 'Troubleshooting and Problem-solving', level: 95 },
        { name: 'System Administration', level: 82 }
      ]
    },
    {
      title: 'Leadership & Soft Skills',
      icon: <Users className="w-8 h-8" />,
      color: 'from-orange-500 to-orange-700',
      skills: [
        { name: 'Team Leadership and Collaboration', level: 90 },
        { name: 'Teamwork', level: 95 },
        { name: 'Flexibility and Adaptability', level: 92 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Technical Skills & Expertise
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            A comprehensive skill set spanning network security, data science, 
            cloud computing, and team leadership.
          </p>
        </div>

        <div id="skills-section" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-slate-800/50 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className={`h-2 rounded-t-xl bg-gradient-to-r ${category.color}`}></div>
              
              <div className="p-6">
                <div className="flex items-center mb-6">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white mr-4`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-white font-medium">
                          {skill.name}
                        </span>
                        <span className="text-white text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        {/* <div className="mt-16 bg-gray-50 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Core Competencies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              'Cisco Networking',
              'CompTIA Security+',
              'CISSP Domains',
              'Network Defense',
              'Cybersecurity',
              'Data Visualization',
              'Cloud Computing',
              'Risk Management',
              'Team Leadership',
              'Problem Solving',
              'ETL Processes',
              'Power BI'
            ].map((competency, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 transform hover:scale-105"
              >
                <span className="text-gray-700 font-medium text-sm">
                  {competency}
                </span>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Skills;
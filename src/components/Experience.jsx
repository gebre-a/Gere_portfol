import React from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: " Data Science Research",
      company: "Information Network Security Administration",
      period: "25/11/2023 - Curren",
      location: "Addis Ababa, Ethiopia",
      description: 'Leading data science research initiatives, developing advanced analytical models, and implementing machine learning solutions for complex data challenges.',
      achievements: [
        "Improved network performance  through predictive analytics",
        "Developed automated reporting systems ",
        "develop with a team of data scientists on critical projects"
      ],
     
      color: 'from-blue-500 to-teal-500',
    },
    {
      title: "Network  and Telecom Engineer",
      company: "Information Network Security Administration",
      period: "2022-07-21 to 2023-11-25",
      location: "Addis Ababa, Ethiopia",
      description: "Designed and maintained network infrastructure, troubleshot connectivity issues, and implemented security protocols.",
      achievements: [
        "Reduced network downtime through proactive monitoring",
        "Implemented new security measures across a network nodes",
      
      ]
    },
    // {
    //   title: "Junior Data Analyst",
    //   company: "DataTech Solutions",
    //   period: "2020 - 2021",
    //   location: "Addis Ababa, Ethiopia",
    //   description: "Analyzed telecommunications data, created visualizations, and supported data-driven decision making.",
    //   achievements: [
    //     "Processed and analyzed 10TB+ of telecommunications data",
    //     "Created 25+ interactive dashboards for stakeholders",
    //     "Identified cost-saving opportunities worth $200K annually"
    //   ]
    // }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Work <span className="text-blue-400">Experience</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A journey of growth and innovation in data science and network engineering
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-12 last:mb-0">
              {index !== experiences.length - 1 && (
                <div className="absolute left-8 top-20 w-0.5 h-full bg-gradient-to-b from-blue-400 to-transparent"></div>
              )}
              
              <div className="flex items-start gap-6">
                <div className="bg-blue-600 p-4 rounded-full">
                  <Briefcase className="text-white" size={24} />
                </div>
                
                <div className="flex-1 bg-slate-800/50 p-6 rounded-xl backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <p className="text-blue-400 font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-sm text-gray-400 mt-2 md:mt-0">
                      <div className="flex items-center gap-1 mb-1">
                        <Calendar size={14} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        {exp.location}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed">{exp.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Achievements:</h4>
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-400 text-sm">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
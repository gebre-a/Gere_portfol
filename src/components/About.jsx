import React from 'react';
import { User, Target, Award, Heart } from 'lucide-react';
// import profile from './profile.jpg';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-blue-400">Me</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Bridging the gap between data science and network engineering
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <User className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Who I Am</h3>
                <p className="text-gray-400 leading-relaxed">
                  I'm a dedicated professional with 3 years of experience in data science and network and telecom engineer. 
                  I specialize in analyzing complex datasets and optimizing network infrastructures to drive business success.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Target className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">What I Do</h3>
                <p className="text-gray-400 leading-relaxed">
                  I design and implement data-driven solutions, optimize network performance, and create predictive models 
                  that help organizations make informed decisions and improve operational efficiency.
                   Fraud Detection System (Banking)
                    Core Banking Transaction Monitoring (AML)
                </p>
                <p className="text-gray-400 leading-relaxed">
                   Fraud Detection System (Banking)
                   
                </p>
                <p className="text-gray-400 leading-relaxed">
                
                    Core Banking Transaction Monitoring (AML)
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Heart className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">What I Love</h3>
                <p className="text-gray-400 leading-relaxed">
                  I'm passionate about solving complex problems, learning new technologies, and contributing to innovative 
                  projects that make a real impact in the telecommunications and data science fields.
                </p>
              </div>
            </div>
          </div>
          
          {/* <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/20">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <User className="text-white" size={48} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Gebrekidan Alemayehu</h3>
                <p className="text-blue-400 font-semibold">Data Scientist & Network Engineer</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">3+</div>
                  <div className="text-gray-400 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">5+</div>
                  <div className="text-gray-400 text-sm">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">10+</div>
                  <div className="text-gray-400 text-sm">Certifications</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400">100%</div>
                  <div className="text-gray-400 text-sm">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div> */}
<div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-8 rounded-2xl backdrop-blur-sm border border-blue-500/20">
  <div className="space-y-6">
    <div className="text-center">
      <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-blue-500/20">
        <img 
          src="./profile.jpg" 
          alt="Gebrekidan Alemayehu" 
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-2xl font-bold text-white mb-2">Gebrekidan Alemayehu</h3>
      <p className="text-blue-400 font-semibold">Data Scientist & Network Engineer</p>
    </div>
    
    <div className="grid grid-cols-2 gap-4 pt-6">
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-400">3+</div>
        <div className="text-gray-400 text-sm">Years Experience</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-400">5+</div>
        <div className="text-gray-400 text-sm">Projects Completed</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-400">10+</div>
        <div className="text-gray-400 text-sm">Certifications</div>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-400">100%</div>
        <div className="text-gray-400 text-sm">Client Satisfaction</div>
      </div>
    </div>
  </div>
</div>

        </div>
      </div>
       <div className=" bg-slate-800/50 rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Languages</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h4 className="text-lg font-semibold text-white mb-2">Amharic</h4>
              <p className="text-white">Mother Tongue</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div className="bg-blue-600 h-2 rounded-full w-full"></div>
              </div>
            </div>
            <div className="text-center">
              <h4 className="text-lg font-semibold text-white mb-2">English</h4>
              <p className="text-white">Professional Proficiency</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div className="bg-teal-600 h-2 rounded-full w-5/6"></div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
};

export default About;
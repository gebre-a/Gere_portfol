import React from 'react';
import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20"></div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            <span className="block">Gebrekidan</span>
            <span className="block text-blue-400">Alemayehu</span>
          </h1> */}
          
          {/* <div className="text-xl md:text-2xl text-gray-300 mb-8 space-y-2">
            <p>Data Scientist & Network Engineer</p>
            <p className="text-lg text-blue-400">3+ Years of Experience</p>
          </div> */}
          
          <p className="text-lg text-white mb-12 max-w-2xl mx-auto leading-relaxed ">
           Thanks,Here, you can explore my CV, application letters, certifications, and other professional documents that highlight my skills, experiences, and accomplishments. These materials showcase my journey as a Data Scientist and Network Engineer and reflect my dedication to solving complex problems and driving innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <a
                href="/doc/cv+appli+temo+exp+alx.pdf"
                download="Gebrekidan doc.pdf"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105"
                >
                <Download size={20} />
                Download all my doc
            </a>
              <a
                href="/doc/gere-cv + application.pdf"
                download="Gebrekidan_Alemayehu_CV.pdf"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105"
                >
                <Download size={20} />
                Download application and cv
            </a>
              <a
                href="/doc/allll.rar"
                download="My all certificates"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105"
                >
                <Download size={20} />
                Download certificate in zip format
            </a>

            {/* <button className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105">
              <Mail size={20} />
              Contact Me
            </button> */}
          </div>
          
          {/* <div className="flex justify-center space-x-6">
            <a href="https://github.com/gebre-a" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:scale-110 transform">
              <Github size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:scale-110 transform">
              <Linkedin size={24} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:scale-110 transform">
              <Mail size={24} />
            </a>
          </div> */}
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-blue-400" size={32} />
      </div>
    </section>
  );
};

export default Hero;
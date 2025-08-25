import React from 'react';
import { Award, Calendar, ExternalLink, CheckCircle } from 'lucide-react';

const Certificates = () => {
  const certificates = [
    {
      title: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2023",
      credentialId: "AWS-SA-2023-001",
      description: "Demonstrates expertise in designing distributed systems on AWS",
      skills: ["Cloud Architecture", "AWS Services", "Security", "Scalability"],
      verified: true
    },
    {
      title: "alx software engineer",
      issuer: "Alx soft ware engineer",
      date: "2024",
      credentialId: "https://intranet.alxswe.com/certificates/nSGfXC8sRM",
      description: "Comprehensive certification covering back end and front end",
      skills: ["js", "Python", "html", "css"],
      verified: true
    },
    {
      title: "Cisco Certified Network Professional (CCNP)",
      issuer: "Cisco Systems",
      date: "2022",
      credentialId: "CCNP-2022-789",
      description: "Advanced networking certification for enterprise solutions",
      skills: ["Network Design", "Routing", "Switching", "Security"],
      verified: true
    },
    {
      title: "Data Analysis Fundamentals",
      issuer: "Udacity",
      date: "2024",
      credentialId: "https://www.udacity.com/certificate/e/f7678f28-4b11-11ef-9663-6f375dba7a59",
      description: "Design and build data processing systems",
      skills: ["Data Wrangling", "Statistical Inference", "Descriptive Statistics","Visualization", "Analytics","Exploratory Data Analysis (EDA)"],
      verified: true
    },
    {
      title: "Power Bi",
      issuer: "Udemy",
      date: "2025",
      credentialId: "ude.my/UC-7c5caf82-a78f-4ca3-b703-2fe38cada9f4",
      description: "Foundational knowledge of core data concepts and services",
      skills: ["transform and model using Power Query and data modeling", "DAX to perform complex calculations and data analysis", "Data Processing", "Analytics"],
      verified: true
    },
    {
      title: "Certified Ethical Hacker (CEH)",
      issuer: "EC-Council",
      date: "2023",
      credentialId: "CEH-2023-567",
      description: "Ethical hacking and penetration testing certification",
      skills: ["Penetration Testing", "Network Security", "Vulnerability Assessment"],
      verified: true
    },
       {
      title: " Cisco Certified Network Associate(CCNA)",
      issuer: "CERT-38 PDUs",
      date: " August 31, 2023",
      credentialId: "CEH-2023-567",
      CERTIFICATEID: "WABWQ2-PATH-468345",
      description: "routing, subneting configuring routers,switchs, firewalls.. certification",
      skills: ["Penetration Testing", "Network Security", "Vulnerability Assessment"],
      verified: true
    }
  ];
    
  

  return (
    <section id="certificates" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Certificates & <span className="text-blue-400">Credentials</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professional certifications demonstrating expertise and commitment to continuous learning
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div key={index} className="bg-slate-900/50 rounded-xl backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Award className="text-white" size={24} />
                  </div>
                  {cert.verified && (
                    <div className="flex items-center gap-1 text-green-400 text-xs">
                      <CheckCircle size={14} />
                      Verified
                    </div>
                  )}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
                <p className="text-blue-400 font-semibold mb-2">{cert.issuer}</p>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                  <Calendar size={14} />
                  {cert.date}
                </div>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">{cert.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-blue-400 mb-2">Skills Covered:</h4>
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, idx) => (
                      <span key={idx} className="bg-blue-600/20 text-blue-400 px-2 py-1 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
                  <span className="text-gray-500 text-xs font-mono">{cert.credentialId}</span>
                  <a 
                    href="credentialId"
                    className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors duration-300 text-xs"
                  >
                    <ExternalLink size={12} />
                    Verify
                  </a>
                </div> */}
              <div className="flex justify-between items-center pt-4 border-t border-slate-700/50">
              <span className="text-gray-500 text-xs font-mono">{cert.credentialId}</span>
              <a 
                href={cert.credentialId} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition-colors duration-300 text-xs"
              >
                <ExternalLink size={12} />
                Verify
              </a>
            </div>

              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 p-6 rounded-xl backdrop-blur-sm border border-blue-500/20 max-w-2xl mx-auto">
            <h3 className="text-xl font-bold text-white mb-2">Continuous Learning</h3>
            <p className="text-white text-sm">
              Currently pursuing additional certifications in Advanced Machine Learning, 
              Cloud Security, and 5G Network Technologies to stay at the forefront of industry developments big data science and technology like hadoop ,spark,kafka ,Power BI,Tableau.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
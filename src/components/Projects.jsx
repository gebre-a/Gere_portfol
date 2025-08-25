import React from 'react';
import { ExternalLink, Github, Database, Network, Brain, BarChart } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Network Traffic Analysis Platform",
      description: "Real-time network traffic monitoring and analysis system using machine learning for anomaly detection and performance optimization.",
      technologies: ["Python", "TensorFlow", "Apache Kafka", "Docker", "PostgreSQL"],
      icon: Network,
      features: [
        "Real-time traffic monitoring",
        "ML-based anomaly detection",
        "Performance optimization recommendations",
        "Interactive dashboards"
      ],
      links: {
        github: "#",
        demo: "#"
      }
    },
    {
      title: "Predictive Maintenance System",
      description: "IoT-based predictive maintenance solution for telecom infrastructure using machine learning to predict equipment failures.",
      technologies: ["Python", "Scikit-learn", "MQTT", "InfluxDB", "Grafana"],
      icon: Brain,
      features: [
        "Equipment health monitoring",
        "Failure prediction algorithms",
        "Maintenance scheduling",
        "Cost optimization"
      ],
      links: {
        github: "#",
        demo: "#"
      }
    },
    {
      title: "Customer Churn Analysis",
      description: "Comprehensive analysis of customer behavior patterns to predict and prevent churn in telecommunications services.",
      technologies: ["R", "Random Forest", "XGBoost", "Tableau", "SQL"],
      icon: BarChart,
      features: [
        "Customer segmentation",
        "Churn prediction models",
        "Retention strategies",
        "ROI analysis"
      ],
      links: {
        github: "#",
        demo: "#"
      }
    },
    {
      title: "Network Security Dashboard",
      description: "Centralized security monitoring dashboard for detecting and responding to network threats in real-time.",
      technologies: ["Python", "Elasticsearch", "Kibana", "Flask", "Redis"],
      icon: Database,
      features: [
        "Threat detection",
        "Security incident tracking",
        "Automated alerts",
        "Compliance reporting"
      ],
      links: {
        github: "#",
        demo: "#"
      }
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-blue-400">Projects</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Innovative solutions combining data science and network engineering
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-800/50 rounded-xl backdrop-blur-sm border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <project.icon className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white">{project.title}</h3>
                </div>
                
                <p className="text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-blue-400 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-xs font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <a 
                    href={project.links.github}
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    <Github size={16} />
                    Code
                  </a>
                  <a 
                    href={project.links.demo}
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors duration-300"
                  >
                    <ExternalLink size={16} />
                    Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
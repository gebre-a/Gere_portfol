import React from 'react';
import { GraduationCap, Calendar, MapPin, FileText } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Education & Training
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Strong academic foundation in electrical engineering with specialized focus on 
            electronics and communication systems.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className=" bg-slate-800/50 rounded-2xl shadow-xl overflow-hidden">
            <div className="h-3 bg-gradient-to-r from-blue-500 to-teal-500"></div>
            
            <div className="p-8">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-teal-500 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-white mb-2 lg:mb-0">
                      Bachelor of Science in Electrical Engineering
                    </h3>
                    <span className="px-4 py-2 bg-slate-900 text-white rounded-full text-sm font-semibold">
                      Graduated
                    </span>
                  </div>

                  <div className="text-lg text-white font-semibold mb-4">
                    Electronics and Communication Stream
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-white">
                      <Calendar size={18} className="mr-3" />
                      <span>12/03/2006 – 13/09/2019</span>
                    </div>
                    <div className="flex items-center text-white">
                      <MapPin size={18} className="mr-3" />
                      <span>Addis Ababa, Ethiopia</span>
                    </div>
                  </div>

                  <div className="bg-slate-900 rounded-xl p-6 mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3">
                      Institution
                    </h4>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-white font-medium">
                          Bahir Dar University Institute Institute of technology
                        </div>
                        <a 
                          href="http://www.bdu.edu.et" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 transition-colors duration-300"
                        >
                          www.bdu.edu.et
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className=" rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <FileText className="w-5 h-5 text-white mr-2" />
                      <h4 className="text-lg font-semibold text-white">
                        Thesis Project
                      </h4>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-4">
                      <h5 className="font-semibold text-white mb-2">
                        "Design of wirelessly controlled voice/data notice board using GSM technology"
                      </h5>
                      <p className="text-white text-sm">
                        Innovative project combining telecommunications and embedded systems 
                        for remote communication solutions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Training */}
          {/* <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Professional Development
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">13</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Years of Study</h4>
                <p className="text-gray-600 text-sm">Comprehensive engineering education</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-teal-600 font-bold">EC</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Specialization</h4>
                <p className="text-gray-600 text-sm">Electronics & Communication</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 font-bold">GSM</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">Thesis Focus</h4>
                <p className="text-gray-600 text-sm">Wireless Communication Systems</p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Education;
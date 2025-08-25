import About from './components/About'
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
function App() {
  return (
      <div className='min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900'>
       <Header/>
        <About/>
        <Education/>
        <Experience/>
        <Projects/>
        <Certificates/>
        <Skills/>
        <Hero/>
        <Contact/>
         <Footer/>
      </div>
      
  

  );}
export default App

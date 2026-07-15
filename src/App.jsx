import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import WhyHireMe from "./components/WhyHireMe";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Badges from "./components/Badges";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App(){

return(

<div className="bg-slate-950 text-white overflow-hidden">
<Navbar />
<Hero />
<About />
<Experience />
<Skills />
<WhyHireMe />
<Projects />
<Certifications />
<Badges />
<Resume />
<Contact />
<Footer />
</div>

)

}

export default App;
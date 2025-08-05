import { TopNavBar } from './CommonComponent/TopNavBar';
import { HeroSection } from './HomeComponents/HeroSection'
import { BrandBar } from './HomeComponents/BrandBar';
import { ServicesTextBar } from './HomeComponents/ServiceTextBar';
import { ServicesSection } from './HomeComponents/ServicesSection'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DashBoard } from './DashboardComponents/DashBoard';
import { FreeProposal } from './HomeComponents/FreeProposal';
import { CaseStudyFrame } from "./HomeComponents/CaseStudy";
import { AccordionFunction } from "./HomeComponents/AccordionComponent"
import { TeamSection } from './HomeComponents/TeamSection';
import { Footer } from './HomeComponents/Footer';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"
          element={
            <div className="App w-100 h-100">
              <TopNavBar />
            <HeroSection />
             <BrandBar />
               <ServicesTextBar title={"Services"} paragraph={"At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"} />
             <ServicesSection />
                <FreeProposal />
             <ServicesTextBar title={"Case Studies"} paragraph={"Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"} />
               <CaseStudyFrame />
              <ServicesTextBar title={"Our Working Process "} paragraph={"Step-by-Step Guide to Achieving \n Your Business Goals"} maxwidth={"250px"} />
              <AccordionFunction />
              <ServicesTextBar title={"Team"} paragraph={"Meet the skilled and experienced team behind our successful digital marketing strategies"} />
            <TeamSection/>
               <Footer/> 

            </div>
          }
        />

        <Route
          path='/dashboard'
          element={
            <DashBoard />
          }


        />




      </Routes>


    </Router>

  );
}

export default App;

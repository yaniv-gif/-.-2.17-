import React from 'react';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import ProblemSolution from './components/ProblemSolution';
import Services from './components/Services';
import Process from './components/Process';
import Guarantee from './components/Guarantee';
import LeadForm from './components/LeadForm';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <ProblemSolution />
        <Services />
        <Process />
        <Guarantee />
        <LeadForm />
        <FAQ />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
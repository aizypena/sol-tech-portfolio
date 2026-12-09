import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Portfolio } from './components/sections/Portfolio';
import { About } from './components/sections/About';
import { TechStack } from './components/sections/TechStack';
import { Testimonials } from './components/sections/Testimonials';
import { Contact } from './components/sections/Contact';

export default function App() {
  return <div className="min-h-screen overflow-hidden bg-surface-950"><div className="noise" aria-hidden="true" /><Navbar /><main><Hero /><Services /><Portfolio /><About /><TechStack /><Testimonials /><Contact /></main><Footer /></div>;
}

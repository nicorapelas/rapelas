import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Practice from './components/Practice/Practice';
import Journey from './components/Journey/Journey';
import Expertise from './components/Expertise/Expertise';
import Tagline from './components/Tagline/Tagline';
import Testimonials from './components/Testimonials/Testimonials';
import Members from './components/Members/Members';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Practice />
        <Journey />
        <Expertise />
        <Tagline />
        <Testimonials />
        <Members />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

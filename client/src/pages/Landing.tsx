import Navbar from "../components/shared/Navbar";
import Hero from "../components/landing/Hero";
import TechMarquee from "../components/landing/TechMarquee";
import About from "../components/landing/About";
import Steps from "../components/landing/Steps";
import Tracks from "../components/landing/Tracks";
import Community from "../components/landing/Community";
import Closing from "../components/landing/Closing";

function Landing() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Steps />
        <Tracks />
        <Community />
      </main>

      <Closing />
    </>
  );
}

export default Landing;
import Navbar from "../components/shared/Navbar";
import Hero from "../components/landing/Hero";
import TechMarquee from "../components/landing/TechMarquee";

function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
      </main>
    </>
  );
}

export default Landing;
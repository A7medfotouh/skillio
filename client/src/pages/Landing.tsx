

import Navbar from "../components/shared/Navbar";
import Hero from "../components/landing/Hero";
import TechMarquee from "../components/landing/TechMarquee";
import TracksExplorer from "../components/landing/TracksExplorer";
import ChooseYourTrack from "./Chooseyourtrack";
import Howweworks from "./Howweworks";

function Landing() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <TechMarquee />

        <section id="tracks">
          <TracksExplorer />
        </section>

        <section id="how-we-work">
          <Howweworks/>
        </section>

        <section id="passion-test">
          <ChooseYourTrack />
        </section>
      </main>
    </>
  );
}

export default Landing;

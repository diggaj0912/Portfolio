import { About } from './About';
import { Achievements } from './Achievements';
import { Beyond } from './Beyond';
import { Community } from './Community';
import { Contact } from './Contact';
import { Education } from './Education';
import { Events } from './Events';
import { Experience } from './Experience';
import { Footer } from './Footer';
import { Projects } from './Projects';
import { Skills } from './Skills';

export default function BelowFold() {
  return (
    <>
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Achievements />
      <Community />
      <Events />
      <Education />
      <Beyond />
      <Contact />
      <Footer />
    </>
  );
}

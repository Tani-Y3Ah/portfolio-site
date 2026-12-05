import { About } from "@/components/About";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Footer } from "@/components/Footer";
import { GitHubActivity } from "@/components/GitHubActivity";
import { Hero, Marquee } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Notes } from "@/components/Notes";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <div className="container section-gap">
          <div className="grid-2">
            <div className="stack">
              <About />
              <Education />
            </div>
            <div className="stack">
              <Certificates />
              <Notes />
            </div>
          </div>
        </div>
        <div className="container">
          <Projects />
          <Skills />
          <GitHubActivity />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
}

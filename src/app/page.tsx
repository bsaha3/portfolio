import dynamic from "next/dynamic";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ExecutiveSummary } from "@/components/sections/ExecutiveSummary";

const Experience = dynamic(() =>
  import("@/components/sections/Experience").then((m) => m.Experience)
);
const Projects = dynamic(() =>
  import("@/components/sections/Projects").then((m) => m.Projects)
);
const Skills = dynamic(() =>
  import("@/components/sections/Skills").then((m) => m.Skills)
);
const Leadership = dynamic(() =>
  import("@/components/sections/Leadership").then((m) => m.Leadership)
);
const Education = dynamic(() =>
  import("@/components/sections/Education").then((m) => m.Education)
);
const Resume = dynamic(() =>
  import("@/components/sections/Resume").then((m) => m.Resume)
);
const Contact = dynamic(() =>
  import("@/components/sections/Contact").then((m) => m.Contact)
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ExecutiveSummary />
        <Experience />
        <Projects />
        <Skills />
        <Leadership />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

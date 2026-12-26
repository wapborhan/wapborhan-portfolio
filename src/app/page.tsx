import About from "@/components/sections/about";
import WhatIDo from "@/components/sections/WhatIDo";
import Project from "@/components/sections/project";
import Skills from "@/components/sections/Skills";
import WhyChooseMe from "@/components/sections/WhyChooseMe";
import Footer from "@/components/sections/footer";
import NavBar from "@/components/sections/NavBar";
import Info from "@/components/sections/Info";
import SymbioteNav from "@/components/sections/MobileNav";

export default function Home() {
  return (
    <>
      <NavBar />
      <SymbioteNav />
      <Info />
      <About />
      <WhatIDo />
      <Skills />
      <WhyChooseMe />
      <Project />
      <Footer />
    </>
  );
}

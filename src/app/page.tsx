import About from "@/components/sections/about";
import Project from "@/components/sections/project";
import Skills from "@/components/sections/Skills";
import Footer from "@/components/sections/footer";
import NavBar from "@/components/sections/NavBar";
import Info from "@/components/sections/Info";

export default function Home() {
  return (
    <>
      <NavBar />
      <Info />
      <About />
      <Skills />
      <Project />
      <Footer />
    </>
  );
}

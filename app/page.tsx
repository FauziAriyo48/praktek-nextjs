import BackgroundBlobs from "@/components/BackgroundBlobs";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";import Footer from "@/components/Footer";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <main className="relative">
      <BackgroundBlobs />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Showcase />
      <Experience />
      <Certificates />
      <Projects />
      <Footer />
    </main>
  );
  }
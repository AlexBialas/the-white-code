import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import Contact from "@/components/sections/contact";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import Services from "@/components/sections/services";
import Solutions from "@/components/sections/solutions";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <Services />
      <Solutions />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
}

import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import About from "./components/About";
import ChildrenCollection from "./components/ChildrenCollection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import MenCollection from "./components/MenCollection";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Sustainability from "./components/Sustainability";
import Testimonials from "./components/Testimonials";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />
      <main>
        <Hero />
        <About />
        <Products />
        <MenCollection />
        <ChildrenCollection />
        <Sustainability />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

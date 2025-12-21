import React from "react";
import Navbar from "./sections/Navbarpg";
import Hero from "./sections/Heropg";
import About from "./sections/about";
import Contact from "./sections/contact";
import Projects from "./sections/projects";

export default function App() {
  return (
   <main className="max-w-7xl mx-auto">

    <Navbar/>
     <Hero/>
    <About/>
    <Projects/>
    <Contact/>
   </main>
  );
}

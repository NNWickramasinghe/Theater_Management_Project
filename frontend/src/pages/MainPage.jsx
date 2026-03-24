import React from "react";
import Home from "./Home";
import Gallery from "./Gallery";
import Poster from "./Poster";
import MovieList from "./MovieList";
import Footer from "./Footer";
import About from "./About";
import Services from "./Sevices"; 

function MainPage() {
  return (
    <div>
      <section id="home" className="scroll-mt-16">
        <Home />
      </section>

      <section id="about" className="scroll-mt-16">
        <About />
      </section>

      <section id="services" className="scroll-mt-16">
        <Services /> {/* This will now work */}
      </section>

      <section id="gallery" className="scroll-mt-16">
        <Gallery />
      </section>

      <section id="poster" className="scroll-mt-16">
        <Poster />
      </section>

      <section id="movie" className="scroll-mt-16">
        <MovieList />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  );
}

export default MainPage;

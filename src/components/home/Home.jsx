import { useEffect } from "react";
import Hero from "./Hero";
import Navbar from "../global/Navbar";
import Section1 from "./Section1";
import Section2 from "./Section2";
import Section3 from "./Section3";
import Section4 from "./Section4";
import Section5 from "./Section5";
import Section6 from "./Section6";
import Footer from "../global/Footer";

const Home = () => {
  useEffect(() => {
    const loading = document.getElementById("loadingVideo");
    const hero = document.getElementById("main-video");
    const mainContent = document.getElementById("mainContent");
    const navbar = document.getElementById("navbar");
    const timers = [];
    let started = false;

    // Navbar stays fixed over the hero video, then scrolls away with it.
    const onScroll = () => {
      const stop = hero.offsetHeight - navbar.offsetHeight;
      const past = window.scrollY >= stop;
      navbar.style.position = past ? "absolute" : "fixed";
      navbar.style.top = past ? `${stop}px` : "0";
    };

    // Intro: the loader irises shut into the centre, where the kelana wordmark then draws itself.
    const start = () => {
      if (started) return;
      started = true;
      hero.classList.remove("hidden");
      loading.classList.add("iris-out");
      timers.push(
        setTimeout(() => (loading.style.display = "none"), 1100),
        setTimeout(() => mainContent.classList.remove("hidden"), 4000),
        setTimeout(() => {
          navbar.style.opacity = "1";
          window.addEventListener("scroll", onScroll);
        }, 4500)
      );
    };

    loading.addEventListener("ended", start);
    loading.addEventListener("error", start);
    // Autoplay blocked (e.g. iOS Low Power Mode): skip the loader instead of hanging on it.
    loading.play().catch(start);

    return () => {
      started = true;
      timers.forEach(clearTimeout);
      loading.removeEventListener("ended", start);
      loading.removeEventListener("error", start);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div>
      <Navbar />
      <Hero />
      <div id="mainContent" className="hidden">
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Section5 />
        <Section6 />
        <Footer />
      </div>
    </div>
  );
};

export default Home;

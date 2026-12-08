import { onMount } from "solid-js";

import EnvelopeIntro from "@/sections/EnvelopeIntro";
import Faq from "@/sections/Faq";
import Footer from "@/sections/Footer";
import Header from "@/sections/Header";
import Hero from "@/sections/Hero";
import InfoUtili from "@/sections/InfoUtili";
import Program from "@/sections/Program";
import Rsvp from "@/sections/Rsvp";

function App() {
  onMount(() => {
    (window as unknown as Record<string, unknown>)["__appReady"] = true;
  });
  return (
    <>
      <EnvelopeIntro />
      <Header />
      <main>
        <Hero />
        <Program />
        <Rsvp />
        <InfoUtili />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

export default App;

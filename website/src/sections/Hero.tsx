import hero800Avif from "@/assets/hero-800.avif?url";
import hero1537Avif from "@/assets/hero-1537.avif?url";
import hero800Webp from "@/assets/hero-800.webp?url";
import hero1537Webp from "@/assets/hero-1537.webp?url";
import heroFallbackUrl from "@/assets/hero.jpg?url";

function Hero() {
  return (
    <section
      id="hero"
      class="relative -mt-20 flex min-h-svh items-center justify-center overflow-hidden scroll-mt-24"
    >
      <picture>
        <source
          type="image/avif"
          srcset={`${hero800Avif} 800w, ${hero1537Avif} 1537w`}
          sizes="100vw"
        />
        <source
          type="image/webp"
          srcset={`${hero800Webp} 800w, ${hero1537Webp} 1537w`}
          sizes="100vw"
        />
        <img
          src={heroFallbackUrl}
          alt="Illustrazione romantica degli sposi che si dirigono verso la villa del matrimonio"
          class="absolute inset-0 h-full w-full object-cover"
          width={1537}
          height={1023}
          decoding="async"
          fetchpriority="high"
        />
      </picture>
      <div class="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/45" />
      <div class="relative z-10 mx-auto max-w-3xl px-6 text-center text-primary-foreground drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] [text-shadow:0_2px_8px_rgba(0,0,0,0.6)]">
        <p class="mb-4 font-sans text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
          Siete invitati al nostro matrimonio
        </p>
        <h1 class="font-serif text-4xl font-medium leading-[1.1] [font-variant:small-caps] sm:text-5xl md:text-7xl">
          Il matrimonio di <span class="block">Licia ed Emanuele</span>
        </h1>
        <p class="mx-auto mt-6 whitespace-nowrap font-sans text-[clamp(0.75rem,3.4vw,1.25rem)] font-light">
          Sabato 10 aprile 2027
          <span class="mx-1.5 text-accent sm:mx-3">·</span>
          Villa Grant, Roma
        </p>
        <div class="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#rsvp"
            class="inline-flex items-center justify-center rounded-full bg-primary-foreground px-8 py-3.5 font-sans text-sm font-semibold uppercase tracking-wider text-primary shadow-lg shadow-black/15 drop-shadow-none [text-shadow:none] transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Conferma presenza
          </a>
          <a
            href="#programma"
            class="inline-flex items-center justify-center rounded-full border border-primary-foreground/75 bg-black/20 px-8 py-3.5 font-sans text-sm font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur-sm drop-shadow-none [text-shadow:none] transition-all hover:-translate-y-0.5 hover:bg-primary-foreground/15"
          >
            Scopri il programma
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;

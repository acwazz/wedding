import { For, createSignal } from "solid-js";
import ChevronDown from "lucide-solid/icons/chevron-down";

const faqs = [
  {
    question: "A che ora devo arrivare?",
    answer:
      "La cerimonia inizierà alle 12:00 in punto. Vi consigliamo di arrivare verso le 11:30 per parcheggiare con calma, bere qualcosa di fresco e prendere posto.",
  },
  {
    question: "Dove posso parcheggiare?",
    answer:
      "Villa Grant dispone di un parcheggio interno gratuito per tutti gli ospiti.",
  },
  {
    question: "L'evento si svolgerà all'aperto?",
    answer:
      "Sì, buona parte della giornata si terrà negli spazi esterni e nei giardini della villa. Tenetelo a mente nella scelta delle scarpe (soprattutto per i tacchi molto sottili su prato e ghiaia) e portate un coprispalle per la sera.",
  },
  {
    question: "I bambini sono i benvenuti?",
    answer:
      "Assolutamente sì! Segnalateci la loro presenza nel modulo RSVP così potremo preparare un menu dedicato e i seggioloni necessari.",
  },
  {
    question: "Posso portare un accompagnatore (+1)?",
    answer:
      "Per ragioni di spazio, l'invito è rivolto esclusivamente alle persone indicate. Se avete dubbi, scriveteci pure in privato!",
  },
  {
    question: "A chi posso rivolgermi per dubbi o imprevisti?",
    answer:
      "Per qualsiasi domanda prima del matrimonio potete scrivere a noi. Il giorno stesso, invece, vi chiediamo di lasciare i nostri telefoni tranquilli e contattare i nostri testimoni o mamme degli sposi.",
  },
];

function Faq() {
  const [openIndex, setOpenIndex] = createSignal<number | null>(0);

  return (
    <section
      id="faq"
      class="scroll-mt-24 border-t border-border/40 bg-background py-24 md:py-32"
    >
      <div class="mx-auto max-w-3xl px-6">
        <div class="mb-16 text-center">
          <p class="font-sans text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Domande frequenti
          </p>
          <h2 class="mt-3 font-serif text-4xl font-medium md:text-5xl">FAQ</h2>
          <div class="mx-auto mt-5 h-px w-12 bg-accent/50" />
        </div>

        <div class="space-y-4">
          <For each={faqs}>
            {(item, index) => {
              const isOpen = () => openIndex() === index();
              return (
                <div class="rounded-2xl border border-border/80 bg-card shadow-sm transition-shadow duration-300 hover:shadow-md">
                  <button
                    type="button"
                    aria-expanded={isOpen()}
                    onclick={() => setOpenIndex(isOpen() ? null : index())}
                    class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span class="font-serif text-xl font-medium text-foreground">
                      {item.question}
                    </span>
                    <ChevronDown
                      class={`h-5 w-5 shrink-0 text-primary transition-transform duration-200 ${
                        isOpen() ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen() && (
                    <div class="border-t border-border/40 px-6 pb-5 pt-4">
                      <p class="font-sans font-light leading-relaxed text-muted-foreground">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </section>
  );
}

export default Faq;

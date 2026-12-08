import { Show, createSignal, onCleanup } from "solid-js";
import Copy from "lucide-solid/icons/copy";
import Check from "lucide-solid/icons/check";
import Shirt from "lucide-solid/icons/shirt";
import Palette from "lucide-solid/icons/palette";
import Footprints from "lucide-solid/icons/footprints";
import Wind from "lucide-solid/icons/wind";
import Gem from "lucide-solid/icons/gem";
import Landmark from "lucide-solid/icons/landmark";
import MapPin from "lucide-solid/icons/map-pin";

import InfoIcon from "@/components/InfoIcon";

const IBAN = "IT27X0306903222100000017877";

const VILLA_GRANT_LAT = 41.687463;
const VILLA_GRANT_LON = 12.448046;

function InfoUtili() {
  const [ibanCopied, setIbanCopied] = createSignal(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  onCleanup(() => clearTimeout(copyTimer));

  return (
    <section
      id="info-utili"
      class="scroll-mt-24 border-t border-border/40 bg-secondary/20 py-24 md:py-32"
    >
      <div class="mx-auto max-w-4xl px-6">
        <div class="mb-16 text-center">
          <p class="font-sans text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Da sapere
          </p>
          <h2 class="mt-3 font-serif text-4xl font-medium md:text-5xl">
            Info utili
          </h2>
          <div class="mx-auto mt-5 h-px w-12 bg-accent/50" />
        </div>

        <div class="mb-12 rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8">
          <div class="mb-8 text-center">
            <h3 class="font-serif text-2xl font-medium text-foreground md:text-3xl">
              Dress Code: Eleganza rilassata
            </h3>
            <p class="mx-auto mt-3 max-w-xl font-sans font-light leading-relaxed text-muted-foreground">
              Vogliamo che vi sentiate bellissimi, ma anche comodi per mangiare,
              bere e ballare fino a tardi!
            </p>
          </div>
          <div class="grid gap-6 md:grid-cols-2">
            <div class="rounded-xl border border-border/60 bg-background/60 p-5">
              <div class="flex items-center gap-4">
                <InfoIcon icon={Shirt} />
                <h4 class="font-serif text-xl font-medium text-foreground">
                  Lo stile
                </h4>
              </div>
              <p class="mt-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
                Elegante / Cocktail. Abito per lui (cravatta benvenuta, ma non
                obbligatoria!), abito lungo, midi o tailleur per lei.
              </p>
            </div>
            <div class="rounded-xl border border-border/60 bg-background/60 p-5">
              <div class="flex items-center gap-4">
                <InfoIcon icon={Palette} />
                <h4 class="font-serif text-xl font-medium text-foreground">
                  Colori off-limits
                </h4>
              </div>
              <p class="mt-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
                Lasciamo il bianco (e tutte le sue sfumature: avorio, panna,
                champagne, giallino, lillino, rosino) esclusivamente alla sposa.
              </p>
            </div>
            <div class="rounded-xl border border-border/60 bg-background/60 p-5">
              <div class="flex items-center gap-4">
                <InfoIcon icon={Footprints} />
                <h4 class="font-serif text-xl font-medium text-foreground">
                  Questione scarpe
                </h4>
              </div>
              <p class="mt-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
                Parte della festa si svolgerà nel giardino e sul prato della
                villa. Tacchi larghi, zeppe o salvatacchi sono altamente
                consigliati rispetto ai tacchi a spillo!
              </p>
            </div>
            <div class="rounded-xl border border-border/60 bg-background/60 p-5">
              <div class="flex items-center gap-4">
                <InfoIcon icon={Wind} />
                <h4 class="font-serif text-xl font-medium text-foreground">
                  Cambio d&apos;aria
                </h4>
              </div>
              <p class="mt-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
                Iniziamo a mezzogiorno sotto il sole, ma finiremo di sera:
                ricordate di portare un coprispalle, una giacca leggera o una
                stola per quando calerà la temperatura.
              </p>
            </div>
            <div class="rounded-xl border border-border/60 bg-background/60 p-5 md:col-span-2">
              <div class="flex items-center gap-4">
                <InfoIcon icon={Gem} />
                <h4 class="font-serif text-xl font-medium text-foreground">
                  La regola d&apos;oro
                </h4>
              </div>
              <p class="mt-3 font-sans text-base font-light leading-relaxed text-muted-foreground">
                Niente proposte di matrimonio a sorpresa durante la nostra
                festa!
              </p>
            </div>
          </div>
        </div>

        <div class="rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
          <div class="flex items-center gap-4">
            <InfoIcon icon={Landmark} />
            <h3 class="font-serif text-2xl font-medium text-foreground">
              Lista Nozze / IBAN
            </h3>
          </div>
          <p class="mt-3 font-sans font-light leading-relaxed text-muted-foreground">
            La vostra presenza a festeggiare con noi è già il regalo più grande.
            Se però volete contribuire ai nostri progetti futuri (e al nostro
            viaggio di nozze), potete farlo qui:
          </p>
          <div class="mt-4 space-y-2 rounded-xl border border-border/60 bg-secondary/15 px-4 py-4 font-sans text-base">
            <p class="text-foreground/90">
              <span class="font-medium text-foreground">Intestatari:</span>{" "}
              Emanuele Addis e Licia Perillo
            </p>
            <div class="flex items-center justify-between gap-4">
              <p class="text-foreground/90">
                <span class="font-medium text-foreground">IBAN:</span>{" "}
                <code class="break-all font-mono text-base text-foreground/80">
                  {IBAN}
                </code>
              </p>
              <button
                type="button"
                aria-label="Copia IBAN"
                onclick={async () => {
                  try {
                    await navigator.clipboard.writeText(IBAN);
                    setIbanCopied(true);
                    clearTimeout(copyTimer);
                    copyTimer = setTimeout(() => setIbanCopied(false), 2000);
                  } catch {
                    setIbanCopied(false);
                  }
                }}
                class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
              >
                <Show when={ibanCopied()} fallback={<Copy size={16} />}>
                  <Check size={16} />
                </Show>
              </button>
            </div>
            <p class="text-foreground/90">
              <span class="font-medium text-foreground">Causale:</span> Regalo
              matrimonio Licia ed Emanuele
            </p>
          </div>
        </div>

        <div class="mt-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-8">
          <div class="flex items-center gap-4">
            <InfoIcon icon={MapPin} />
            <h3 class="font-serif text-2xl font-medium text-foreground">
              Come raggiungere Villa Grant
            </h3>
          </div>
          <p class="mt-3 font-sans font-light leading-relaxed text-muted-foreground">
            Villa Grant — Via di Pratica 281, Roma. Dal GRA prendi l&apos;uscita
            26 (SS148 Pontina) direzione Pomezia/Latina, poi l&apos;uscita
            Pratica di Mare.
          </p>
          <div class="mt-6 overflow-hidden rounded-xl border border-border">
            <iframe
              title="Mappa di Villa Grant su Google Maps"
              src={`https://maps.google.com/maps?q=${VILLA_GRANT_LAT},${VILLA_GRANT_LON}&z=16&output=embed`}
              class="h-72 w-full"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${VILLA_GRANT_LAT},${VILLA_GRANT_LON}`}
            target="_blank"
            rel="noopener noreferrer"
            class="mt-4 inline-flex min-h-11 items-center gap-2 font-sans text-base font-medium text-primary underline underline-offset-4"
          >
            Apri la mappa con le coordinate (Google Maps)
          </a>
        </div>
      </div>
    </section>
  );
}

export default InfoUtili;

import { createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import Heart from "lucide-solid/icons/heart";
import Clock from "lucide-solid/icons/clock";

const RSVP_ENDPOINT =
  import.meta.env["VITE_RSVP_ENDPOINT"] || "http://localhost:8787/rsvp";

export const RSVP_ENABLED = import.meta.env["VITE_RSVP_ENABLED"] !== "false";

type Attending = "yes" | "no" | "";

function Rsvp() {
  const [form, setForm] = createStore({
    fullName: "",
    attending: "" as Attending,
    adults: 1,
    children: 0,
    childrenNotes: "",
    dietaryNotes: "",
    song: "",
  });
  const [status, setStatus] = createSignal<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = createSignal("");

  const isAttending = () => form.attending === "yes";

  function autoGrow(el: HTMLTextAreaElement) {
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }

  function fail(msg: string) {
    setStatus("error");
    setErrorMsg(msg);
    document.getElementById("rsvp-error")?.focus();
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!form.fullName.trim()) {
      fail("Per favore, inserisci nome e cognome.");
      return;
    }
    if (!form.attending) {
      fail("Per favore, conferma se parteciperai o meno.");
      return;
    }
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch(RSVP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          attending: form.attending,
          adults: isAttending() ? form.adults : 0,
          children: isAttending() ? form.children : 0,
          childrenNotes: form.childrenNotes,
          dietaryNotes: form.dietaryNotes,
          song: form.song,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
    } catch {
      fail(
        "Impossibile inviare la conferma. Riprova più tardi o contatta direttamente gli sposi.",
      );
    }
  }

  function handleReset() {
    setForm({
      fullName: "",
      attending: "",
      adults: 1,
      children: 0,
      childrenNotes: "",
      dietaryNotes: "",
      song: "",
    });
    setStatus("idle");
    setErrorMsg("");
  }

  return (
    <section
      id="rsvp"
      class="scroll-mt-24 border-t border-border/40 bg-secondary/45 py-24 md:py-32"
    >
      <div class="mx-auto max-w-2xl px-6">
        <div class="mb-12 text-center">
          <p class="font-sans text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Conferma presenza
          </p>
          <h2 class="mt-3 font-serif text-4xl font-medium md:text-5xl">RSVP</h2>
          <div class="mx-auto mt-5 h-px w-12 bg-accent/50" />
          <p class="mx-auto mt-4 max-w-lg font-sans font-light leading-relaxed text-muted-foreground">
            {RSVP_ENABLED
              ? "Vi chiediamo di darci conferma entro il 15 Febbraio 2027 per organizzare tutto al meglio."
              : "Le conferme apriranno a breve: torna a trovarci presto per rispondere al nostro invito."}
          </p>
        </div>

        {!RSVP_ENABLED ? (
          <div
            role="status"
            class="rounded-2xl border border-border/80 bg-card p-8 text-center shadow-sm sm:p-10"
          >
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border/80 text-primary">
              <Clock class="h-7 w-7 text-primary" />
            </div>
            <h3 class="mt-6 font-serif text-2xl font-medium text-foreground">
              Le conferme non sono ancora aperte
            </h3>
            <p class="mt-3 font-sans font-light text-muted-foreground">
              Riceverai presto un avviso: da questa pagina potrai rispondere al
              nostro invito.
            </p>
          </div>
        ) : status() === "success" ? (
          <div class="rounded-2xl border border-border/80 bg-card p-8 text-center shadow-sm sm:p-10">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border/80 text-primary">
              <Heart class="h-7 w-7 text-primary" />
            </div>
            <h3 class="mt-6 font-serif text-2xl font-medium text-foreground">
              Grazie per la tua risposta!
            </h3>
            <p class="mt-3 font-sans font-light text-muted-foreground">
              Abbiamo ricevuto la tua conferma. Non vediamo l&apos;ora di
              festeggiare insieme.
            </p>
            <button
              type="button"
              onclick={handleReset}
              class="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-8 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Compila un altro invito
            </button>
          </div>
        ) : (
          <form
            onsubmit={handleSubmit}
            class="rounded-2xl border border-border/80 bg-card p-6 shadow-sm sm:p-8 md:p-12"
            noValidate
          >
            {status() === "error" && (
              <div
                id="rsvp-error"
                tabindex="-1"
                class="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 p-4 font-sans text-sm text-destructive"
                role="alert"
              >
                {errorMsg()}
              </div>
            )}

            <fieldset disabled={!RSVP_ENABLED}>
              <div class="space-y-2">
                <label
                  for="fullName"
                  class="block font-sans text-base font-medium text-foreground"
                >
                  Nome e Cognome
                </label>
                <input
                  id="fullName"
                  type="text"
                  autocomplete="name"
                  maxLength={100}
                  aria-invalid={status() === "error" && !form.fullName.trim()}
                  value={form.fullName}
                  onInput={(e) => setForm("fullName", e.currentTarget.value)}
                  class="w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Es. Mario Rossi"
                  required
                />
              </div>

              <fieldset class="mt-8 space-y-3">
                <legend class="block font-sans text-base font-medium text-foreground">
                  Parteciperai?
                </legend>
                <div class="flex flex-wrap gap-4">
                  <label class="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-5 py-3 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input
                      type="radio"
                      name="attending"
                      value="yes"
                      aria-invalid={status() === "error" && !form.attending}
                      checked={form.attending === "yes"}
                      onChange={(e) =>
                        setForm("attending", e.currentTarget.value as Attending)
                      }
                      class="h-5 w-5 accent-primary"
                    />
                    <span class="font-sans text-base text-foreground">
                      Sì, non vedo l&apos;ora!
                    </span>
                  </label>
                  <label class="inline-flex cursor-pointer items-center gap-3 rounded-xl border border-input bg-background px-5 py-3 transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                    <input
                      type="radio"
                      name="attending"
                      value="no"
                      aria-invalid={status() === "error" && !form.attending}
                      checked={form.attending === "no"}
                      onChange={(e) =>
                        setForm("attending", e.currentTarget.value as Attending)
                      }
                      class="h-5 w-5 accent-primary"
                    />
                    <span class="font-sans text-base text-foreground">
                      Purtroppo non potrò esserci
                    </span>
                  </label>
                </div>
              </fieldset>

              <div class="mt-8 grid gap-6 md:grid-cols-2">
                <div class="space-y-2">
                  <label
                    for="adults"
                    class="block font-sans text-base font-medium text-foreground"
                  >
                    Numero di adulti, incluso te
                  </label>
                  <select
                    id="adults"
                    value={form.adults}
                    disabled={!isAttending()}
                    onChange={(e) =>
                      setForm("adults", Number(e.currentTarget.value))
                    }
                    class="w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                    <option value={6}>6</option>
                    <option value={7}>7</option>
                    <option value={8}>8</option>
                    <option value={9}>9</option>
                    <option value={10}>10</option>
                  </select>
                </div>

                <div class="space-y-2">
                  <label
                    for="children"
                    class="block font-sans text-base font-medium text-foreground"
                  >
                    Numero di bambini
                  </label>
                  <select
                    id="children"
                    value={form.children}
                    disabled={!isAttending()}
                    onChange={(e) =>
                      setForm("children", Number(e.currentTarget.value))
                    }
                    class="w-full rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value={0}>0</option>
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                  </select>
                </div>
              </div>

              <div class="mt-8 space-y-2">
                <label
                  for="childrenNotes"
                  class="block font-sans text-base font-medium text-foreground"
                >
                  Età dei bambini ed esigenze
                </label>
                <textarea
                  id="childrenNotes"
                  rows={1}
                  maxLength={300}
                  ref={(el) => queueMicrotask(() => autoGrow(el))}
                  value={form.childrenNotes}
                  onInput={(e) => {
                    setForm("childrenNotes", e.currentTarget.value);
                    autoGrow(e.currentTarget);
                  }}
                  class="w-full resize-none overflow-hidden rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Es. 1 neonato con passeggino, 1 bimbo di 5 anni con seggiolone"
                />
              </div>

              <div class="mt-8 space-y-2">
                <label
                  for="dietaryNotes"
                  class="block font-sans text-base font-medium text-foreground"
                >
                  Allergie, intolleranze o preferenze alimentari
                </label>
                <textarea
                  id="dietaryNotes"
                  rows={1}
                  maxLength={500}
                  ref={(el) => queueMicrotask(() => autoGrow(el))}
                  value={form.dietaryNotes}
                  onInput={(e) => {
                    setForm("dietaryNotes", e.currentTarget.value);
                    autoGrow(e.currentTarget);
                  }}
                  class="w-full resize-none overflow-hidden rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Facoltativo, es: intolleranza al lattosio, vegetariano..."
                />
              </div>

              <div class="mt-8 space-y-2">
                <label
                  for="song"
                  class="block font-sans text-base font-medium text-foreground"
                >
                  Una canzone che ti farà scatenare in pista
                </label>
                <textarea
                  id="song"
                  rows={1}
                  maxLength={150}
                  ref={(el) => queueMicrotask(() => autoGrow(el))}
                  value={form.song}
                  onInput={(e) => {
                    setForm("song", e.currentTarget.value);
                    autoGrow(e.currentTarget);
                  }}
                  class="w-full resize-none overflow-hidden rounded-xl border border-input bg-background px-4 py-3 font-sans text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Facoltativo, titolo e artista"
                />
              </div>

              <button
                type="submit"
                disabled={status() === "submitting"}
                class="mt-10 w-full rounded-full bg-primary px-8 py-4 font-sans text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status() === "submitting"
                  ? "Invio in corso…"
                  : "Invia conferma"}
              </button>
            </fieldset>
          </form>
        )}
      </div>
    </section>
  );
}

export default Rsvp;

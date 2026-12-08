import { createSignal, onCleanup, Show } from "solid-js";

import sealUrl from "@/assets/wax-seal.png";

const SEEN_KEY = "introSeen";

function EnvelopeIntro() {
  const [mounted, setMounted] = createSignal(
    sessionStorage.getItem(SEEN_KEY) !== "1",
  );
  const [open, setOpen] = createSignal(false);
  let timer: number | undefined;

  if (mounted()) document.body.style.overflow = "hidden";
  onCleanup(() => {
    clearTimeout(timer);
    document.body.style.overflow = "";
  });

  function start() {
    if (open()) return;
    setOpen(true);
    document.body.style.overflow = "";
    timer = window.setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setMounted(false);
    }, 2100);
  }

  return (
    <Show when={mounted()}>
      <div class="intro-overlay" classList={{ opening: open() }}>
        <div class="flap flap-top" />
        <div class="flap flap-right" />
        <div class="flap flap-bottom" />
        <div class="flap flap-left" />
        <button
          type="button"
          class="wax-seal"
          aria-label="Apri invito di matrimonio di Licia ed Emanuele"
          onClick={start}
        >
          <img src={sealUrl} alt="" width={560} height={558} />
        </button>
        <p class="intro-hint">Tocca il sigillo per aprire l&apos;invito</p>
      </div>
    </Show>
  );
}

export default EnvelopeIntro;

import monogramUrl from "@/assets/monogram-transparent.png";

function Footer() {
  return (
    <footer class="border-t border-border/60 bg-background py-12">
      <div class="mx-auto max-w-5xl px-6 text-center">
        <p class="font-serif text-2xl font-medium text-foreground">
          Licia{" "}
          <img
            src={monogramUrl}
            alt="&"
            width={192}
            height={162}
            loading="lazy"
            decoding="async"
            class="mx-1 inline-block h-[calc(1.43em+5.2px)] w-auto align-middle"
          />{" "}
          Emanuele
        </p>
        <p class="mt-2 font-sans text-base text-muted-foreground">
          Con amore, non vediamo l&apos;ora di celebrare insieme a voi.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

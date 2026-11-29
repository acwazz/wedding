import { Dynamic } from "solid-js/web";
import type { LucideIcon } from "lucide-solid";

function InfoIcon(props: { icon: LucideIcon }) {
  return (
    <div class="card-icon flex h-9 w-9 shrink-0 items-center justify-center text-primary">
      <Dynamic component={props.icon} class="h-5 w-5" stroke-width={1.75} />
    </div>
  );
}

export default InfoIcon;

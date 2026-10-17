import type { LucideIcon } from "lucide-react";
import { Frangipani } from "@/components/Botanical";

type Props = { steps: { title: string; text: string; icon?: LucideIcon }[] };

/** Process: three cards joined by a dotted path with a flower at each stop. */
export default function Steps({ steps }: Props) {
  return (
    <ol className="relative grid gap-(--space-gap) md:grid-cols-3">
      <span aria-hidden className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dotted border-gold/40 md:block" />
      {steps.map(({ title, text, icon: Icon }) => (
        <li key={title} className="card reveal relative flex flex-col items-center px-6 pt-8 pb-9 text-center">
          <span className="relative grid size-16 place-items-center rounded-full bg-teal/10 ring-8 ring-paper">
            {Icon ? (
              <Icon className="size-7 text-teal" strokeWidth={1.4} aria-hidden />
            ) : (
              <Frangipani className="size-9" />
            )}
          </span>
          <h3 className="subtitle mt-6">{title}</h3>
          <p className="mt-2 max-w-xs">{text}</p>
        </li>
      ))}
    </ol>
  );
}

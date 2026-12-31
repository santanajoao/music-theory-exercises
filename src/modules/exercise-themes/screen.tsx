import { ArrowRight, EighthNote, Piano } from "lucide-react";
import Link from "next/link";
import { ROUTES } from "@/modules/shared/constants/routes";

const themes = [
  {
    title: "Notas",
    description: "Memorize a ordem das notas e intervalos de tom e semitom.",
    href: ROUTES.NOTES,
    icon: EighthNote,
  },
  {
    title: "Acordes",
    description:
      "Monte acordes variados e treine a troca entre cifras no seu ritmo.",
    href: ROUTES.CHORDS,
    icon: Piano,
  },
];

export function ExerciseThemesScreen() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 pt-8 pb-6">
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight">
          O que vamos praticar?
        </h1>
        <p className="text-sm text-muted-foreground">
          Escolha um tema para praticar.
        </p>
      </header>

      <ul className="grid gap-4">
        {themes.map(({ title, description, href, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h2 className="text-lg/6 font-semibold">{title}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-muted-foreground"
              />
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

import { ArrowLeft, type LucideIcon, Play } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

interface Exercise {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  example: ReactNode;
}

interface NoteChipProps {
  children: ReactNode;
}

export function NoteChip({ children }: NoteChipProps) {
  return (
    <code className="rounded-md border border-border bg-card px-2 py-1 text-sm text-card-foreground">
      {children}
    </code>
  );
}

interface ExerciseListProps {
  title: string;
  exercises: readonly Exercise[];
}

export function ExerciseList({ title, exercises }: ExerciseListProps) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 px-4 pt-8 pb-6">
      <header className="flex items-center gap-4">
        <Link
          href={ROUTES.THEME_LIST}
          aria-label="Voltar para os temas"
          className={buttonVariants({ variant: "outline", size: "icon-lg" })}
        >
          <ArrowLeft aria-hidden="true" />
        </Link>
        <div>
          <h1 className="text-xl font-bold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">
            Escolha um exercício para praticar.
          </p>
        </div>
      </header>

      <ul className="grid gap-4">
        {exercises.map(({ title, description, href, icon: Icon, example }) => (
          <li
            key={href}
            className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-xs"
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg/6 font-semibold">{title}</h2>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted">
                <Icon aria-hidden="true" className="size-4" />
              </span>
            </div>

            <p className="text-sm text-muted-foreground">{description}</p>

            <div
              aria-hidden="true"
              className="flex flex-wrap items-center justify-center gap-2 rounded-lg bg-muted p-2 text-sm text-muted-foreground"
            >
              {example}
            </div>

            <div className="flex justify-end">
              <Link
                href={href}
                aria-label={`Praticar: ${title}`}
                className={cn(buttonVariants({ size: "lg" }), "px-4")}
              >
                <Play aria-hidden="true" />
                Praticar
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

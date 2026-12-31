import type { ReactNode } from "react";
import { IdentifyTriadProvider } from "@/modules/chords/identify-triad/practice-context";

interface Props {
  children: ReactNode;
}

export default function IdentifyTriadLayout({ children }: Props) {
  return <IdentifyTriadProvider>{children}</IdentifyTriadProvider>;
}

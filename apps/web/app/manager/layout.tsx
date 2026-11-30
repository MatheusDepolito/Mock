import type { ReactNode } from 'react';
import { PersonaShell } from '../../personas/persona-shell';

export default function ManagerLayout({ children }: { children: ReactNode }) {
  return <PersonaShell persona="manager">{children}</PersonaShell>;
}

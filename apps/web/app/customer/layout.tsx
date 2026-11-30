import type { ReactNode } from 'react';
import { PersonaShell } from '../../personas/persona-shell';

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return <PersonaShell persona="customer">{children}</PersonaShell>;
}

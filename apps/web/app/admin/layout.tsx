import type { ReactNode } from 'react';
import { PersonaShell } from '../../personas/persona-shell';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <PersonaShell persona="admin">{children}</PersonaShell>;
}

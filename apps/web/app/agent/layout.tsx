import type { ReactNode } from 'react';
import { PersonaShell } from '../../personas/persona-shell';

export default function AgentLayout({ children }: { children: ReactNode }) {
  return <PersonaShell persona="agent">{children}</PersonaShell>;
}

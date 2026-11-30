/**
 * Areas of the web app by persona (see docs/PRODUCT_CONTEXT.md). Plain data:
 * only the identifier crosses from a Server Component to the shell. These are
 * empty technical areas, with no authentication or authorization.
 */
export type PersonaId = 'customer' | 'agent' | 'manager' | 'admin';

export interface Persona {
  title: string;
  /** Names the navigation landmark of the area. */
  navigationLabel: string;
  homeHref: `/${PersonaId}`;
}

export const PERSONAS: Record<PersonaId, Persona> = {
  customer: {
    title: 'Área do cliente',
    navigationLabel: 'Navegação da área do cliente',
    homeHref: '/customer',
  },
  agent: {
    title: 'Área do corretor',
    navigationLabel: 'Navegação da área do corretor',
    homeHref: '/agent',
  },
  manager: {
    title: 'Área de gestão',
    navigationLabel: 'Navegação da área de gestão',
    homeHref: '/manager',
  },
  admin: {
    title: 'Área de administração',
    navigationLabel: 'Navegação da área de administração',
    homeHref: '/admin',
  },
};

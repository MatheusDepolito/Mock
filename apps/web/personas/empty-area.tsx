import { Container } from '@mockp/ui';
import { PERSONAS, type PersonaId } from './personas';

/** Content of an area with nothing yet. The shell already provides `<main>`. */
export function EmptyArea({ persona }: { persona: PersonaId }) {
  return (
    <Container className="py-8">
      <h1 className="font-display font-normal">{PERSONAS[persona].title}</h1>
      <p className="mt-2 text-content-muted">
        Ainda não há conteúdo nesta área.
      </p>
    </Container>
  );
}

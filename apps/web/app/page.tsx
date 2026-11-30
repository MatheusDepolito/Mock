import { Container } from '@mockp/ui';
import { HOME_DESCRIPTION, HOME_TITLE } from './page-content';

export default function HomePage() {
  return (
    <Container as="main" className="py-16">
      <h1 className="font-medium">{HOME_TITLE}</h1>
      <p className="mt-2 text-content-muted">{HOME_DESCRIPTION}</p>
    </Container>
  );
}

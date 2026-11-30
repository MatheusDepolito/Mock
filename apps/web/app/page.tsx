import { Container } from '@mockp/ui';
import { ApiReadiness } from '../features/health/api-readiness';
import { getPublicConfig } from '../server/public-config';
import { HOME_DESCRIPTION, HOME_TITLE } from './page-content';

export default async function HomePage() {
  const config = await getPublicConfig();

  return (
    <Container as="main" className="py-16">
      <h1 className="font-display text-3xl font-normal sm:text-4xl">
        {HOME_TITLE}
      </h1>
      <p className="mt-2 text-content-muted">{HOME_DESCRIPTION}</p>
      <div className="mt-6">
        <ApiReadiness config={config} />
      </div>
    </Container>
  );
}

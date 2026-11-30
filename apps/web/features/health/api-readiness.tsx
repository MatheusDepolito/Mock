'use client';

import type { ClientConfig } from '@mockp/config/client';
import { Alert, Badge, Spinner } from '@mockp/ui';
import { useQuery } from '@tanstack/react-query';
import type { FetchImplementation } from './api-client';
import { readinessQueryOptions } from './readiness-query';

const CHECK_LABELS = {
  application: 'Aplicação',
  database: 'Banco de dados',
  redis: 'Redis',
} as const;

export interface ApiReadinessProps {
  config: ClientConfig;
  /** Injected by the tests; a Server Component cannot pass it. */
  fetch?: FetchImplementation;
}

export function ApiReadiness({ config, fetch }: ApiReadinessProps) {
  const readiness = useQuery(readinessQueryOptions(config, fetch));

  if (readiness.isPending) {
    return <Spinner label="Verificando a API…" />;
  }

  if (readiness.isError) {
    return (
      <Alert tone="danger" title="Não foi possível consultar a API">
        Falha de rede ou resposta inesperada. Recarregue a página para tentar
        novamente.
      </Alert>
    );
  }

  if (readiness.data.state === 'unavailable') {
    return (
      <Alert tone="danger" title="API indisponível">
        Um ou mais serviços da API não estão prontos. Recarregue a página para
        tentar novamente.
      </Alert>
    );
  }

  const { checks } = readiness.data;

  return (
    <Alert tone="success" title="API pronta">
      <ul className="flex flex-wrap gap-2">
        {Object.entries(CHECK_LABELS).map(([name, label]) => (
          <li key={name}>
            <Badge tone="success">
              {label}: {checks[name as keyof typeof CHECK_LABELS]}
            </Badge>
          </li>
        ))}
      </ul>
    </Alert>
  );
}

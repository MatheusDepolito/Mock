import { Controller, Inject, Module, Post, Req } from '@nestjs/common';
import { ApiExcludeController } from '@nestjs/swagger';
import type { Request } from 'express';
import { getRequestId } from '../../src/common/request-id';
import { SystemPingProducerModule } from '../../src/queue/system-ping-producer.module';
import { SystemPingPublisher } from '../../src/queue/system-ping.publisher';

/**
 * Test-only route proving that the `X-Request-Id` of an HTTP request
 * reaches a BullMQ job (Fase 9, D1) — no production endpoint enqueues
 * jobs. Lives entirely under apps/api/test and is never imported by
 * AppModule. Kept apart from TestingModule so that the offline suite,
 * which mounts that module, never opens a queue connection.
 */
@ApiExcludeController()
@Controller('__test__')
export class SystemPingTestingController {
  constructor(
    @Inject(SystemPingPublisher)
    private readonly publisher: SystemPingPublisher,
  ) {}

  @Post('system-ping')
  async publish(@Req() req: Request): Promise<{ jobId: string | undefined }> {
    const job = await this.publisher.publish(getRequestId(req));
    return { jobId: job.id };
  }
}

@Module({
  imports: [SystemPingProducerModule.forRoot()],
  controllers: [SystemPingTestingController],
})
export class SystemPingTestingModule {}

import { Test, TestingModule } from '@nestjs/testing';
import { AuctionService } from './auction.service';
import { PrismaService, MapperService } from '@lib/shared';

describe('AuctionService', () => {
  let service: AuctionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuctionService,
        {
          provide: PrismaService,
          useValue: {
            auction: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
            },
          },
        },
        {
          provide: MapperService,
          useValue: {
            toAuctionDTO: jest.fn(),
            toAuctionCategoryDTO: jest.fn(),
          },
        },
        {
          provide: 'MINIO_SERVICE',
          useValue: {
            send: jest.fn(),
            emit: jest.fn(),
          },
        },
        {
          provide: 'NOTIFICATION_SERVICE',
          useValue: {
            send: jest.fn(),
            emit: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<AuctionService>(AuctionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

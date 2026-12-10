import { DataSource, QueryRunner } from 'typeorm';
import { generateKSUID, startTransaction } from './database.helper';

describe('database.helper', () => {
  describe('generateKSUID', () => {
    it('generates a string formatted with prefix and ULID', async () => {
      const result = await generateKSUID('test');

      expect(result).toMatch(/^test_/);
      expect(typeof result).toBe('string');
    });
  });

  describe('startTransaction', () => {
    it('connects and starts transaction on queryRunner', async () => {
      const connect = jest.fn().mockResolvedValue(undefined);
      const startTransactionMock = jest.fn().mockResolvedValue(undefined);
      const mockQueryRunner = {
        connect,
        startTransaction: startTransactionMock,
      } as unknown as QueryRunner;

      const createQueryRunner = jest.fn().mockReturnValue(mockQueryRunner);
      const mockDataSource = {
        createQueryRunner,
      } as unknown as DataSource;

      const runner = await startTransaction(mockDataSource);

      expect(createQueryRunner).toHaveBeenCalled();
      expect(connect).toHaveBeenCalled();
      expect(startTransactionMock).toHaveBeenCalled();
      expect(runner).toBe(mockQueryRunner);
    });
  });
});

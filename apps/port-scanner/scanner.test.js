jest.mock('child_process');
const { exec } = require('child_process');
const { scanPorts } = require('./scanner');

beforeEach(() => jest.clearAllMocks());

test('빈 출력이면 빈 배열 반환', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, '[]', ''));
  const result = await scanPorts();
  expect(result).toEqual([]);
});

test('null 출력이면 빈 배열 반환', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, 'null', ''));
  const result = await scanPorts();
  expect(result).toEqual([]);
});

test('포트 목록 JSON 파싱', async () => {
  const mockData = JSON.stringify([
    { port: '80', protocol: 'TCP', state: 'LISTEN', pid: 1234, name: 'nginx', cpu: 0.5, memory: 12.0 }
  ]);
  exec.mockImplementation((cmd, opts, cb) => cb(null, mockData, ''));
  const result = await scanPorts();
  expect(result).toHaveLength(1);
  expect(result[0].port).toBe('80');
  expect(result[0].protocol).toBe('TCP');
  expect(result[0].name).toBe('nginx');
});

test('exec 에러 시 reject', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(new Error('PowerShell 실패'), '', 'error'));
  await expect(scanPorts()).rejects.toThrow('PowerShell 실패');
});

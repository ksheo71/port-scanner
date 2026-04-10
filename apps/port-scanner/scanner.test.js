jest.mock('child_process');
const { exec } = require('child_process');
const { scanPorts } = require('./scanner');

beforeEach(() => jest.clearAllMocks());

test('빈 문자열 출력이면 빈 배열 반환', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, '', ''));
  const result = await scanPorts();
  expect(result).toEqual([]);
});

test('null 문자열 출력이면 빈 배열 반환', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, 'null', ''));
  const result = await scanPorts();
  expect(result).toEqual([]);
});

test('포트 목록 JSON 파싱 — 전체 필드 검증', async () => {
  const mockData = JSON.stringify([
    { port: '80', protocol: 'TCP', state: 'LISTEN', pid: 1234, name: 'nginx', cpu: 0.5, memory: 12.0 }
  ]);
  exec.mockImplementation((cmd, opts, cb) => cb(null, mockData, ''));
  const result = await scanPorts();
  expect(result).toHaveLength(1);
  expect(result[0].port).toBe('80');
  expect(result[0].protocol).toBe('TCP');
  expect(result[0].state).toBe('LISTEN');
  expect(result[0].pid).toBe(1234);
  expect(result[0].name).toBe('nginx');
  expect(result[0].cpu).toBe(0.5);
  expect(result[0].memory).toBe(12.0);
});

test('exec 에러 시 reject', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(new Error('PowerShell 실패'), '', 'error'));
  await expect(scanPorts()).rejects.toThrow('PowerShell 실패');
});

test('잘못된 JSON 출력이면 빈 배열 반환', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, '{broken json', ''));
  const result = await scanPorts();
  expect(result).toEqual([]);
});

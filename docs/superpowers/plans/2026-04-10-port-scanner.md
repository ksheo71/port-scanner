# Port Scanner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Windows Electron 앱으로 열린 포트 목록을 표시하고, 프로세스 정보 확인 및 Kill 기능을 제공한다.

**Architecture:** Main Process가 PowerShell/netstat으로 포트 데이터를 수집하고, contextBridge IPC로 Renderer에 전달. Renderer는 순수 HTML/CSS/JS로 테이블 렌더링. 테마는 CSS 파일 교체 방식.

**Tech Stack:** Electron 28, Node.js (child_process), PowerShell (netstat/taskkill), Jest 29 (unit tests), HTML/CSS/JS (UI)

---

## 파일 구조

```
apps/port-scanner/
├── main.js              # Electron 메인 프로세스, BrowserWindow, ipcMain 핸들러
├── preload.js           # contextBridge — window.api 노출
├── scanner.js           # 포트 스캔 로직 (Main Process용)
├── scan-ports.ps1       # PowerShell 포트 수집 스크립트
├── killer.js            # 프로세스 종료 로직 (Main Process용)
├── settings.js          # 설정 읽기/쓰기 (Main Process용)
├── index.html           # 메인 UI 진입점
├── renderer.js          # UI 로직 전체 (Renderer)
├── styles/
│   ├── base.css         # 레이아웃, 구조 스타일
│   └── themes/
│       ├── dracula.css
│       ├── catppuccin.css
│       ├── nord.css
│       └── light.css
├── scanner.test.js      # scanner.js 단위 테스트
├── killer.test.js       # killer.js 단위 테스트
├── settings.test.js     # settings.js 단위 테스트
└── package.json

docs/tasks/
├── dashboard.md         # 태스크 대시보드
└── 검증방법/
    ├── Task1-프로젝트스캐폴딩-검증방법.md
    ├── Task2-포트스캐너모듈-검증방법.md
    ├── Task3-프로세스킬모듈-검증방법.md
    ├── Task4-설정매니저-검증방법.md
    ├── Task5-IPC브릿지-검증방법.md
    ├── Task6-기본UI레이아웃-검증방법.md
    ├── Task7-포트목록렌더링-검증방법.md
    ├── Task8-필터탭-검증방법.md
    ├── Task9-새로고침컨트롤-검증방법.md
    ├── Task10-킬다이얼로그-검증방법.md
    └── Task11-테마시스템-검증방법.md
```

---

## Task 1: 프로젝트 스캐폴딩

**Files:**
- Create: `apps/port-scanner/package.json`
- Create: `apps/port-scanner/main.js`
- Create: `apps/port-scanner/index.html`
- Create: `docs/tasks/dashboard.md`

- [ ] **Step 1: package.json 생성**

```json
{
  "name": "port-scanner",
  "version": "1.0.0",
  "description": "Windows port scanner desktop app",
  "main": "main.js",
  "scripts": {
    "start": "electron .",
    "test": "jest"
  },
  "devDependencies": {
    "electron": "^28.0.0",
    "jest": "^29.0.0"
  }
}
```

파일 위치: `apps/port-scanner/package.json`

- [ ] **Step 2: main.js 기본 뼈대 생성**

```javascript
// apps/port-scanner/main.js
const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 650,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
```

- [ ] **Step 3: preload.js 빈 파일 생성**

```javascript
// apps/port-scanner/preload.js
// IPC 채널은 Task 5에서 추가
```

- [ ] **Step 4: index.html 기본 뼈대 생성**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'">
  <title>Port Scanner</title>
  <link rel="stylesheet" href="styles/base.css">
  <link rel="stylesheet" id="theme-css" href="styles/themes/dracula.css">
</head>
<body>
  <div id="app">
    <div id="toolbar">
      <span class="app-title">⬡ Port Scanner</span>
    </div>
    <div id="content">Loading...</div>
  </div>
  <script src="renderer.js"></script>
</body>
</html>
```

- [ ] **Step 5: renderer.js 빈 파일 생성**

```javascript
// apps/port-scanner/renderer.js
// 구현은 Task 7에서 추가
```

- [ ] **Step 6: 태스크 대시보드 생성**

파일 위치: `docs/tasks/dashboard.md`

```markdown
# Port Scanner 태스크 대시보드

| Task | 설명 | 상태 |
|------|------|------|
| Task 1 | 프로젝트 스캐폴딩 | 🔄 진행중 |
| Task 2 | 포트 스캐너 모듈 | ⏳ 대기 |
| Task 3 | 프로세스 킬 모듈 | ⏳ 대기 |
| Task 4 | 설정 매니저 | ⏳ 대기 |
| Task 5 | IPC 브릿지 | ⏳ 대기 |
| Task 6 | 기본 UI 레이아웃 | ⏳ 대기 |
| Task 7 | 포트 목록 렌더링 | ⏳ 대기 |
| Task 8 | 필터 탭 | ⏳ 대기 |
| Task 9 | 새로고침 컨트롤 | ⏳ 대기 |
| Task 10 | Kill 확인 다이얼로그 | ⏳ 대기 |
| Task 11 | 테마 시스템 | ⏳ 대기 |
```

- [ ] **Step 7: 의존성 설치**

```bash
cd apps/port-scanner && npm install
```

Expected: `node_modules/` 생성, electron 및 jest 설치 완료

- [ ] **Step 8: 앱 실행 확인**

```bash
cd apps/port-scanner && npm start
```

Expected: Electron 창이 열리고 "Loading..." 텍스트가 표시됨

- [ ] **Step 9: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task1-프로젝트스캐폴딩-검증방법.md`

```markdown
# Task 1: 프로젝트 스캐폴딩 검증방법

## Windows
```cmd
cd apps\port-scanner
npm install
npm start
```

## 기대 결과
- `node_modules/` 디렉토리 생성됨
- Electron 창이 열리고 "Loading..." 텍스트 표시됨
```

- [ ] **Step 10: Commit**

```bash
git add apps/port-scanner/ docs/tasks/
git commit -m "feat: scaffold electron project and task dashboard"
```

---

## Task 2: 포트 스캐너 모듈

**Files:**
- Create: `apps/port-scanner/scanner.test.js`
- Create: `apps/port-scanner/scan-ports.ps1`
- Create: `apps/port-scanner/scanner.js`

- [ ] **Step 1: 실패 테스트 작성**

```javascript
// apps/port-scanner/scanner.test.js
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
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
cd apps/port-scanner && npx jest scanner.test.js --no-coverage
```

Expected: FAIL — "Cannot find module './scanner'"

- [ ] **Step 3: PowerShell 스크립트 생성**

```powershell
# apps/port-scanner/scan-ports.ps1
$ErrorActionPreference = 'SilentlyContinue'
$result = [System.Collections.Generic.List[object]]::new()

$netstatOutput = & netstat -ano 2>&1

foreach ($line in $netstatOutput) {
    $line = $line.ToString().Trim()

    # TCP: TCP   0.0.0.0:80   0.0.0.0:0   LISTENING   1234
    if ($line -match '^TCP\s+(\S+)\s+\S+\s+(\w+)\s+(\d+)$') {
        $localAddr = $Matches[1]
        $state     = $Matches[2]
        $pid       = [int]$Matches[3]
        $port      = ($localAddr -split ':')[-1]
        $proc      = Get-Process -Id $pid -ErrorAction SilentlyContinue
        $result.Add([PSCustomObject]@{
            port     = $port
            protocol = 'TCP'
            state    = $state
            pid      = $pid
            name     = if ($proc) { $proc.Name } else { 'Unknown' }
            cpu      = if ($proc) { [math]::Round([double]$proc.CPU, 2) } else { 0 }
            memory   = if ($proc) { [math]::Round($proc.WorkingSet64 / 1MB, 1) } else { 0 }
        })
    }
    # UDP: UDP   0.0.0.0:53   *:*   1234
    elseif ($line -match '^UDP\s+(\S+)\s+\S+\s+(\d+)$') {
        $localAddr = $Matches[1]
        $pid       = [int]$Matches[2]
        $port      = ($localAddr -split ':')[-1]
        $proc      = Get-Process -Id $pid -ErrorAction SilentlyContinue
        $result.Add([PSCustomObject]@{
            port     = $port
            protocol = 'UDP'
            state    = 'N/A'
            pid      = $pid
            name     = if ($proc) { $proc.Name } else { 'Unknown' }
            cpu      = if ($proc) { [math]::Round([double]$proc.CPU, 2) } else { 0 }
            memory   = if ($proc) { [math]::Round($proc.WorkingSet64 / 1MB, 1) } else { 0 }
        })
    }
}

if ($result.Count -gt 0) {
    $result | ConvertTo-Json -Compress
} else {
    Write-Output '[]'
}
```

- [ ] **Step 4: scanner.js 구현**

```javascript
// apps/port-scanner/scanner.js
const { exec } = require('child_process');
const path = require('path');

const SCRIPT_PATH = path.join(__dirname, 'scan-ports.ps1');

async function scanPorts() {
  return new Promise((resolve, reject) => {
    exec(
      `powershell -NoProfile -NonInteractive -ExecutionPolicy Bypass -File "${SCRIPT_PATH}"`,
      { windowsHide: true, encoding: 'utf8' },
      (error, stdout, stderr) => {
        if (error) return reject(error);
        const trimmed = (stdout || '').trim();
        if (!trimmed || trimmed === 'null') return resolve([]);
        try {
          resolve(JSON.parse(trimmed));
        } catch (e) {
          resolve([]);
        }
      }
    );
  });
}

module.exports = { scanPorts };
```

- [ ] **Step 5: 테스트 통과 확인**

```bash
cd apps/port-scanner && npx jest scanner.test.js --no-coverage
```

Expected: PASS (4개 테스트 모두 통과)

- [ ] **Step 6: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task2-포트스캐너모듈-검증방법.md`

```markdown
# Task 2: 포트 스캐너 모듈 검증방법

## 단위 테스트 (Windows/Linux/Mac 공통)
```bash
cd apps/port-scanner && npx jest scanner.test.js --no-coverage
```

## PowerShell 스크립트 직접 확인 (Windows)
```powershell
powershell -ExecutionPolicy Bypass -File apps\port-scanner\scan-ports.ps1
```

## 기대 결과
- Jest: 4개 테스트 PASS
- PowerShell: JSON 배열 출력 (현재 열린 포트 목록)
```

- [ ] **Step 7: Commit**

```bash
git add apps/port-scanner/scanner.js apps/port-scanner/scan-ports.ps1 apps/port-scanner/scanner.test.js docs/tasks/검증방법/Task2-포트스캐너모듈-검증방법.md
git commit -m "feat: add port scanner module with PowerShell backend"
```

---

## Task 3: 프로세스 킬 모듈

**Files:**
- Create: `apps/port-scanner/killer.test.js`
- Create: `apps/port-scanner/killer.js`

- [ ] **Step 1: 실패 테스트 작성**

```javascript
// apps/port-scanner/killer.test.js
jest.mock('child_process');
const { exec } = require('child_process');
const { killProcess } = require('./killer');

beforeEach(() => jest.clearAllMocks());

test('일반 종료: taskkill /PID 호출', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, 'SUCCESS', ''));
  await killProcess(1234, false);
  expect(exec).toHaveBeenCalledWith(
    expect.stringContaining('taskkill /PID 1234'),
    expect.any(Object),
    expect.any(Function)
  );
  expect(exec.mock.calls[0][0]).not.toContain('/F');
});

test('강제 종료: taskkill /F /PID 호출', async () => {
  exec.mockImplementation((cmd, opts, cb) => cb(null, 'SUCCESS', ''));
  await killProcess(5678, true);
  expect(exec.mock.calls[0][0]).toContain('/F');
  expect(exec.mock.calls[0][0]).toContain('5678');
});

test('종료 실패 시 reject', async () => {
  exec.mockImplementation((cmd, opts, cb) =>
    cb(new Error('접근 거부'), '', '접근 거부')
  );
  await expect(killProcess(999, false)).rejects.toThrow();
});
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
cd apps/port-scanner && npx jest killer.test.js --no-coverage
```

Expected: FAIL — "Cannot find module './killer'"

- [ ] **Step 3: killer.js 구현**

```javascript
// apps/port-scanner/killer.js
const { exec } = require('child_process');

function killProcess(pid, force = false) {
  return new Promise((resolve, reject) => {
    const flag = force ? '/F ' : '';
    exec(
      `taskkill ${flag}/PID ${pid}`,
      { windowsHide: true },
      (error, stdout, stderr) => {
        if (error) return reject(new Error(stderr || error.message));
        resolve(true);
      }
    );
  });
}

module.exports = { killProcess };
```

- [ ] **Step 4: 테스트 통과 확인**

```bash
cd apps/port-scanner && npx jest killer.test.js --no-coverage
```

Expected: PASS (3개 테스트 모두 통과)

- [ ] **Step 5: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task3-프로세스킬모듈-검증방법.md`

```markdown
# Task 3: 프로세스 킬 모듈 검증방법

## 단위 테스트 (Windows/Linux/Mac 공통)
```bash
cd apps/port-scanner && npx jest killer.test.js --no-coverage
```

## 기대 결과
- Jest: 3개 테스트 PASS
```

- [ ] **Step 6: Commit**

```bash
git add apps/port-scanner/killer.js apps/port-scanner/killer.test.js docs/tasks/검증방법/Task3-프로세스킬모듈-검증방법.md
git commit -m "feat: add process killer module"
```

---

## Task 4: 설정 매니저

**Files:**
- Create: `apps/port-scanner/settings.test.js`
- Create: `apps/port-scanner/settings.js`

- [ ] **Step 1: 실패 테스트 작성**

```javascript
// apps/port-scanner/settings.test.js
const path = require('path');
const os = require('os');
const fs = require('fs');
const { Settings, DEFAULTS } = require('./settings');

let tmpDir;
beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'port-scanner-test-'));
});
afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true });
});

test('파일 없으면 기본값 반환', () => {
  const s = new Settings(tmpDir);
  expect(s.get()).toEqual(DEFAULTS);
});

test('설정 저장 후 조회', () => {
  const s = new Settings(tmpDir);
  s.save({ autoRefreshInterval: 10000, theme: 'nord' });
  const s2 = new Settings(tmpDir);
  expect(s2.get()).toEqual({ autoRefreshInterval: 10000, theme: 'nord' });
});

test('손상된 파일이면 기본값 반환', () => {
  fs.writeFileSync(path.join(tmpDir, 'settings.json'), 'not-json');
  const s = new Settings(tmpDir);
  expect(s.get()).toEqual(DEFAULTS);
});

test('부분 설정 저장 시 나머지는 기본값 유지', () => {
  const s = new Settings(tmpDir);
  s.save({ theme: 'catppuccin' });
  expect(s.get().autoRefreshInterval).toBe(DEFAULTS.autoRefreshInterval);
});
```

- [ ] **Step 2: 테스트 실패 확인**

```bash
cd apps/port-scanner && npx jest settings.test.js --no-coverage
```

Expected: FAIL — "Cannot find module './settings'"

- [ ] **Step 3: settings.js 구현**

```javascript
// apps/port-scanner/settings.js
const path = require('path');
const fs = require('fs');

const DEFAULTS = {
  autoRefreshInterval: 5000,
  theme: 'dracula'
};

class Settings {
  constructor(userDataPath) {
    this.filePath = path.join(userDataPath, 'settings.json');
    this._data = null;
  }

  get() {
    if (!this._data) this._load();
    return this._data;
  }

  save(data) {
    this._data = { ...DEFAULTS, ...data };
    fs.writeFileSync(this.filePath, JSON.stringify(this._data, null, 2), 'utf8');
    return this._data;
  }

  _load() {
    try {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      this._data = { ...DEFAULTS, ...JSON.parse(raw) };
    } catch {
      this._data = { ...DEFAULTS };
    }
  }
}

module.exports = { Settings, DEFAULTS };
```

- [ ] **Step 4: 테스트 통과 확인**

```bash
cd apps/port-scanner && npx jest settings.test.js --no-coverage
```

Expected: PASS (4개 테스트 모두 통과)

- [ ] **Step 5: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task4-설정매니저-검증방법.md`

```markdown
# Task 4: 설정 매니저 검증방법

## 단위 테스트 (Windows/Linux/Mac 공통)
```bash
cd apps/port-scanner && npx jest settings.test.js --no-coverage
```

## 기대 결과
- Jest: 4개 테스트 PASS
```

- [ ] **Step 6: Commit**

```bash
git add apps/port-scanner/settings.js apps/port-scanner/settings.test.js docs/tasks/검증방법/Task4-설정매니저-검증방법.md
git commit -m "feat: add settings manager with defaults and persistence"
```

---

## Task 5: IPC 브릿지

**Files:**
- Modify: `apps/port-scanner/main.js`
- Modify: `apps/port-scanner/preload.js`

- [ ] **Step 1: main.js를 IPC 핸들러 포함으로 교체**

```javascript
// apps/port-scanner/main.js
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { scanPorts } = require('./scanner');
const { killProcess } = require('./killer');
const { Settings } = require('./settings');

let mainWindow;
let settings;

function createWindow() {
  settings = new Settings(app.getPath('userData'));

  mainWindow = new BrowserWindow({
    width: 900,
    height: 650,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

ipcMain.handle('getPortList', async () => {
  return await scanPorts();
});

ipcMain.handle('killProcess', async (event, { pid, force }) => {
  return await killProcess(pid, force);
});

ipcMain.handle('getSettings', () => {
  return settings.get();
});

ipcMain.handle('setSettings', (event, data) => {
  return settings.save(data);
});
```

- [ ] **Step 2: preload.js 구현**

```javascript
// apps/port-scanner/preload.js
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  getPortList: () => ipcRenderer.invoke('getPortList'),
  killProcess: (pid, force) => ipcRenderer.invoke('killProcess', { pid, force }),
  getSettings: () => ipcRenderer.invoke('getSettings'),
  setSettings: (data) => ipcRenderer.invoke('setSettings', data)
});
```

- [ ] **Step 3: IPC 연결 확인**

renderer.js에 임시 테스트 코드 추가:
```javascript
// apps/port-scanner/renderer.js (임시)
window.addEventListener('DOMContentLoaded', async () => {
  const ports = await window.api.getPortList();
  document.getElementById('content').textContent = `포트 ${ports.length}개 감지됨`;
});
```

앱 실행: `cd apps/port-scanner && npm start`

Expected: 창에 "포트 N개 감지됨" 텍스트 표시됨 (N > 0)

- [ ] **Step 4: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task5-IPC브릿지-검증방법.md`

```markdown
# Task 5: IPC 브릿지 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 기대 결과
- 창에 "포트 N개 감지됨" (N은 1 이상) 텍스트가 표시됨
- 콘솔 에러 없음
```

- [ ] **Step 5: Commit**

```bash
git add apps/port-scanner/main.js apps/port-scanner/preload.js apps/port-scanner/renderer.js docs/tasks/검증방법/Task5-IPC브릿지-검증방법.md
git commit -m "feat: wire up IPC bridge between main and renderer"
```

---

## Task 6: 기본 UI 레이아웃 + 테마 CSS

**Files:**
- Modify: `apps/port-scanner/index.html`
- Create: `apps/port-scanner/styles/base.css`
- Create: `apps/port-scanner/styles/themes/dracula.css`
- Create: `apps/port-scanner/styles/themes/catppuccin.css`
- Create: `apps/port-scanner/styles/themes/nord.css`
- Create: `apps/port-scanner/styles/themes/light.css`

- [ ] **Step 1: index.html 전체 구조로 교체**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'">
  <title>Port Scanner</title>
  <link rel="stylesheet" href="styles/base.css">
  <link rel="stylesheet" id="theme-css" href="styles/themes/dracula.css">
</head>
<body>
  <div id="app">
    <!-- 툴바 -->
    <div id="toolbar">
      <span class="app-title">⬡ Port Scanner</span>
      <div class="toolbar-controls">
        <label>새로고침:
          <select id="refresh-interval">
            <option value="3000">3초</option>
            <option value="5000" selected>5초</option>
            <option value="10000">10초</option>
            <option value="30000">30초</option>
            <option value="0">OFF</option>
          </select>
        </label>
        <select id="theme-select">
          <option value="dracula">Dracula</option>
          <option value="catppuccin">Catppuccin</option>
          <option value="nord">Nord</option>
          <option value="light">Light</option>
        </select>
        <button id="btn-refresh">▶ 새로고침</button>
      </div>
    </div>

    <!-- 필터 탭 -->
    <div id="filter-tabs">
      <button class="tab active" data-filter="ALL">ALL</button>
      <button class="tab" data-filter="TCP">TCP</button>
      <button class="tab" data-filter="UDP">UDP</button>
    </div>

    <!-- 테이블 -->
    <div id="table-container">
      <div id="table-header">
        <span>포트</span>
        <span>프로토콜</span>
        <span>상태</span>
        <span>프로세스명</span>
        <span>PID</span>
        <span>CPU</span>
        <span>메모리</span>
        <span>액션</span>
      </div>
      <div id="port-list"></div>
    </div>

    <!-- 상태바 -->
    <div id="statusbar">
      <span id="port-count">총 0개 포트</span>
      <span id="last-updated">-</span>
    </div>
  </div>

  <!-- Kill 확인 다이얼로그 -->
  <div id="dialog-overlay" class="hidden">
    <div id="dialog">
      <div id="dialog-title">프로세스 종료</div>
      <div id="dialog-message"></div>
      <div id="dialog-buttons">
        <button id="btn-cancel">취소</button>
        <button id="btn-confirm">확인</button>
      </div>
    </div>
  </div>

  <script src="renderer.js"></script>
</body>
</html>
```

- [ ] **Step 2: base.css 작성**

```css
/* apps/port-scanner/styles/base.css */
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Consolas', 'Courier New', monospace;
  font-size: 13px;
  height: 100vh;
  overflow: hidden;
}

#app {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

/* 툴바 */
#toolbar {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  gap: 12px;
  flex-shrink: 0;
}
.app-title { font-size: 15px; font-weight: bold; }
.toolbar-controls { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.toolbar-controls select, .toolbar-controls button {
  padding: 3px 8px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  font-size: 12px;
}

/* 필터 탭 */
#filter-tabs {
  display: flex;
  gap: 4px;
  padding: 0 12px;
  flex-shrink: 0;
}
.tab {
  padding: 5px 14px;
  border: none;
  border-radius: 4px 4px 0 0;
  cursor: pointer;
  font-size: 12px;
}

/* 테이블 */
#table-container { flex: 1; overflow-y: auto; }

#table-header, .port-row-main {
  display: grid;
  grid-template-columns: 70px 70px 110px 1fr 55px 100px 70px 130px;
  gap: 6px;
  padding: 5px 12px;
  align-items: center;
}
#table-header { font-size: 11px; position: sticky; top: 0; }

.port-row-main { font-size: 12px; }

/* CPU 바 */
.cpu-bar-wrap { display: flex; align-items: center; gap: 5px; }
.cpu-bar-bg { width: 40px; height: 7px; border-radius: 3px; overflow: hidden; }
.cpu-bar-fill { height: 100%; border-radius: 3px; transition: width 0.3s; }

/* 액션 버튼 */
.action-buttons { display: flex; gap: 4px; }
.btn-terminate, .btn-kill {
  padding: 2px 7px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 11px;
}

/* 상태바 */
#statusbar {
  display: flex;
  justify-content: space-between;
  padding: 4px 12px;
  font-size: 11px;
  flex-shrink: 0;
}

/* 다이얼로그 */
#dialog-overlay {
  position: fixed; inset: 0;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,0.5);
}
#dialog-overlay.hidden { display: none; }
#dialog { padding: 20px; border-radius: 8px; min-width: 280px; }
#dialog-title { font-weight: bold; margin-bottom: 10px; }
#dialog-message { margin-bottom: 16px; font-size: 12px; }
#dialog-buttons { display: flex; justify-content: flex-end; gap: 8px; }
#dialog-buttons button { padding: 5px 14px; border: none; border-radius: 4px; cursor: pointer; }

.hidden { display: none !important; }
```

- [ ] **Step 3: dracula.css 작성**

```css
/* apps/port-scanner/styles/themes/dracula.css */
body { background: #282a36; color: #f8f8f2; }
#toolbar { background: #44475a; }
.app-title { color: #bd93f9; }
.toolbar-controls select, .toolbar-controls button { background: #6272a4; color: #f8f8f2; }
#btn-refresh { background: #bd93f9; color: #282a36; }
.tab { background: #44475a; color: #f8f8f2; }
.tab.active { background: #bd93f9; color: #282a36; }
#table-header { background: #44475a; color: #6272a4; }
.port-row-main:nth-child(odd) { background: #21222c; }
.port-row-main:nth-child(even) { background: #282a36; }
.port-num { color: #8be9fd; }
.state-listen { color: #50fa7b; }
.state-established { color: #8be9fd; }
.state-other { color: #6272a4; }
.cpu-low { color: #50fa7b; }
.cpu-high { color: #ff5555; }
.cpu-bar-bg { background: #44475a; }
.cpu-low-fill { background: #50fa7b; }
.cpu-high-fill { background: #ff5555; }
.btn-terminate { background: #44475a; color: #f8f8f2; }
.btn-kill { background: #ff5555; color: #f8f8f2; }
#statusbar { background: #191a21; color: #6272a4; }
#dialog { background: #44475a; }
#dialog-title { color: #ff5555; }
#btn-cancel { background: #6272a4; color: #f8f8f2; }
#btn-confirm { background: #ff5555; color: #f8f8f2; }
```

- [ ] **Step 4: catppuccin.css 작성**

```css
/* apps/port-scanner/styles/themes/catppuccin.css */
body { background: #1e1e2e; color: #cdd6f4; }
#toolbar { background: #313244; }
.app-title { color: #cba6f7; }
.toolbar-controls select, .toolbar-controls button { background: #45475a; color: #cdd6f4; }
#btn-refresh { background: #cba6f7; color: #1e1e2e; }
.tab { background: #45475a; color: #cdd6f4; }
.tab.active { background: #cba6f7; color: #1e1e2e; }
#table-header { background: #313244; color: #585b70; }
.port-row-main:nth-child(odd) { background: #181825; }
.port-row-main:nth-child(even) { background: #1e1e2e; }
.port-num { color: #89b4fa; }
.state-listen { color: #a6e3a1; }
.state-established { color: #89b4fa; }
.state-other { color: #585b70; }
.cpu-low { color: #a6e3a1; }
.cpu-high { color: #f38ba8; }
.cpu-bar-bg { background: #313244; }
.cpu-low-fill { background: #a6e3a1; }
.cpu-high-fill { background: #f38ba8; }
.btn-terminate { background: #45475a; color: #cdd6f4; }
.btn-kill { background: #f38ba8; color: #1e1e2e; }
#statusbar { background: #11111b; color: #585b70; }
#dialog { background: #313244; }
#dialog-title { color: #f38ba8; }
#btn-cancel { background: #45475a; color: #cdd6f4; }
#btn-confirm { background: #f38ba8; color: #1e1e2e; }
```

- [ ] **Step 5: nord.css 작성**

```css
/* apps/port-scanner/styles/themes/nord.css */
body { background: #2e3440; color: #eceff4; }
#toolbar { background: #3b4252; }
.app-title { color: #88c0d0; }
.toolbar-controls select, .toolbar-controls button { background: #434c5e; color: #eceff4; }
#btn-refresh { background: #88c0d0; color: #2e3440; }
.tab { background: #434c5e; color: #eceff4; }
.tab.active { background: #88c0d0; color: #2e3440; }
#table-header { background: #3b4252; color: #616e88; }
.port-row-main:nth-child(odd) { background: #242933; }
.port-row-main:nth-child(even) { background: #2e3440; }
.port-num { color: #81a1c1; }
.state-listen { color: #a3be8c; }
.state-established { color: #88c0d0; }
.state-other { color: #616e88; }
.cpu-low { color: #a3be8c; }
.cpu-high { color: #bf616a; }
.cpu-bar-bg { background: #3b4252; }
.cpu-low-fill { background: #a3be8c; }
.cpu-high-fill { background: #bf616a; }
.btn-terminate { background: #434c5e; color: #eceff4; }
.btn-kill { background: #bf616a; color: #eceff4; }
#statusbar { background: #242933; color: #616e88; }
#dialog { background: #3b4252; }
#dialog-title { color: #bf616a; }
#btn-cancel { background: #434c5e; color: #eceff4; }
#btn-confirm { background: #bf616a; color: #eceff4; }
```

- [ ] **Step 6: light.css 작성**

```css
/* apps/port-scanner/styles/themes/light.css */
body { background: #f5f6fa; color: #2d3436; }
#toolbar { background: #ffffff; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
.app-title { color: #4a90e2; }
.toolbar-controls select, .toolbar-controls button { background: #dfe6e9; color: #2d3436; }
#btn-refresh { background: #4a90e2; color: #ffffff; }
.tab { background: #dfe6e9; color: #2d3436; }
.tab.active { background: #4a90e2; color: #ffffff; }
#table-header { background: #dfe6e9; color: #636e72; }
.port-row-main:nth-child(odd) { background: #ffffff; }
.port-row-main:nth-child(even) { background: #f5f6fa; }
.port-num { color: #4a90e2; }
.state-listen { color: #27ae60; }
.state-established { color: #2980b9; }
.state-other { color: #636e72; }
.cpu-low { color: #27ae60; }
.cpu-high { color: #e74c3c; }
.cpu-bar-bg { background: #dfe6e9; }
.cpu-low-fill { background: #27ae60; }
.cpu-high-fill { background: #e74c3c; }
.btn-terminate { background: #dfe6e9; color: #2d3436; }
.btn-kill { background: #e74c3c; color: #ffffff; }
#statusbar { background: #dfe6e9; color: #636e72; }
#dialog { background: #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.15); }
#dialog-title { color: #e74c3c; }
#btn-cancel { background: #dfe6e9; color: #2d3436; }
#btn-confirm { background: #e74c3c; color: #ffffff; }
```

- [ ] **Step 7: 앱 실행해서 UI 구조 확인**

```bash
cd apps/port-scanner && npm start
```

Expected: 툴바, 필터 탭, 테이블 헤더, 상태바가 Dracula 테마로 표시됨

- [ ] **Step 8: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task6-기본UI레이아웃-검증방법.md`

```markdown
# Task 6: 기본 UI 레이아웃 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 기대 결과
- Dracula 테마(어두운 배경)로 창이 열림
- 툴바(타이틀, 새로고침 선택기, 테마 선택기, 버튼) 표시됨
- ALL/TCP/UDP 탭 표시됨
- 테이블 헤더(포트, 프로토콜, 상태, 프로세스명, PID, CPU, 메모리, 액션) 표시됨
- 하단 상태바 표시됨
```

- [ ] **Step 9: Commit**

```bash
git add apps/port-scanner/index.html apps/port-scanner/styles/ docs/tasks/검증방법/Task6-기본UI레이아웃-검증방법.md
git commit -m "feat: add base UI layout and theme CSS files"
```

---

## Task 7: 포트 목록 렌더링

**Files:**
- Modify: `apps/port-scanner/renderer.js`

- [ ] **Step 1: renderer.js 전체 구현**

```javascript
// apps/port-scanner/renderer.js

// ── 상태 ──────────────────────────────────────────
let allPorts = [];
let currentFilter = 'ALL';
let refreshTimer = null;
let refreshInterval = 5000;
let pendingKill = null; // { pid, force, name }

// ── 초기화 ────────────────────────────────────────
window.addEventListener('DOMContentLoaded', async () => {
  const settings = await window.api.getSettings();
  refreshInterval = settings.autoRefreshInterval;

  applyTheme(settings.theme);
  document.getElementById('theme-select').value = settings.theme;
  document.getElementById('refresh-interval').value = String(refreshInterval);

  setupEventListeners();
  await loadPorts();
  startAutoRefresh();
});

// ── 이벤트 리스너 ─────────────────────────────────
function setupEventListeners() {
  document.getElementById('btn-refresh').addEventListener('click', loadPorts);

  document.getElementById('refresh-interval').addEventListener('change', async (e) => {
    refreshInterval = parseInt(e.target.value);
    await window.api.setSettings({ theme: document.getElementById('theme-select').value, autoRefreshInterval: refreshInterval });
    startAutoRefresh();
  });

  document.getElementById('theme-select').addEventListener('change', async (e) => {
    applyTheme(e.target.value);
    await window.api.setSettings({ theme: e.target.value, autoRefreshInterval: refreshInterval });
  });

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      renderPortList();
    });
  });

  document.getElementById('btn-cancel').addEventListener('click', () => {
    pendingKill = null;
    document.getElementById('dialog-overlay').classList.add('hidden');
  });

  document.getElementById('btn-confirm').addEventListener('click', async () => {
    document.getElementById('dialog-overlay').classList.add('hidden');
    if (!pendingKill) return;
    try {
      await window.api.killProcess(pendingKill.pid, pendingKill.force);
    } catch (e) {
      alert(`종료 실패: ${e.message}`);
    }
    pendingKill = null;
    await loadPorts();
  });
}

// ── 포트 로드 ─────────────────────────────────────
async function loadPorts() {
  allPorts = await window.api.getPortList();
  renderPortList();
  updateStatusBar();
}

// ── 렌더링 ────────────────────────────────────────
function renderPortList() {
  const list = document.getElementById('port-list');
  const filtered = currentFilter === 'ALL'
    ? allPorts
    : allPorts.filter(p => p.protocol === currentFilter);

  list.innerHTML = filtered.map(p => buildRowHtml(p)).join('');

  // 종료 버튼 이벤트 연결
  list.querySelectorAll('.btn-terminate').forEach(btn => {
    btn.addEventListener('click', () => showKillDialog(
      parseInt(btn.dataset.pid), false, btn.dataset.name
    ));
  });
  list.querySelectorAll('.btn-kill').forEach(btn => {
    btn.addEventListener('click', () => showKillDialog(
      parseInt(btn.dataset.pid), true, btn.dataset.name
    ));
  });

  document.getElementById('port-count').textContent = `총 ${filtered.length}개 포트`;
}

function buildRowHtml(p) {
  const cpuHigh = p.cpu >= 10;
  const cpuClass = cpuHigh ? 'cpu-high' : 'cpu-low';
  const cpuFillClass = cpuHigh ? 'cpu-high-fill' : 'cpu-low-fill';
  const cpuWidth = Math.min(100, Math.round(p.cpu * 5)); // 20% CPU → 100% bar

  const stateClass =
    p.state === 'LISTEN' || p.state === 'LISTENING' ? 'state-listen' :
    p.state === 'ESTABLISHED' ? 'state-established' : 'state-other';

  return `
    <div class="port-row-main">
      <span class="port-num">:${p.port}</span>
      <span>${p.protocol}</span>
      <span class="${stateClass}">${p.state}</span>
      <span>${p.name}</span>
      <span style="opacity:0.6">${p.pid}</span>
      <span class="cpu-bar-wrap">
        <span class="cpu-bar-bg"><span class="cpu-bar-fill ${cpuFillClass}" style="width:${cpuWidth}%"></span></span>
        <span class="${cpuClass}">${p.cpu}%</span>
      </span>
      <span>${p.memory}MB</span>
      <span class="action-buttons">
        <button class="btn-terminate" data-pid="${p.pid}" data-name="${p.name}">일반 종료</button>
        <button class="btn-kill" data-pid="${p.pid}" data-name="${p.name}">강제 종료</button>
      </span>
    </div>`;
}

// ── 자동 새로고침 ──────────────────────────────────
function startAutoRefresh() {
  if (refreshTimer) clearInterval(refreshTimer);
  if (refreshInterval > 0) {
    refreshTimer = setInterval(loadPorts, refreshInterval);
  }
}

// ── 상태바 ────────────────────────────────────────
function updateStatusBar() {
  const now = new Date();
  document.getElementById('last-updated').textContent =
    `마지막 갱신: ${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
}

// ── Kill 다이얼로그 ────────────────────────────────
function showKillDialog(pid, force, name) {
  pendingKill = { pid, force, name };
  const type = force ? '강제 종료' : '일반 종료';
  document.getElementById('dialog-title').textContent = `⚠ 프로세스 ${type}`;
  document.getElementById('dialog-message').textContent =
    `${name} (PID: ${pid}) 를 ${type}하시겠습니까?`;
  document.getElementById('dialog-overlay').classList.remove('hidden');
}

// ── 테마 ──────────────────────────────────────────
function applyTheme(theme) {
  document.getElementById('theme-css').href = `styles/themes/${theme}.css`;
}
```

- [ ] **Step 2: 앱 실행해서 포트 목록 확인**

```bash
cd apps/port-scanner && npm start
```

Expected:
- 포트 목록이 테이블로 표시됨
- 각 행에 포트번호, 프로토콜, 상태, 프로세스명, PID, CPU 바+%, 메모리, 종료 버튼 표시됨
- 하단에 "총 N개 포트", 갱신 시각 표시됨

- [ ] **Step 3: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task7-포트목록렌더링-검증방법.md`

```markdown
# Task 7: 포트 목록 렌더링 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 기대 결과
- 포트 목록이 테이블로 표시됨 (행이 1개 이상)
- 각 행: 포트번호(:80 형식), 프로토콜, 상태, 프로세스명, PID, CPU 바+숫자, 메모리(MB), 종료 버튼 2개
- 하단 상태바에 "총 N개 포트" 및 갱신 시각 표시됨
```

- [ ] **Step 4: Commit**

```bash
git add apps/port-scanner/renderer.js docs/tasks/검증방법/Task7-포트목록렌더링-검증방법.md
git commit -m "feat: implement full port list renderer with all columns"
```

---

## Task 8: 필터 탭

(renderer.js의 setupEventListeners에 이미 구현됨 — Task 7에서 포함)

- [ ] **Step 1: 필터 탭 동작 확인**

앱 실행 후:
1. TCP 탭 클릭 → TCP 포트만 표시되는지 확인
2. UDP 탭 클릭 → UDP 포트만 표시되는지 확인
3. ALL 탭 클릭 → 전체 목록 표시 확인

```bash
cd apps/port-scanner && npm start
```

- [ ] **Step 2: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task8-필터탭-검증방법.md`

```markdown
# Task 8: 필터 탭 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 검증 절차
1. ALL 탭(기본): 전체 포트 표시 확인
2. TCP 탭 클릭: TCP 프로토콜 행만 표시되는지 확인
3. UDP 탭 클릭: UDP 프로토콜 행만 표시되는지 확인
4. ALL 탭 재클릭: 전체 목록 복원 확인

## 기대 결과
- 탭 클릭 시 즉시 필터링됨 (서버 재호출 없음)
- 활성 탭이 시각적으로 강조됨
```

- [ ] **Step 3: Commit**

```bash
git add docs/tasks/검증방법/Task8-필터탭-검증방법.md
git commit -m "docs: add filter tab verification doc"
```

---

## Task 9: 새로고침 컨트롤

(renderer.js에 이미 구현됨 — Task 7에서 포함)

- [ ] **Step 1: 자동 새로고침 동작 확인**

앱 실행 후:
1. 기본 5초 자동 갱신 확인 (상태바 시각 변화 관찰)
2. 간격을 3초로 변경 → 더 빠르게 갱신되는지 확인
3. OFF 선택 → 자동 갱신 중단 확인
4. 수동 새로고침 버튼 클릭 → 즉시 갱신 확인

- [ ] **Step 2: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task9-새로고침컨트롤-검증방법.md`

```markdown
# Task 9: 새로고침 컨트롤 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 검증 절차
1. 앱 실행 후 하단 갱신 시각이 5초마다 업데이트되는지 관찰
2. 새로고침 간격 드롭다운을 3초로 변경 → 3초마다 갱신 확인
3. OFF 선택 → 자동 갱신 중단 (시각 고정) 확인
4. "▶ 새로고침" 버튼 클릭 → 즉시 갱신 확인

## 기대 결과
- 간격 변경이 즉시 반영됨
- OFF 시 자동 갱신 없음, 버튼으로만 수동 갱신 가능
```

- [ ] **Step 3: Commit**

```bash
git add docs/tasks/검증방법/Task9-새로고침컨트롤-검증방법.md
git commit -m "docs: add refresh control verification doc"
```

---

## Task 10: Kill 확인 다이얼로그

(renderer.js에 이미 구현됨 — Task 7에서 포함)

- [ ] **Step 1: Kill 다이얼로그 동작 확인**

앱 실행 후:
1. 아무 행의 "일반 종료" 버튼 클릭 → 확인 다이얼로그 표시 확인
2. 다이얼로그에 프로세스명과 PID 표시 확인
3. "취소" 클릭 → 다이얼로그 닫힘, 프로세스 유지 확인
4. 다시 "강제 종료" 클릭 → 제목에 "강제 종료" 표시 확인

> ⚠ "확인" 버튼은 실제 프로세스를 종료하므로 테스트 시 안전한 프로세스(예: 자체 앱 재실행)만 사용

- [ ] **Step 2: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task10-킬다이얼로그-검증방법.md`

```markdown
# Task 10: Kill 확인 다이얼로그 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 검증 절차
1. 임의 행의 "일반 종료" 버튼 클릭
2. 다이얼로그에 "⚠ 프로세스 일반 종료" 제목 표시 확인
3. 다이얼로그에 프로세스명(PID: N) 텍스트 표시 확인
4. "취소" 클릭 → 다이얼로그 닫힘, 목록 변화 없음 확인
5. 같은 행의 "강제 종료" 클릭 → 제목이 "강제 종료"로 변경됨 확인

## 기대 결과
- 다이얼로그가 오버레이로 표시됨
- 취소 시 아무 동작 없음
- 확인 시 프로세스 종료 후 목록 자동 갱신됨
```

- [ ] **Step 3: Commit**

```bash
git add docs/tasks/검증방법/Task10-킬다이얼로그-검증방법.md
git commit -m "docs: add kill dialog verification doc"
```

---

## Task 11: 테마 시스템

(renderer.js 및 CSS에 이미 구현됨 — Task 6, 7에서 포함)

- [ ] **Step 1: 테마 전환 동작 확인**

앱 실행 후 툴바의 테마 드롭다운에서:
1. Catppuccin 선택 → 보라/파랑 다크 테마 즉시 적용 확인
2. Nord 선택 → 파랑/회색 다크 테마 즉시 적용 확인
3. Light 선택 → 밝은 테마 즉시 적용 확인
4. Dracula 재선택 → 원래 테마 복원 확인
5. 앱 재시작 → 마지막으로 선택한 테마로 시작 확인

- [ ] **Step 2: 검증방법 문서 생성**

파일 위치: `docs/tasks/검증방법/Task11-테마시스템-검증방법.md`

```markdown
# Task 11: 테마 시스템 검증방법

## Windows
```cmd
cd apps\port-scanner && npm start
```

## 검증 절차
1. 테마 드롭다운에서 Catppuccin 선택 → 즉시 테마 변경 확인
2. Nord 선택 → 테마 변경 확인
3. Light 선택 → 밝은 테마 확인
4. 앱 종료 후 재시작 → 마지막 선택 테마로 시작되는지 확인

## 기대 결과
- 테마 선택 즉시 전체 UI 색상 변경
- 앱 재시작 후에도 선택 테마 유지
```

- [ ] **Step 3: 대시보드 최종 업데이트**

`docs/tasks/dashboard.md`의 모든 Task 상태를 ✅ 완료로 업데이트

- [ ] **Step 4: 전체 테스트 실행**

```bash
cd apps/port-scanner && npx jest --no-coverage
```

Expected: scanner, killer, settings 총 11개 테스트 모두 PASS

- [ ] **Step 5: Commit**

```bash
git add docs/tasks/ apps/port-scanner/
git commit -m "feat: complete port scanner app with all features"
```

- [ ] **Step 6: Push**

```bash
git push origin master
```

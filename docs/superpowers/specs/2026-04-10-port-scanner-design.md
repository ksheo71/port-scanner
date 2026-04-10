# Port Scanner 설계 문서

**날짜:** 2026-04-10  
**상태:** 승인됨

---

## 1. 개요

Windows 환경에서 현재 열려 있는 포트를 스캔하고, 해당 포트를 사용 중인 프로세스를 확인하며, 필요 시 프로세스를 종료할 수 있는 Electron 기반 데스크톱 앱.

---

## 2. 아키텍처

### 기술 스택

- **런타임:** Electron (Windows)
- **Main Process:** Node.js — 포트 정보 수집, 프로세스 제어
- **Renderer:** 순수 HTML / CSS / JavaScript (프레임워크 없음)
- **IPC 통신:** Electron contextBridge + ipcMain / ipcRenderer

### 데이터 흐름

```
Renderer (UI)
    │
    │  IPC 채널
    ├─ getPortList()      → Main → PowerShell/netstat 실행 → 파싱 → 반환
    ├─ killProcess(pid, force) → Main → taskkill 실행 → 결과 반환
    └─ getSettings() / setSettings(settings) → Main → 설정 파일 읽기/쓰기
```

### 포트 정보 수집 방식

- `netstat -ano` + PowerShell `Get-Process` 조합으로 포트/프로세스/CPU/메모리 수집
- Main Process에서 주기적으로 또는 요청 시 실행

---

## 3. 기능 요구사항

### 3.1 포트 스캔 및 목록 표시

- 현재 열려 있는 모든 포트를 테이블로 표시
- 각 행에 표시할 정보:
  - 포트 번호
  - 프로토콜 (TCP / UDP)
  - 상태 (LISTEN / ESTABLISHED / TIME_WAIT 등)
  - 프로세스명 (예: nginx.exe)
  - PID
  - CPU 점유율 (% + 바 그래프 시각화)
  - 메모리 사용량 (MB)

### 3.2 프로토콜 필터 탭

- ALL / TCP / UDP 탭으로 목록 필터링

### 3.3 새로고침

- **자동 새로고침:** 사용자 설정 가능한 간격 (기본값 5초, 선택지: 3초 / 5초 / 10초 / 30초 / OFF)
- **수동 새로고침:** 버튼 클릭 시 즉시 갱신
- 하단 상태바에 마지막 갱신 시각 표시

### 3.4 프로세스 종료

- 각 행에 **일반 종료** / **강제 종료** 버튼 제공
  - 일반 종료: `taskkill /PID <pid>`
  - 강제 종료: `taskkill /F /PID <pid>`
- 종료 전 확인 다이얼로그 표시 (프로세스명, PID 포함)
- 종료 후 목록 자동 갱신

### 3.5 테마

- 기본 테마: **Dracula**
- 추가 제공 테마: Catppuccin Mocha, Nord, Light
- 앱 내 설정에서 테마 전환 가능
- 선택한 테마는 로컬 설정 파일에 저장되어 재시작 후에도 유지

---

## 4. 비기능 요구사항

- **플랫폼:** Windows 전용
- **권한:** 일부 포트/프로세스 정보는 관리자 권한 필요 — 권한 부족 시 해당 항목에 표시
- **성능:** 포트 스캔 응답 2초 이내

---

## 5. UI 구성

### 메인 화면 레이아웃

```
┌─────────────────────────────────────────────────────┐
│ ⬡ Port Scanner        새로고침: [5초▼]  [▶ 새로고침] │  ← 타이틀바
├─────────────────────────────────────────────────────┤
│ [ALL] [TCP] [UDP]                                   │  ← 필터 탭
├──────┬──────┬──────────┬──────────┬─────┬─────┬─────┤
│ 포트  │ 프로토│ 상태     │ 프로세스명 │ PID │ CPU │ 메모리│  ← 헤더
├──────┼──────┼──────────┼──────────┼─────┼─────┼─────┤
│ :80  │ TCP  │ LISTEN   │ nginx.exe│1234 │▓░ 0.5%│12MB│
│      │      │          │[일반종료] [강제종료]          │
├──────┼──────┼──────────┼──────────┼─────┼─────┼─────┤
│ :3000│ TCP  │ESTABLISHED│ node.exe│5678 │▓▓▓ 12%│85MB│
│      │      │          │[일반종료] [강제종료]          │
├─────────────────────────────────────────────────────┤
│ 총 12개 포트                    마지막 갱신: 방금 전  │  ← 상태바
└─────────────────────────────────────────────────────┘
```

### Kill 확인 다이얼로그

```
┌──────────────────────────┐
│ ⚠ 프로세스 종료           │
│ nginx.exe (PID: 1234)를  │
│ 종료하시겠습니까?          │
│           [취소]  [확인]  │
└──────────────────────────┘
```

---

## 6. 설정 항목

| 설정 키 | 기본값 | 설명 |
|---|---|---|
| `autoRefreshInterval` | `5000` (ms) | 자동 새로고침 간격, 0이면 OFF |
| `theme` | `dracula` | 선택된 테마 이름 |

설정은 Electron `app.getPath('userData')` 경로의 `settings.json`에 저장.

---

## 7. 파일 구조 (예상)

```
apps/
└── port-scanner/
    ├── main.js          # Electron Main Process
    ├── preload.js       # contextBridge IPC 노출
    ├── index.html       # 메인 UI
    ├── renderer.js      # UI 로직
    ├── styles/
    │   ├── base.css
    │   └── themes/
    │       ├── dracula.css
    │       ├── catppuccin.css
    │       ├── nord.css
    │       └── light.css
    ├── scanner.js       # 포트 스캔 로직 (Main Process)
    └── package.json
```

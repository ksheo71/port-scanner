# Task 05: IPC 브릿지

## 상태
⏳ 대기

## 설명
Main Process와 Renderer 간 IPC 통신을 연결한다.

## 수정 파일
- `apps/port-scanner/main.js` — ipcMain.handle 핸들러 추가

## IPC 채널
- `getPortList` → scanPorts()
- `killProcess` → killProcess(pid, force)
- `getSettings` → settings.get()
- `setSettings` → settings.save(data)

## 완료 조건
- renderer.js에서 `ipcRenderer.invoke('getPortList')` 호출 시 포트 목록 반환
- 창에 "포트 N개 감지됨" 표시 확인

## 관련 요구사항
- FR-01, FR-06, FR-07, FR-10

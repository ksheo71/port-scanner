---
id: FR-10
title: 설정 저장 및 복원
type: functional
---

# FR-10: 설정 저장 및 복원

## 설명
사용자 설정(테마, 자동새로고침 간격)을 로컬 파일에 저장하고 앱 재시작 시 복원한다.

## 조건
- 설정 파일 위치: Electron `app.getPath('userData')/settings.json`
- 저장 항목: `autoRefreshInterval`(ms), `theme`(문자열)
- 파일이 없거나 손상된 경우 기본값(5000ms, dracula)으로 동작한다

## 출처
- 설계문서: docs/superpowers/specs/2026-04-10-port-scanner-design.md

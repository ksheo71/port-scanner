---
id: NFR-01
title: Windows 전용 플랫폼
type: non-functional
---

# NFR-01: Windows 전용 플랫폼

## 설명
앱은 Windows 환경에서만 동작한다.

## 조건
- 포트 스캔에 Windows 전용 명령(netstat, taskkill, PowerShell)을 사용한다
- 빌드 대상은 Windows(x64)만 지원한다

## 출처
- 참조문서: docs/references/참조문서.md

---
id: FR-01
title: 포트 스캔
type: functional
---

# FR-01: 포트 스캔

## 설명
앱 실행 시 현재 Windows 시스템에서 열려 있는 TCP/UDP 포트 전체를 스캔하여 목록을 조회한다.

## 조건
- PowerShell을 통해 netstat 기반으로 포트 정보를 수집한다
- TCP 및 UDP 포트를 모두 포함한다
- 관리자 권한 없이도 조회 가능한 포트는 표시한다
- 스캔 응답은 2초 이내여야 한다

## 출처
- 참조문서: docs/references/참조문서.md
- 설계문서: docs/superpowers/specs/2026-04-10-port-scanner-design.md

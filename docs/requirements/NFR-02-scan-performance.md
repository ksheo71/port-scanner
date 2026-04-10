---
id: NFR-02
title: 스캔 성능
type: non-functional
---

# NFR-02: 스캔 성능

## 설명
포트 스캔 응답이 2초 이내여야 한다.

## 조건
- getPortList IPC 호출 응답 시간 ≤ 2,000ms
- 스캔 중 UI가 블로킹되지 않아야 한다 (비동기 처리)

## 출처
- 설계문서: docs/superpowers/specs/2026-04-10-port-scanner-design.md

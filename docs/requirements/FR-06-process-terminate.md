---
id: FR-06
title: 프로세스 일반 종료
type: functional
---

# FR-06: 프로세스 일반 종료

## 설명
선택한 포트를 사용 중인 프로세스를 일반 종료(graceful terminate)한다.

## 조건
- 각 행에 "일반 종료" 버튼을 제공한다
- 내부적으로 `taskkill /PID <pid>` 명령을 실행한다
- 종료 후 포트 목록을 자동 갱신한다

## 출처
- 참조문서: docs/references/참조문서.md
- 설계문서: docs/superpowers/specs/2026-04-10-port-scanner-design.md

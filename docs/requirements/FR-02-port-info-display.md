---
id: FR-02
title: 포트 정보 표시
type: functional
---

# FR-02: 포트 정보 표시

## 설명
스캔된 각 포트에 대해 상세 정보를 테이블 형태로 표시한다.

## 조건
- 표시 항목: 포트 번호, 프로토콜(TCP/UDP), 상태(LISTEN/ESTABLISHED 등), 프로세스명, PID, CPU 점유율, 메모리 사용량
- CPU 점유율은 숫자(%) 와 바 그래프로 함께 표시한다
- 메모리는 MB 단위로 표시한다
- 권한 부족으로 조회 불가한 프로세스는 'Unknown'으로 표시한다

## 출처
- 참조문서: docs/references/참조문서.md
- 설계문서: docs/superpowers/specs/2026-04-10-port-scanner-design.md

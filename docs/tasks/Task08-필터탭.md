# Task 08: 필터 탭

## 상태
⏳ 대기

## 설명
ALL / TCP / UDP 탭으로 포트 목록을 클라이언트 필터링한다.

## 수정 파일
- `apps/port-scanner/renderer.js` (setupEventListeners에 탭 핸들러)

## 완료 조건
- TCP 탭 클릭 → TCP 포트만 표시
- UDP 탭 클릭 → UDP 포트만 표시
- ALL 탭 → 전체 표시
- 서버 재호출 없이 즉시 필터링

## 관련 요구사항
- FR-03 (프로토콜 필터)

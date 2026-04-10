# Task 04: 설정 매니저

## 상태
⏳ 대기

## 설명
사용자 설정(테마, 자동새로고침 간격)을 로컬 파일에 저장/복원하는 모듈을 구현한다.

## 생성 파일
- `apps/port-scanner/settings.js`
- `apps/port-scanner/settings.test.js`

## 완료 조건
- Jest 단위 테스트 4개 PASS
- 기본값: autoRefreshInterval=5000, theme='dracula'
- 저장 위치: `app.getPath('userData')/settings.json`

## 관련 요구사항
- FR-10 (설정 저장 및 복원)

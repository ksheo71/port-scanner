# Task 03: 프로세스 킬 모듈

## 상태
⏳ 대기

## 설명
taskkill 명령으로 프로세스를 일반/강제 종료하는 Main Process 모듈을 구현한다.

## 생성 파일
- `apps/port-scanner/killer.js`
- `apps/port-scanner/killer.test.js`

## 완료 조건
- Jest 단위 테스트 3개 PASS
- 일반 종료: `taskkill /PID <pid>`
- 강제 종료: `taskkill /F /PID <pid>`

## 관련 요구사항
- FR-06 (프로세스 일반 종료)
- FR-07 (프로세스 강제 종료)

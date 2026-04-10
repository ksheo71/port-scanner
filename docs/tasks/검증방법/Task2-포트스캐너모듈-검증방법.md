# Task 2: 포트 스캐너 모듈 검증방법

## 단위 테스트 (Windows/Linux/Mac 공통)
```bash
cd apps/port-scanner && npx jest scanner.test.js --no-coverage
```

## PowerShell 스크립트 직접 확인 (Windows)
```powershell
powershell -ExecutionPolicy Bypass -File apps\port-scanner\scan-ports.ps1
```

## 기대 결과
- Jest: 4개 테스트 PASS
- PowerShell: JSON 배열 출력 (현재 열린 포트 목록)

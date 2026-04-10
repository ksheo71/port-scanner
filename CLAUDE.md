# 프로젝트명
Electron으로 개발된 포트스캐너 앱

## 프로젝트 개요
- 내 컴퓨터 포트스캐너(windows기반)

## 프로젝트 구조
- /docs/references: 요구사항을 작성하기 위한 참조파일
- /docs/requirements: 분석된 요구사항을 저장한다
- /docs/specs: 요구사항을 바탕으로 결정된 spec을 정리해서 저장한다
- /docs/wireframe: 요구사항을 바탕으로 화면설계서를 작성해서 저장
- /docs/db: DB관련된 문서(ERD, DB테이블명세, DDL)
- /apps: 구현단계에서 생성되는 것들
- /docs/tasks: 기능구현 및 검증 태스크


## 문서작성가이드라인
- 요구사항은 최소단위로 작성
- 요구사항파일은 markdown파일로 작성하고, 파일명 형식은 prefix(FR,NFR) + '-' + number(2자리) + '-' + description 형식으로 파일명을 정한다 
- 요구사항이 변경되면 반드시 관련 파일을 모두 업데이트
- 모든 변경된 사항은 연결된 github에 commit & push 한다(CLAUDE.md도 포함)
- erd작성 시 mermaid 기준으로 작성


## 구현검증
- 구현 시 반드시 검증방법을 제공한다
- 검증방법은 사용자가 수행만 하면 되도록 스크립트나 한줄 명령어로 제공한다(스크립트나 명령어는 window용, linux용, mac용 따로 작성)
- 구현 후 검증방법에 의해 테스트 진행하되, 반드시 모든 테스트를 통과해야 한다
- 구현 시 태스크 목록을 대시보드로 관리하며, 태스크(구현 및 검증) 이 끝나면 상태를 대시보드에 업데이트
- 구현 후 검증방법에 대한 내용을 /docs/tasks/검증방법 디렉토리에 태스크명 + '-' + 검증방법.md로 생성

## 빌드규칙
winCodeSign 추출 시 심볼릭 링크 권한 문제가 있어. ASAR 무결성 검사를 비활성화해서 이 단계를 스킵.


## 기술스펙
- Electron

# github repository
- https://github.com/ksheo71/port-scanner.git

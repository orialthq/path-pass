[![PathPass · 실내 길찾기 원리와 실습](docs/pathpass.png)](https://orialthq.github.io/path-pass/)

**PathPass 실내 길찾기 학습 자료입니다.**  
아이폰으로 복도를 스캔해 3D 지도를 만들고, 그 지도에서 방문객의 위치를 찾아 목적지까지 안내하는 과정을 살펴봅니다.

**[1강부터 시작하기 →](https://orialthq.github.io/path-pass/book/#1)**　·　**[전체 아키텍처 보기 →](https://orialthq.github.io/path-pass/#overview)**

## 32강 학습 자료

각 강의에서 **기본**과 **심화**를 전환할 수 있습니다.  
그림과 실습으로 원리를 익힌 뒤, 심화에서 [픽셀을 3D 좌표로 바꾸는 공식](https://orialthq.github.io/path-pass/book/#3-deep)이 어떻게 나오는지 살펴보세요.

| 강의 | 단원 | 다루는 질문 |
| --- | --- | --- |
| 01–04 | [공간 측정의 기초](https://orialthq.github.io/path-pass/book/#1) | 사진 속 픽셀 하나를 어떻게 3D 좌표로 바꿀까요? |
| 05–10 | [지도와 경로 만들기](https://orialthq.github.io/path-pass/book/#5) | 복도를 스캔한 데이터에서 걸을 수 있는 길을 어떻게 골라낼까요? |
| 11–15 | [내 위치 추적하기](https://orialthq.github.io/path-pass/book/#11) | 카메라와 걸음 수로 지도 위 내 위치를 어떻게 찾을까요? |
| 16–19 | [실시간 길안내](https://orialthq.github.io/path-pass/book/#16) | 길을 잘못 들면 언제 경로를 다시 계산할까요? |
| 20–26 | [지도 품질과 오차 검증](https://orialthq.github.io/path-pass/book/#20) | 앱이 표시한 위치와 실제 위치의 차이를 어떻게 잴까요? |
| 27–32 | [서비스 설계와 현장 실험](https://orialthq.github.io/path-pass/book/#27) | 처음 온 사람도 정확한 입구까지 찾아가는지 어떻게 검증할까요? |

[이어서 공부하기](https://orialthq.github.io/path-pass/book/) · 로그인 없이 이용할 수 있고, 진도와 메모는 사용 중인 브라우저에 저장됩니다.

## 전체 아키텍처

[휴대폰과 서버의 역할](https://orialthq.github.io/path-pass/#system)을 살펴보고, 아래 두 단계에서 어떤 데이터를 주고받는지 확인하세요.

- **[3D 공간 데이터 수집](https://orialthq.github.io/path-pass/#capture)** — 팀이 아이폰으로 측정한 깊이와 촬영 위치를 맞춰 복도와 출입구를 지도에 담습니다.
- **[실내 길찾기](https://orialthq.github.io/path-pass/#navigate)** — 방문객이 카메라로 주변을 비추면 앱이 현재 위치를 찾고 목적지까지 걸어갈 경로를 안내합니다.

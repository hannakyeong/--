# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

## 네이밍 규칙

Figma `/` → CSS `-` 변환. 예: `color/bg/primary` → `--color-bg-primary`

## 색상

### Primitive (원시 색상)

| Figma 변수명     | CSS Property            | 값        | 용도                |
| ---------------- | ----------------------- | --------- | ------------------- |
| primary/50       | --primitive-primary-50  | #e6f1ff   | Primary scale       |
| primary/100      | --primitive-primary-100 | #b1d5ff   | Primary scale       |
| primary/200      | --primitive-primary-200 | #8bc0ff   | Primary scale       |
| primary/300      | --primitive-primary-300 | #55a4ff   | Primary scale       |
| primary/400      | --primitive-primary-400 | #3592ff   | Primary scale       |
| primary/500      | --primitive-primary-500 | #0277ff   | Primary scale       |
| primary/600      | --primitive-primary-600 | #026ce8   | Primary scale       |
| primary/700      | --primitive-primary-700 | #0154b5   | Primary scale       |
| primary/800      | --primitive-primary-800 | #01418c   | Primary scale       |
| primary/900      | --primitive-primary-900 | #01326b   | Primary scale       |
| yellow/50        | --primitive-yellow-50   | #fdf2e9   | Yellow/Orange scale |
| yellow/100       | --primitive-yellow-100  | #f9d6bc   | Yellow/Orange scale |
| yellow/200       | --primitive-yellow-200  | #f7c29c   | Yellow/Orange scale |
| yellow/300       | --primitive-yellow-300  | #f3a66e   | Yellow/Orange scale |
| yellow/400       | --primitive-yellow-400  | #f19552   | Yellow/Orange scale |
| yellow/500       | --primitive-yellow-500  | #ed7a27   | Yellow/Orange scale |
| yellow/600       | --primitive-yellow-600  | #d86f23   | Yellow/Orange scale |
| yellow/700       | --primitive-yellow-700  | #a8571c   | Yellow/Orange scale |
| yellow/800       | --primitive-yellow-800  | #824315   | Yellow/Orange scale |
| yellow/900       | --primitive-yellow-900  | #643310   | Yellow/Orange scale |
| blue/50          | --primitive-blue-50     | #e6fbfb   | Blue/Teal scale     |
| blue/100         | --primitive-blue-100    | #b0f4f1   | Blue/Teal scale     |
| blue/200         | --primitive-blue-200    | #8aeeeb   | Blue/Teal scale     |
| blue/300         | --primitive-blue-300    | #54e7e2   | Blue/Teal scale     |
| blue/400         | --primitive-blue-400    | #33e2dc   | Blue/Teal scale     |
| blue/500         | --primitive-blue-500    | #00dbd3   | Blue/Teal scale     |
| blue/600         | --primitive-blue-600    | #00c7c0   | Blue/Teal scale     |
| blue/700         | --primitive-blue-700    | #009b96   | Blue/Teal scale     |
| blue/800         | --primitive-blue-800    | #007874   | Blue/Teal scale     |
| blue/900         | --primitive-blue-900    | #005c59   | Blue/Teal scale     |
| green/50         | --primitive-green-50    | #eafbf2   | Green scale         |
| green/100        | --primitive-green-100   | #bef3d6   | Green scale         |
| green/200        | --primitive-green-200   | #9eedc3   | Green scale         |
| green/300        | --primitive-green-300   | #72e4a7   | Green scale         |
| green/400        | --primitive-green-400   | #56df96   | Green scale         |
| green/500        | --primitive-green-500   | #2cd77c   | Green scale         |
| green/600        | --primitive-green-600   | #28c471   | Green scale         |
| green/700        | --primitive-green-700   | #1f9958   | Green scale         |
| green/800        | --primitive-green-800   | #187644   | Green scale         |
| green/900        | --primitive-green-900   | #125a34   | Green scale         |
| grey/50          | --primitive-grey-50     | #f9f9f9   | Grey scale          |
| grey/100         | --primitive-grey-100    | #f2f2f2   | Grey scale          |
| grey/200         | --primitive-grey-200    | #dddddd   | Grey scale          |
| grey/300         | --primitive-grey-300    | #bbbbbb   | Grey scale          |
| grey/400         | --primitive-grey-400    | #999999   | Grey scale          |
| grey/500         | --primitive-grey-500    | #888888   | Grey scale          |
| grey/600         | --primitive-grey-600    | #666666   | Grey scale          |
| grey/700         | --primitive-grey-700    | #505050   | Grey scale          |
| grey/800         | --primitive-grey-800    | #333333   | Grey scale          |
| grey/900         | --primitive-grey-900    | #1a1a1a   | Grey scale          |
| white/White 100% | --primitive-white-100   | #ffffff   | White alpha         |
| white/White 90%  | --primitive-white-90    | #ffffffe5 | White alpha         |
| white/White 80%  | --primitive-white-80    | #ffffffcc | White alpha         |
| white/White 70%  | --primitive-white-70    | #ffffffb2 | White alpha         |
| white/White 60%  | --primitive-white-60    | #ffffff99 | White alpha         |
| white/White 50%  | --primitive-white-50    | #ffffff80 | White alpha         |
| white/White 40%  | --primitive-white-40    | #ffffff66 | White alpha         |
| white/White 30%  | --primitive-white-30    | #ffffff4d | White alpha         |
| white/White 20%  | --primitive-white-20    | #ffffff33 | White alpha         |
| white/White 10%  | --primitive-white-10    | #ffffff1a | White alpha         |
| black/Black 100% | --primitive-black-100   | #000000   | Black alpha         |
| black/Black 90%  | --primitive-black-90    | #000000e5 | Black alpha         |
| black/Black 80%  | --primitive-black-80    | #000000cc | Black alpha         |
| black/Black 70%  | --primitive-black-70    | #000000b2 | Black alpha         |
| black/Black 60%  | --primitive-black-60    | #00000099 | Black alpha         |
| black/Black 50%  | --primitive-black-50    | #00000080 | Black alpha         |
| black/Black 40%  | --primitive-black-40    | #00000066 | Black alpha         |
| black/Black 30%  | --primitive-black-30    | #0000004d | Black alpha         |
| black/Black 20%  | --primitive-black-20    | #00000033 | Black alpha         |
| black/Black 10%  | --primitive-black-10    | #0000001a | Black alpha         |

### Semantic (의미 색상)

| Figma 변수명             | CSS Property                     | 값                           | 용도          |
| ------------------------ | -------------------------------- | ---------------------------- | ------------- |
| text/primary             | --color-text-primary             | var(--primitive-grey-900)    | 주요 텍스트   |
| text/secondary           | --color-text-secondary           | var(--primitive-grey-600)    | 보조 텍스트   |
| text/grey                | --color-text-grey                | var(--primitive-grey-400)    | 비활성 텍스트 |
| text/inverse             | --color-text-inverse             | var(--primitive-white-100)   | 반전 텍스트   |
| text/recommend           | --color-text-recommend           | var(--primitive-blue-500)    | 추천 텍스트   |
| text/footer link         | --color-text-footer-link         | var(--primitive-white-60)    | 푸터 링크     |
| text/footer caption      | --color-text-footer-caption      | var(--primitive-white-50)    | 푸터 캡션     |
| background/white         | --color-background-white         | var(--primitive-white-100)   | 흰색 배경     |
| background/grey          | --color-background-grey          | var(--primitive-grey-50)     | 회색 배경     |
| background/active        | --color-background-active        | var(--primitive-primary-500) | 활성 배경     |
| background/pressed       | --color-background-pressed       | var(--primitive-primary-700) | 눌림 배경     |
| background/recommend     | --color-background-recommend     | var(--primitive-blue-500)    | 추천 배경     |
| background/pick          | --color-background-pick          | var(--primitive-yellow-500)  | Pick 배경     |
| background/update        | --color-background-update        | var(--primitive-green-500)   | Update 배경   |
| background/primary btn   | --color-background-primary-btn   | var(--primitive-grey-900)    | 주요 버튼     |
| background/secondary btn | --color-background-secondary-btn | var(--primitive-grey-700)    | 보조 버튼     |
| background/footer        | --color-background-footer        | var(--primitive-grey-800)    | 푸터 배경     |
| background/divider       | --color-background-divider       | var(--primitive-white-20)    | 디바이더      |
| background/pagenation    | --color-background-pagenation    | var(--primitive-white-10)    | 페이지네이션  |
| border/primary           | --color-border-primary           | var(--primitive-grey-900)    | 주요 보더     |
| border/secondary         | --color-border-secondary         | var(--primitive-grey-300)    | 보조 보더     |
| border/focus             | --color-border-focus             | var(--primitive-primary-600) | 포커스 보더   |
| icon/grey                | --color-icon-grey                | var(--primitive-grey-800)    | 아이콘 회색   |
| icon/light-grey          | --color-icon-light-grey          | var(--primitive-grey-300)    | 아이콘 연회색 |

## 스페이싱

| Figma 변수명            | CSS Property          | 값                                     |
| ----------------------- | --------------------- | -------------------------------------- |
| Spacing/spacing-none    | --spacing-none        | 0px                                    |
| Spacing/spacing-3xs     | --spacing-3xs         | 2px                                    |
| Spacing/spacing-xxs     | --spacing-xxs         | 4px                                    |
| Spacing/spacing-xs      | --spacing-xs          | 8px                                    |
| Spacing/spacing-sm      | --spacing-sm          | 12px                                   |
| Spacing/spacing-md      | --spacing-md          | 16px                                   |
| Spacing/spacing-lg      | --spacing-lg          | 20px                                   |
| Spacing/spacing-xl      | --spacing-xl          | 24px                                   |
| Spacing/spacing-2xl     | --spacing-2xl         | 32px                                   |
| Spacing/spacing-3xl     | --spacing-3xl         | 40px                                   |
| Radius/radius-none      | --radius-none         | 0px                                    |
| Radius/radius-xxs       | --radius-xxs          | 2px                                    |
| Radius/radius-xs        | --radius-xs           | 4px                                    |
| Radius/radius-sm        | --radius-sm           | 8px                                    |
| Radius/radius-md        | --radius-md           | 12px                                   |
| Radius/radius-lg        | --radius-lg           | 16px                                   |
| Radius/radius-xl        | --radius-xl           | 24px                                   |
| font family/font family | --font-family-sans    | 'pretendard', sans-serif               |
| font size/10            | --font-size-10        | 10px                                   |
| font size/11            | --font-size-11        | 11px                                   |
| font size/12            | --font-size-12        | 12px                                   |
| font size/13            | --font-size-13        | 13px                                   |
| font size/14            | --font-size-14        | 14px                                   |
| font size/15            | --font-size-15        | 15px                                   |
| font size/16            | --font-size-16        | 16px                                   |
| font size/18            | --font-size-18        | 18px                                   |
| font size/24            | --font-size-24        | 24px                                   |
| font size/28            | --font-size-28        | 28px                                   |
| line height/14          | --line-height-14      | 14px                                   |
| line height/16          | --line-height-16      | 16px                                   |
| line height/18          | --line-height-18      | 18px                                   |
| line height/20          | --line-height-20      | 20px                                   |
| line height/28          | --line-height-28      | 28px                                   |
| line height/32          | --line-height-32      | 32px                                   |
| font weight/400         | --font-weight-400     | 400                                    |
| font weight/700         | --font-weight-700     | 700                                    |
| Type/H1Headline         | --type-h1-headline-\* | size 28 / weight 700 / lh 32           |
| Type/H2Headline         | --type-h2-headline-\* | size 24 / weight 700 / lh 28           |
| Type/S1Subtitle         | --type-s1-subtitle-\* | size 18 / weight 700 / lh 20           |
| Type/S2Subtitle         | --type-s2-subtitle-\* | size 16 / weight 700 / lh 20           |
| Type/B1Body             | --type-b1-body-\*     | size 15 / weight 700 / lh 18           |
| Type/B2Body             | --type-b2-body-\*     | size 14 / weight 400 / lh 16           |
| Type/B3Body             | --type-b3-body-\*     | size 14 / weight 700 / lh 16           |
| Type/B4Body             | --type-b4-body-\*     | size 13 / weight 700 / lh 16           |
| Type/B5Body             | --type-b5-body-\*     | size 12 / weight 400 / lh 14           |
| Type/C1Caption          | --type-c1-caption-\*  | size 11 / weight 400 / lh 16 / ls -0.3 |
| Type/C2Caption          | --type-c2-caption-\*  | size 10 / weight 400 / lh 16 / ls -0.3 |
| shadow/sm               | --shadow-sm           | 0 0 12px 0 var(--primitive-black-10)   |
| shadow/lg               | --shadow-lg           | 0 8px 24px 0 var(--primitive-black-10) |

## Claude용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--color-*)` 또는 `var(--primitive-*)` 사용
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그
4. Semantic 토큰이 있으면 primitive보다 우선 사용 (예: 텍스트엔 `--color-text-*`)

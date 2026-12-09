# Sound Box Studio

Frog Baby와 함께하는 Elkonin 사운드 박스 웹앱입니다.
단어를 듣고, 소리 하나마다 개구리 칩을 박스에 하나씩 넣고(음소 분절), 이어서 각 소리에 맞는 글자 타일을 넣습니다(음소와 글자 연결).

사이트 주소: https://hyeonhoyu.github.io/Sound-Box-Studio/

## 두 가지 모드

- **Sound Boxes**: 단어를 듣고 소리 수만큼 개구리 칩을 박스에 넣습니다. 칩을 탭하면 다음 빈 박스로 들어가고, 원하는 박스로 끌어다 놓을 수도 있습니다. 칩이 들어갈 때 그 자리의 소리가 들립니다.
- **Letter Boxes**: 같은 단어를 글자 타일로 만듭니다. 정답 타일과 헷갈리기 쉬운 타일 3개가 함께 나옵니다. Check를 누르면 틀린 박스만 흔들리고 트레이로 돌아갑니다.

Sound Boxes에서 맞히면 **Map the letters** 버튼이 나와서 같은 단어로 바로 Letter Boxes를 이어서 할 수 있습니다.

## 단어 세트

2 Sounds, Short Vowels, Digraphs, Blends, Vowel Teams, Bossy R 여섯 세트가 들어 있습니다. 목록은 `words.js`에서 고칠 수 있습니다.

## 선생님 기능 (Teacher 버튼)

1. 한 줄에 한 단어씩 입력합니다. 예: `ship = sh-i-p`
2. 단어만 쓰고 **Suggest sounds**를 누르면 박스 나누기를 자동으로 채워 줍니다. 자동 결과는 꼭 확인하세요. (예: silent e가 들어간 단어는 직접 고쳐야 합니다.)
3. 한 포노그램의 두 번째, 세 번째 소리는 `:2`, `:3`으로 씁니다. 예: `is = i-s:2` (s의 /z/ 소리)
4. **Copy student link**를 누르면 그 단어 목록이 담긴 링크가 복사됩니다. Canvas에 붙여 넣으면 학생은 링크만 열면 바로 그 목록으로 연습합니다.

## Settings

- 단어 읽기 목소리와 속도
- 칩이 들어갈 때 소리 들려주기 (켜고 끄기)
- Challenge mode: 항상 박스 5개를 보여 주고 학생이 소리 개수를 스스로 판단
- Sound Boxes에서 글자 보여 주기
- 새 단어 자동 재생

## 소리 파일

- 각 소리(음소)는 Phonogram Studio에서 만든 AI 음성 파일(`audio/pack.json`)을 그대로 씁니다.
- 같은 브라우저의 Phonogram Studio에서 선생님이 직접 녹음한 소리가 있으면 그 녹음이 먼저 재생됩니다. (읽기만 하고 수정하지 않습니다.)
- 단어 전체는 Phonogram Studio 키워드 음성이 있으면 그것을, 없으면 브라우저 음성을 씁니다.

## 폴더 구성

```
index.html         앱 본체
words.js           단어 세트
data.js            포노그램 목록 (Phonogram Studio와 같은 파일)
audio/pack.json    AI 음성 파일 묶음
assets/            Frog Baby 이미지
favicon.ico, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest
```

## GitHub Pages 켜기

저장소의 Settings > Pages에서 Source를 "Deploy from a branch", Branch를 `main` / `(root)`로 고르고 Save를 누르면 몇 분 뒤 위 주소에서 열립니다.

Made by Dr. Henry Yu, Teachers College, Ball State University.

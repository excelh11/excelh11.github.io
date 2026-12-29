/* 친구 대화 — 릴리(Lily)와 나누는 하루 3분 영어 수다 데이터
   - SR 3.3~4.5 수준의 짧고 따뜻한 문장 (영어 + 한국어 뜻 쌍)
   - 주제마다: opener(첫 질문) → stages[0..n-1](앨리스의 대답에 키워드로 갈라지는 여러 갈래 대답) → free(자유 대화)
   - keys 는 앨리스가 말하거나 입력한 문장에서 찾을 낱말(소문자, 띄어쓰기 가능)
   - chips: 앨리스가 눌러서 바로 쓸 수 있는 문장 시작 칩 (끝이 ... 이면 입력창에 채워 주고, 아니면 바로 보내요) */
(function () {
  window.LILY_CHAT = {
    name: "Lily",
    ko: "릴리",
    emoji: "🌷",
    intro: "Hi, Alice! I'm Lily. 😊",
    introKo: "안녕, 앨리스! 나는 릴리야.",
    introQuestion: "What do you want to talk about today? Pick a topic below! 👇",
    introQuestionKo: "오늘은 무슨 이야기를 해 볼까? 아래에서 주제를 골라 봐!",
    /* v18: 말이 조금 빠르다는 피드백 → 기본 속도를 더 천천히(0.75 → 0.65)로 낮춤 */
    rates: [
      { key: "slowest", ko: "아주 천천히", en: "very slow", rate: 0.5 },
      { key: "slow", ko: "천천히", en: "slow", rate: 0.65 },
      { key: "normal", ko: "보통", en: "normal", rate: 0.8 }
    ],
    defaultRate: "slow",

    /* v18: 한국어로 "~가 영어로 뭐야?" 하고 묻는 낱말 → 영어 낱말 (아이들이 자주 묻는 낱말 보강).
       내장 단어장(words*.js)의 한국어 뜻에서 찾을 수 없는 낱말만 여기에 더했고,
       내장 단어장에 이미 있는 뜻(고양이·그림·노래 등)은 같은 영어로 합쳐집니다. */
    koExtras: {
      /* 음식 */
      "초콜릿": "chocolate", "초콜레이트": "chocolate", "초코": "chocolate", "도넛": "donut",
      "라면": "ramen", "김치": "kimchi", "만두": "dumpling", "김밥": "gimbap", "떡볶이": "tteokbokki",
      "핫도그": "hot dog", "치킨": "chicken", "복숭아": "peach", "체리": "cherry", "레몬": "lemon",
      "파인애플": "pineapple", "망고": "mango", "키위": "kiwi", "옥수수": "corn", "감자": "potato",
      "토마토": "tomato", "당근": "carrot", "양파": "onion", "오이": "cucumber", "고구마": "sweet potato",
      "호박": "pumpkin", "브로콜리": "broccoli", "버섯": "mushroom",
      /* 색 */
      "빨강": "red", "빨간색": "red", "파랑": "blue", "파란색": "blue", "노랑": "yellow", "노란색": "yellow",
      "초록": "green", "초록색": "green", "하양": "white", "하얀색": "white", "검정": "black", "검은색": "black",
      "핑크": "pink", "분홍": "pink", "분홍색": "pink", "보라": "purple", "보라색": "purple",
      "주황": "orange", "주황색": "orange", "갈색": "brown", "회색": "gray",
      /* 동물 */
      "강아지": "puppy", "멍멍이": "dog", "야옹이": "cat", "냥이": "cat", "다람쥐": "squirrel",
      "햄스터": "hamster", "고슴도치": "hedgehog", "병아리": "chick", "송아지": "calf", "새끼고양이": "kitten",
      /* 가족 */
      "이모": "aunt", "삼촌": "uncle", "사촌": "cousin", "조카": "nephew", "쌍둥이": "twins",
      /* 학교 */
      "수학": "math", "과학": "science", "체육": "P.E.", "급식": "school lunch", "국어": "Korean",
      "사회": "social studies", "학원": "academy", "유치원": "kindergarten", "필통": "pencil case",
      "공책": "notebook", "칠판": "blackboard", "분필": "chalk",
      /* 취미·운동·악기 */
      "축구": "soccer", "농구": "basketball", "야구": "baseball", "배구": "volleyball", "피아노": "piano",
      "바이올린": "violin", "기타": "guitar", "드럼": "drum", "만화": "comic", "그리기": "drawing",
      "만들기": "craft", "블록": "blocks", "퍼즐": "puzzle", "태권도": "taekwondo",
      /* 날씨·자연 */
      "안개": "fog", "천둥": "thunder", "번개": "lightning", "폭풍": "storm", "태풍": "typhoon",
      "우산": "umbrella", "단풍": "autumn leaves", "벚꽃": "cherry blossom",
      /* 옷 */
      "티셔츠": "T-shirt", "청바지": "jeans", "운동화": "sneakers", "장갑": "gloves", "스카프": "scarf",
      "목도리": "scarf", "장화": "boots", "점퍼": "jacket", "패딩": "padded jacket",
      /* 기분 */
      "졸린": "sleepy", "심심한": "bored", "부끄러운": "shy", "외로운": "lonely", "설레는": "excited",
      "즐거운": "happy", "배고파": "hungry", "배불러": "full",
      /* 직업 */
      "소방관": "firefighter", "경찰관": "police officer", "경찰": "police", "과학자": "scientist",
      "엔지니어": "engineer", "우주비행사": "astronaut", "치과의사": "dentist", "수의사": "vet",
      "미용사": "hairdresser", "제빵사": "baker",
      /* 물건·도구 */
      "태블릿": "tablet", "휴대폰": "phone", "스마트폰": "smartphone", "레고": "Lego",
      /* 움직임·동작 */
      "뛰다": "run", "걷다": "walk", "먹다": "eat", "자다": "sleep", "웃다": "laugh", "울다": "cry",
      "읽다": "read", "쓰다": "write", "그리다": "draw", "노래하다": "sing", "춤추다": "dance",
      "수영하다": "swim", "놀다": "play", "공부하다": "study"
    },

    noTopicReplies: [
      { say: "Ooh, cool! Tell me more! You can also pick a topic below. 👇", sayKo: "오, 멋지다! 더 말해 줘! 아래에서 주제를 골라도 좋아." },
      { say: "I like that! What else? You can pick a topic below, too. 👇", sayKo: "좋은데! 또 뭐가 있어? 아래에서 주제를 골라도 돼." },
      { say: "Really? That sounds fun! Let's talk about it. Pick a topic below! 👇", sayKo: "정말? 재밌겠다! 아래에서 주제를 골라서 이야기해 보자!" }
    ],

    globalRules: [
      { keys: ["how are you"], say: "I'm great, thank you! How are you?", sayKo: "나는 아주 좋아, 고마워! 너는 어때?" },
      { keys: ["your name", "who are you"], say: "My name is Lily! I'm eight years old, just like you. 🌷", sayKo: "내 이름은 릴리야! 나는 너처럼 여덟 살이야." },
      { keys: ["how old are you"], say: "I'm eight years old, just like you! 🎂", sayKo: "나도 너처럼 여덟 살이야!" },
      { keys: ["favorite"], say: "Hmm, good question! I love pink, pizza, and dogs! What about you?", sayKo: "음, 좋은 질문이야! 나는 분홍색, 피자, 강아지를 좋아해! 너는?" },
      { keys: ["dog", "dogs", "puppy", "puppies"], say: "Aww, I love dogs! 🐶 Dogs are so cute and friendly!", sayKo: "와, 나도 강아지 정말 좋아해! 강아지는 너무 귀엽고 다정해!" },
      { keys: ["cat", "cats", "kitten", "kittens"], say: "Meow! I love cats too! 🐱 Cats are so soft!", sayKo: "야옹! 나도 고양이 좋아해! 고양이는 정말 부드러워!" },
      { keys: ["pizza"], say: "Mmm, pizza! 🍕 I love cheese pizza!", sayKo: "음, 피자! 나는 치즈 피자를 좋아해!" },
      { keys: ["ice cream"], say: "Ice cream is the best! 🍦 I love chocolate ice cream!", sayKo: "아이스크림은 최고야! 나는 초콜릿 아이스크림을 좋아해!" },
      { keys: ["robot", "robots"], say: "Wow, robots! 🤖 That is so cool!", sayKo: "와, 로봇! 정말 멋지다!" },
      { keys: ["friend", "friends"], say: "Friends are the best! 💛 I'm happy to be your friend!", sayKo: "친구가 제일 좋지! 나는 네 친구라서 정말 기뻐!" },
      { keys: ["birthday"], say: "Happy birthday! 🎂 I love birthday parties!", sayKo: "생일 축하해! 나는 생일 파티를 정말 좋아해!" },
      { keys: ["christmas"], say: "Christmas is so fun! 🎄 I love presents!", sayKo: "크리스마스는 정말 신나! 나는 선물이 좋아!" },
      { keys: ["soccer", "football"], say: "Soccer is so fun! ⚽ I like to run fast!", sayKo: "축구는 정말 재밌어! 나는 빨리 달리는 걸 좋아해!" },
      { keys: ["music", "song", "songs"], say: "Music makes me happy! 🎵 I love to sing!", sayKo: "음악은 나를 행복하게 해! 나는 노래 부르는 걸 좋아해!" },
      { keys: ["book", "books", "story", "stories"], say: "Books are wonderful! 📚 I love stories!", sayKo: "책은 정말 멋져! 나는 이야기를 좋아해!" },
      { keys: ["game", "games"], say: "Games are so fun! 🎮 I like to play games too!", sayKo: "게임은 정말 재밌지! 나도 게임하는 걸 좋아해!" },
      { keys: ["happy"], say: "Yay! I'm happy when you are happy! 😊", sayKo: "와! 네가 행복하면 나도 행복해!" },
      { keys: ["sad", "cry"], say: "Oh, don't be sad. I'm here with you. 🤗", sayKo: "아, 슬퍼하지 마. 나는 네 옆에 있어 줄게." },
      { keys: ["tired", "sleepy"], say: "Aw, are you tired? You can rest a little! 😴", sayKo: "어, 피곤해? 조금 쉬어도 좋아!" },
      { keys: ["thank", "thanks"], say: "You're welcome, Alice! 💕", sayKo: "천만에, 앨리스!" }
    ],

    topics: [
      /* ------------------------------------------------------- 1. 학교 */
      {
        id: "school", emoji: "🏫", title: "오늘 학교 어땠어?", en: "School day",
        triggers: ["school", "teacher", "class", "classroom", "math", "english", "science", "art", "music", "lunch", "recess"],
        opener: "Hi, Alice! How was school today?",
        openerKo: "안녕, 앨리스! 오늘 학교는 어땠어?",
        chips: ["It was fun!", "It was good.", "It was a little hard."],
        stages: [
          {
            chips: ["The best part was...", "I played with my friends.", "We had art class.", "We had P.E. class."],
            rules: [
              { keys: ["fun", "great", "good", "happy", "awesome", "cool", "best", "liked", "love"], say: "Yay! I'm so happy you had a good day! What was the best part?", sayKo: "와! 좋은 하루였구나, 정말 다행이야! 제일 좋았던 건 뭐였어?" },
              { keys: ["tired", "hard", "boring", "sad", "bad", "angry", "busy", "sleepy"], say: "Oh no, I'm sorry. Some days are like that. What made it hard?", sayKo: "어머, 안됐다… 가끔 그런 날도 있어. 어떤 점이 힘들었어?" },
              { keys: ["learned", "learn", "studied", "study", "math", "science", "class"], say: "Ooh, you learned something new! I love learning. What did you learn?", sayKo: "와, 새로운 걸 배웠구나! 나는 배우는 걸 정말 좋아해. 무엇을 배웠어?" },
              { keys: ["friend", "friends", "played", "play", "soccer", "sport", "game", "recess"], say: "Friends and games are the best! Who did you play with?", sayKo: "친구랑 노는 게 제일 재밌지! 누구랑 놀았어?" }
            ],
            fallback: [
              { say: "Oh, I see! I want to hear more. What was the best part of your day?", sayKo: "아, 그렇구나! 더 듣고 싶어. 오늘 제일 좋았던 건 뭐였어?" },
              { say: "Thanks for telling me! What did you like most today?", sayKo: "말해 줘서 고마워! 오늘 가장 좋았던 건 뭐야?" }
            ]
          },
          {
            chips: ["It was easy!", "It was a little hard.", "It was really fun!", "I drew a picture."],
            rules: [
              { keys: ["art", "draw", "drew", "drawing", "paint", "painting", "picture", "color", "colors"], say: "Art class! I love drawing too. What did you draw?", sayKo: "미술 시간! 나도 그림 그리기 정말 좋아해. 무슨 그림을 그렸어?" },
              { keys: ["music", "sing", "sang", "song", "dance", "danced"], say: "Music is so fun! Do you like to sing?", sayKo: "음악은 정말 재밌지! 노래 부르는 거 좋아해?" },
              { keys: ["pe", "sport", "soccer", "basketball", "run", "ran", "game", "played", "play"], say: "Playing games is the best! Did you win?", sayKo: "게임하는 게 최고지! 이겼어?" },
              { keys: ["lunch", "ate", "eat", "food", "snack", "pizza", "rice"], say: "Yum! Lunch time is my favorite too. What did you eat?", sayKo: "냠! 점심시간은 나도 제일 좋아. 뭐 먹었어?" },
              { keys: ["friend", "friends", "played"], say: "Friends make school fun! What do you like to play together?", sayKo: "친구들이 학교를 즐겁게 해 주지! 같이 뭐 하는 걸 좋아해?" },
              { keys: ["read", "book", "story", "library"], say: "Books are wonderful! What book did you read?", sayKo: "책은 정말 멋지지! 무슨 책을 읽었어?" },
              { keys: ["math", "english", "science", "class", "learned"], say: "Cool! Was it easy or hard?", sayKo: "멋지다! 쉬웠어, 어려웠어?" }
            ],
            fallback: [
              { say: "That sounds nice! Tell me more about it. Was it fun?", sayKo: "좋은데! 더 이야기해 줘. 재밌었어?" },
              { say: "Wow, cool! I want to know more. Did you like it?", sayKo: "와, 멋지다! 더 알고 싶어. 좋았어?" }
            ]
          },
          {
            chips: ["Yes, I loved it!", "It was a little hard.", "I want to do it again!"],
            rules: [
              { keys: ["yes", "loved", "fun", "good", "great", "again", "like", "liked"], say: "I'm so glad! You are a great student. What will you do after school today?", sayKo: "정말 다행이야! 너는 훌륭한 학생이야. 오늘 방과 후에는 뭐 할 거야?" },
              { keys: ["hard", "difficult", "no", "boring", "tired"], say: "That's okay! Hard things get easier when we practice. What will you do next time?", sayKo: "괜찮아! 어려운 것도 연습하면 쉬워져. 다음에는 어떻게 해 볼까?" },
              { keys: ["teacher", "kind", "funny", "nice"], say: "Your teacher sounds nice! I like kind teachers. Do you want to talk about another topic?", sayKo: "선생님이 좋은 분이구나! 나는 친절한 선생님이 좋아. 다른 주제로 이야기해 볼까?" }
            ],
            fallback: [
              { say: "I love talking with you, Alice! Do you want to try a new topic? Pick one below! 👇", sayKo: "앨리스랑 이야기하는 게 정말 즐거워! 새 주제를 골라 볼까? 아래에서 골라 봐!" }
            ]
          }
        ],
        free: {
          chips: ["That was fun!", "Can we talk about something else?", "I have one more story!"],
          rules: [
            { keys: ["yes", "sure", "ok", "okay"], say: "Yay! Pick a topic below and let's talk! 👇", sayKo: "좋아! 아래에서 주제를 골라서 이야기하자!" },
            { keys: ["no", "bye", "later"], say: "Okay! It was so nice talking with you, Alice. See you later! 👋", sayKo: "알겠어! 앨리스랑 이야기해서 정말 좋았어. 나중에 또 보자!" },
            { keys: ["story", "one more"], say: "Ooh, yes! Tell me your story! I'm listening. 😊", sayKo: "와, 좋아! 네 이야기 들려줘! 잘 듣고 있을게." }
          ],
          fallback: [
            { say: "School is full of fun stories! What else happened today?", sayKo: "학교에는 재밌는 일이 정말 많지! 오늘 또 무슨 일이 있었어?" },
            { say: "I love hearing about your day, Alice! Tell me more. 😊", sayKo: "앨리스의 하루 이야기를 듣는 게 정말 좋아! 더 말해 줘." }
          ]
        }
      },

      /* ------------------------------------------------------- 2. 색과 동물 */
      {
        id: "animals", emoji: "🎨", title: "좋아하는 색과 동물", en: "Colors & animals",
        triggers: ["color", "colors", "red", "blue", "pink", "green", "yellow", "purple", "white", "black", "orange", "animal", "animals", "cat", "dog", "rabbit", "bird", "elephant", "puppy", "kitten", "horse", "fish"],
        opener: "Hi, Alice! I have a question. What is your favorite color?",
        openerKo: "안녕, 앨리스! 궁금한 게 있어. 네가 가장 좋아하는 색은 뭐야?",
        chips: ["My favorite color is pink.", "I like blue.", "I love rainbow colors!"],
        stages: [
          {
            chips: ["Dogs are cute!", "I love cats.", "I like rabbits.", "My favorite animal is a dog."],
            rules: [
              { keys: ["pink", "red", "blue", "green", "yellow", "purple", "white", "black", "orange", "rainbow"], say: "What a pretty color! I love that color too. What is your favorite animal?", sayKo: "정말 예쁜 색이다! 나도 그 색 좋아해. 네가 가장 좋아하는 동물은 뭐야?" },
              { keys: ["dog", "dogs", "puppy", "cat", "cats", "kitten", "rabbit", "bird", "horse", "elephant", "fish"], say: "Ooh, you like animals too! I love animals! What is your favorite animal?", sayKo: "와, 너도 동물을 좋아하는구나! 나도 동물이 정말 좋아! 네가 가장 좋아하는 동물은 뭐야?" },
              { keys: ["don't know", "dont know", "not sure", "many", "all"], say: "That's okay! I love all colors, but I like pink the best! What color do you like a little?", sayKo: "괜찮아! 나는 모든 색이 좋지만 분홍색이 제일 좋아! 조금이라도 좋아하는 색은 뭐야?" }
            ],
            fallback: [
              { say: "Ooh, nice color! I like pink the best. What is your favorite animal?", sayKo: "오, 좋은 색이네! 나는 분홍색이 제일 좋아. 네가 제일 좋아하는 동물은 뭐야?" }
            ]
          },
          {
            chips: ["It is white and small.", "It has long ears.", "It is very cute!", "I like dogs because they are friendly."],
            rules: [
              { keys: ["dog", "dogs", "puppy", "puppies"], say: "Aww, dogs! 🐶 Dogs are so friendly. What does your dog look like?", sayKo: "와, 강아지! 강아지는 정말 다정해. 네 강아지는 어떻게 생겼어?" },
              { keys: ["cat", "cats", "kitten", "kittens"], say: "Meow! Cats are so soft and cute. 🐱 What color is your cat?", sayKo: "야옹! 고양이는 정말 부드럽고 귀여워. 네 고양이는 무슨 색이야?" },
              { keys: ["rabbit", "rabbits", "bunny"], say: "Rabbits are so cute! 🐰 They have long ears. What do they eat?", sayKo: "토끼는 정말 귀여워! 귀가 길지. 토끼는 뭘 먹어?" },
              { keys: ["bird", "birds"], say: "Birds can sing! 🐦 I wish I could fly like a bird!", sayKo: "새는 노래할 수 있어! 나도 새처럼 날고 싶어!" },
              { keys: ["elephant", "elephants"], say: "Elephants are so big and strong! 🐘 Do you like big animals?", sayKo: "코끼리는 정말 크고 힘세! 너는 큰 동물을 좋아해?" },
              { keys: ["horse", "horses"], say: "Horses are so fast! 🐴 I want to ride a horse one day.", sayKo: "말은 정말 빨라! 나는 언젠가 말을 타 보고 싶어." },
              { keys: ["fish"], say: "Fish are so pretty! 🐠 Can you swim like a fish?", sayKo: "물고기는 정말 예뻐! 너는 물고기처럼 헤엄칠 수 있어?" }
            ],
            fallback: [
              { say: "Ooh, what a nice animal! Can you tell me more about it? What does it look like?", sayKo: "오, 멋진 동물이네! 더 말해 줄래? 어떻게 생겼어?" },
              { say: "I love animals too! What is the best thing about your favorite animal?", sayKo: "나도 동물을 정말 좋아해! 네가 좋아하는 동물의 가장 멋진 점은 뭐야?" }
            ]
          },
          {
            chips: ["It is small and cute.", "It is big and fast.", "It can jump very high!"],
            rules: [
              { keys: ["small", "cute", "soft", "little", "fluffy"], say: "Awww, that is so cute! I want to hug it! 🥰 Do you have a pet at home?", sayKo: "와, 정말 귀엽다! 안아 주고 싶어! 집에 키우는 동물이 있어?" },
              { keys: ["big", "fast", "strong", "long", "tall"], say: "Wow, that sounds so cool! I like big and fast animals too. Do you want to talk about another topic?", sayKo: "와, 정말 멋지겠다! 나도 크고 빠른 동물을 좋아해. 다른 주제로 이야기해 볼까?" },
              { keys: ["jump", "run", "swim", "fly", "sing"], say: "Cool! That is a great skill. Do you want to talk about another topic? Pick one below! 👇", sayKo: "멋지다! 정말 대단한 재주야. 다른 주제로 이야기해 볼까? 아래에서 골라 봐!" }
            ],
            fallback: [
              { say: "I love learning about animals! You know so many things, Alice. Do you want to try a new topic? 👇", sayKo: "동물에 대해 배우는 게 정말 즐거워! 앨리스는 아는 게 많구나. 새 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["I have a pet!", "I don't have a pet.", "That was fun!"],
          rules: [
            { keys: ["yes", "i have", "have", "dog", "cat", "fish", "hamster"], say: "Oh, you have a pet! How nice! What is its name?", sayKo: "와, 키우는 동물이 있구나! 정말 좋겠다! 이름이 뭐야?" },
            { keys: ["no", "don't", "do not"], say: "That's okay! You can still love animals. What animal do you want to have one day?", sayKo: "괜찮아! 동물을 좋아하는 마음은 중요하니까. 언젠가 어떤 동물을 키우고 싶어?" }
          ],
          fallback: [
            { say: "Animals are so fun to talk about! What else do you like, Alice?", sayKo: "동물 이야기는 정말 재밌어! 앨리스는 또 뭘 좋아해?" },
            { say: "I love your ideas! Tell me more! 😊", sayKo: "네 생각이 정말 좋아! 더 말해 줘!" }
          ]
        }
      },

      /* ------------------------------------------------------- 3. 음식 */
      {
        id: "food", emoji: "🍕", title: "좋아하는 음식과 간식", en: "Food & snacks",
        triggers: ["food", "pizza", "ice", "cream", "cake", "candy", "chicken", "bread", "soup", "snack", "cookie", "cookies", "fruit", "apple", "banana", "strawberry", "chocolate", "hamburger", "milk", "noodle", "noodles", "rice"],
        opener: "Mmm, I'm hungry! What is your favorite food, Alice?",
        openerKo: "음, 배고파졌어! 앨리스, 네가 가장 좋아하는 음식은 뭐야?",
        chips: ["My favorite food is pizza.", "I love ice cream!", "I like chicken."],
        stages: [
          {
            chips: ["It is sweet.", "It is very delicious!", "I eat it with my family."],
            rules: [
              { keys: ["pizza"], say: "Mmm, pizza! 🍕 I love cheese pizza! What do you like on your pizza?", sayKo: "음, 피자! 나는 치즈 피자를 좋아해! 피자에 뭘 올려 먹는 걸 좋아해?" },
              { keys: ["ice cream", "ice"], say: "Ice cream is the best! 🍦 What flavor do you like?", sayKo: "아이스크림은 최고야! 무슨 맛을 좋아해?" },
              { keys: ["chicken", "fried"], say: "Yum, chicken! 🍗 It is so crispy! Do you like it spicy or not spicy?", sayKo: "냠, 치킨! 정말 바삭하지! 매운 거 좋아해, 안 매운 거 좋아해?" },
              { keys: ["cake", "cookie", "cookies", "candy", "chocolate"], say: "Sweet food is so yummy! 🍰 I love chocolate cake. When do you eat it?", sayKo: "단 음식은 정말 맛있지! 나는 초콜릿 케이크를 좋아해. 언제 먹어?" },
              { keys: ["apple", "banana", "strawberry", "fruit", "milk"], say: "Fruit is healthy and sweet! 🍎 I like strawberries. Which fruit do you like best?", sayKo: "과일은 건강하고 달콤하지! 나는 딸기를 좋아해. 어떤 과일을 제일 좋아해?" },
              { keys: ["bread", "soup", "rice", "noodle", "noodles", "hamburger"], say: "That sounds yummy! 😋 Who makes it for you?", sayKo: "정말 맛있겠다! 누가 만들어 줘?" }
            ],
            fallback: [
              { say: "Ooh, that sounds yummy! What does it taste like?", sayKo: "오, 정말 맛있겠다! 맛이 어때?" },
              { say: "I want to try it! 😋 When do you eat it?", sayKo: "나도 먹어 보고 싶다! 언제 먹어?" }
            ]
          },
          {
            chips: ["My mom makes it.", "I eat it at home.", "I eat it on my birthday.", "It tastes sweet and delicious."],
            rules: [
              { keys: ["mom", "mother", "dad", "father", "grandma", "cook", "cooks", "makes", "make"], say: "You are so lucky! Home food is the best. Can you cook too?", sayKo: "정말 부럽다! 집밥이 제일 맛있지. 너도 요리할 수 있어?" },
              { keys: ["birthday", "party", "weekend", "friday"], say: "That is so special! 🎉 Eating with family is fun. Who do you eat with?", sayKo: "정말 특별하겠다! 가족이랑 먹으면 재밌지. 누구랑 같이 먹어?" },
              { keys: ["home", "school", "restaurant", "lunch", "dinner", "breakfast"], say: "Nice! I like eating there too. What do you drink with it?", sayKo: "좋아! 나도 거기서 먹는 걸 좋아해. 그거 먹을 때 뭐 마셔?" },
              { keys: ["sweet", "delicious", "yummy", "tasty", "good", "spicy", "hot", "cold", "salty"], say: "Mmm, my mouth is watering! 🤤 Is it your favorite snack?", sayKo: "음, 군침이 돌아! 네가 제일 좋아하는 간식이야?" }
            ],
            fallback: [
              { say: "That sounds delicious! Do you want to try a new topic? Pick one below! 👇", sayKo: "정말 맛있겠다! 새 주제를 골라 볼까? 아래에서 골라 봐!" }
            ]
          },
          {
            chips: ["Yes, I can cook!", "I want to cook with you!", "No, I can't cook yet."],
            rules: [
              { keys: ["yes", "can", "cook", "together"], say: "Wow, you can cook?! You are amazing! What can you make?", sayKo: "와, 요리할 수 있어?! 정말 대단하다! 뭘 만들 수 있어?" },
              { keys: ["no", "can't", "cannot", "not yet", "learn"], say: "That's okay! We can learn together one day. What food do you want to make?", sayKo: "괜찮아! 언젠가 같이 배울 수 있어. 어떤 음식을 만들어 보고 싶어?" },
              { keys: ["mom", "dad", "grandma", "family", "together"], say: "Cooking with your family is so fun! What do you want to cook together?", sayKo: "가족과 같이 요리하면 정말 재밌지! 같이 뭘 만들어 보고 싶어?" }
            ],
            fallback: [
              { say: "Talking about food makes me happy! 😋 Do you want to talk about another topic? 👇", sayKo: "음식 이야기를 하니 정말 즐거워! 다른 주제로 이야기해 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["I like snacks!", "That was fun!", "I'm hungry now!"],
          rules: [
            { keys: ["snack", "snacks"], say: "Snacks are so good! What is your favorite snack?", sayKo: "간식은 정말 맛있지! 네가 제일 좋아하는 간식은 뭐야?" },
            { keys: ["hungry"], say: "Haha, me too! Go and eat something yummy! 🍎", sayKo: "하하, 나도 배고파! 맛있는 거 먹고 와!" }
          ],
          fallback: [
            { say: "Yum, I love talking about food! What else do you like to eat?", sayKo: "음, 음식 이야기는 정말 즐거워! 또 뭐 먹는 걸 좋아해?" },
            { say: "That sounds so tasty! Tell me more! 😊", sayKo: "정말 맛있겠다! 더 말해 줘!" }
          ]
        }
      },

      /* ------------------------------------------------------- 4. 취미와 놀이 */
      {
        id: "hobbies", emoji: "🎮", title: "취미와 놀이", en: "Hobbies & games",
        triggers: ["hobby", "hobbies", "game", "games", "soccer", "dance", "dancing", "sing", "singing", "draw", "drawing", "robot", "robots", "lego", "legos", "puzzle", "bike", "bicycle", "swim", "swimming", "play"],
        opener: "What do you like to do for fun, Alice?",
        openerKo: "앨리스, 재밌게 놀 때 뭘 하는 걸 좋아해?",
        chips: ["I like to draw.", "I love playing games.", "I like to ride my bike."],
        stages: [
          {
            chips: ["I do it every day.", "I do it with my friends.", "I do it after school."],
            rules: [
              { keys: ["draw", "drawing", "paint", "painting", "color"], say: "Drawing is so fun! 🎨 I love to draw flowers. What do you like to draw?", sayKo: "그림 그리기는 정말 재밌지! 나는 꽃 그리기를 좋아해. 너는 뭘 그리는 걸 좋아해?" },
              { keys: ["game", "games", "lego", "legos", "puzzle", "block", "blocks"], say: "Games are so fun! 🎮 What is your favorite game?", sayKo: "게임은 정말 재밌지! 네가 제일 좋아하는 게임은 뭐야?" },
              { keys: ["soccer", "basketball", "run", "jump", "ball", "sport", "badminton"], say: "I love sports too! ⚽ Running and jumping are so fun. Who do you play with?", sayKo: "나도 운동을 정말 좋아해! 달리고 뛰는 건 정말 재밌어. 누구랑 같이 해?" },
              { keys: ["sing", "singing", "song", "songs", "dance", "dancing", "music"], say: "Music and dancing are the best! 🎵 I love to sing too. What is your favorite song?", sayKo: "음악과 춤은 최고야! 나도 노래 부르기가 좋아. 네가 제일 좋아하는 노래는 뭐야?" },
              { keys: ["bike", "bicycle", "ride", "riding", "skate", "skating"], say: "Riding a bike is so fun! 🚲 I love to ride fast. Where do you like to ride?", sayKo: "자전거 타기는 정말 재밌어! 나는 빠르게 타는 게 좋아. 어디서 타는 걸 좋아해?" },
              { keys: ["swim", "swimming", "pool"], say: "Swimming is so cool! 🏊 Can you swim fast?", sayKo: "수영은 정말 멋져! 너는 빨리 헤엄칠 수 있어?" },
              { keys: ["robot", "robots", "coding", "computer"], say: "Robots! 🤖 That is awesome! Do you like to make robots?", sayKo: "로봇! 정말 멋지다! 너는 로봇 만드는 걸 좋아해?" },
              { keys: ["read", "reading", "book", "books"], say: "Reading is wonderful! 📚 I love stories too. What do you like to read?", sayKo: "독서는 정말 멋져! 나도 이야기를 좋아해. 어떤 걸 읽는 걸 좋아해?" }
            ],
            fallback: [
              { say: "That sounds so fun! How often do you do it?", sayKo: "정말 재밌겠다! 얼마나 자주 해?" },
              { say: "Cool! I want to try it too. Who do you do it with?", sayKo: "멋지다! 나도 해 보고 싶어. 누구랑 같이 해?" }
            ]
          },
          {
            chips: ["It is really fun!", "It is easy for me.", "It is a little hard.", "I like it because it is exciting!"],
            rules: [
              { keys: ["friends", "friend", "brother", "sister", "mom", "dad", "family", "teacher"], say: "Doing it with family and friends is the best! 💛 Do you want to do it with me too?", sayKo: "가족·친구와 함께하면 최고지! 나랑도 같이 해 볼래?" },
              { keys: ["easy", "fun", "good", "great", "love", "like", "exciting"], say: "Wow, you are good at it! Do you want to be a master one day?", sayKo: "와, 정말 잘하는구나! 언젠가 달인이 되고 싶어?" },
              { keys: ["hard", "difficult", "practice", "learn"], say: "That's okay! Practice makes perfect. Do you practice every day?", sayKo: "괜찮아! 연습하면 잘하게 돼. 매일 연습해?" },
              { keys: ["every day", "usually", "always", "after school", "weekend"], say: "You work hard! I'm proud of you! Do you want to try a new topic? 👇", sayKo: "정말 열심히 하는구나! 네가 자랑스러워! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "I love hearing about your hobby! Do you want to talk about another topic? Pick one below! 👇", sayKo: "네 취미 이야기는 정말 즐거워! 다른 주제로 이야기해 볼까? 아래에서 골라 봐!" }
            ]
          },
          {
            chips: ["Yes, I want to!", "Maybe next time.", "I want to learn a new thing!"],
            rules: [
              { keys: ["yes", "want", "great", "sure", "ok"], say: "Yay! You are a great friend! What new thing do you want to learn?", sayKo: "좋아! 너는 정말 좋은 친구야! 새로 배우고 싶은 게 뭐야?" },
              { keys: ["no", "maybe", "next time", "new"], say: "Okay! Learning new things is always fun. What do you want to try next?", sayKo: "알겠어! 새로운 걸 배우는 건 항상 재밌지. 다음에 뭘 해 보고 싶어?" },
              { keys: ["learn", "coding", "robot", "robots", "piano", "guitar", "art"], say: "Ooh, learning something new is so exciting! What do you want to learn?", sayKo: "와, 새로운 걸 배우는 건 정말 신나! 뭘 배우고 싶어?" }
            ],
            fallback: [
              { say: "You are so fun to talk to, Alice! Do you want to pick a new topic below? 👇", sayKo: "앨리스는 이야기하는 게 정말 재밌어! 아래에서 새 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["Let's play together!", "I want to try something new!", "That was fun!"],
          rules: [
            { keys: ["together", "play"], say: "Yes! I would love to play with you! What should we play?", sayKo: "좋아! 나도 너랑 같이 놀고 싶어! 뭐 하고 놀까?" },
            { keys: ["new", "try"], say: "Ooh, new things are exciting! What do you want to try?", sayKo: "와, 새로운 건 신나지! 뭘 해 보고 싶어?" }
          ],
          fallback: [
            { say: "Playing and having fun is the best! What else do you like, Alice?", sayKo: "놀고 즐거운 게 최고지! 앨리스는 또 뭘 좋아해?" },
            { say: "That sounds like so much fun! Tell me more! 😊", sayKo: "정말 재밌겠다! 더 말해 줘!" }
          ]
        }
      },

      /* ------------------------------------------------------- 5. 주말 계획 */
      {
        id: "weekend", emoji: "🌈", title: "주말 계획", en: "Weekend plans",
        triggers: ["weekend", "saturday", "sunday", "tomorrow", "plan", "plans", "park", "zoo", "movie", "picnic", "camping", "grandma"],
        opener: "I love weekends! What are you going to do this weekend, Alice?",
        openerKo: "나는 주말이 정말 좋아! 앨리스는 이번 주말에 뭐 할 거야?",
        chips: ["I will go to the park.", "I will play with my friends.", "I will stay at home."],
        stages: [
          {
            chips: ["I will go with my mom.", "I will play soccer.", "I will eat delicious food.", "It will be so fun!"],
            rules: [
              { keys: ["park", "outside", "play", "soccer", "bike", "bicycle", "run"], say: "The park is so fun! 🌳 I love to play outside too. What will you play at the park?", sayKo: "공원은 정말 재밌지! 나는 밖에서 노는 걸 좋아해. 공원에서 뭐 하고 놀 거야?" },
              { keys: ["zoo", "animal", "animals", "elephant", "monkey", "tiger"], say: "The zoo! 🦁 I love animals! Which animal do you want to see?", sayKo: "동물원! 나는 동물을 정말 좋아해! 어떤 동물을 보고 싶어?" },
              { keys: ["movie", "cinema", "film", "tv"], say: "I love movies! 🎬 What movie will you watch?", sayKo: "나는 영화를 정말 좋아해! 무슨 영화 볼 거야?" },
              { keys: ["home", "house", "stay", "rest", "book", "read", "game"], say: "Staying at home is cozy! 🏠 What will you do at home?", sayKo: "집에 있는 건 아늑해서 좋지! 집에서 뭐 할 거야?" },
              { keys: ["grandma", "grandmother", "grandpa", "grandfather", "family", "cousin"], say: "Visiting family is so nice! 💛 I love my grandma too. What will you do there?", sayKo: "가족을 만나러 가는 건 정말 좋지! 나도 할머니를 좋아해. 거기서 뭐 할 거야?" },
              { keys: ["picnic", "camping", "beach", "mountain", "travel"], say: "Wow, that sounds like an adventure! 🌈 What will you take with you?", sayKo: "와, 정말 신나는 모험이겠다! 뭘 가지고 갈 거야?" },
              { keys: ["friends", "friend"], say: "Playing with friends is the best! 👫 What will you play together?", sayKo: "친구랑 노는 게 최고지! 같이 뭐 하고 놀 거야?" }
            ],
            fallback: [
              { say: "That sounds so fun! Who will you go with?", sayKo: "정말 재밌겠다! 누구랑 같이 갈 거야?" },
              { say: "I want to come too! 😊 What will you do there?", sayKo: "나도 같이 가고 싶어! 거기서 뭐 할 거야?" }
            ]
          },
          {
            chips: ["It will be sunny.", "I will be happy.", "I will take my dog.", "I will eat ice cream."],
            rules: [
              { keys: ["mom", "mother", "dad", "father", "family", "parents"], say: "Family time is the best! 💛 I love going out with my mom too. Do you want to try a new topic? 👇", sayKo: "가족과 함께하는 시간은 최고지! 나도 엄마랑 나가는 걸 좋아해. 새 주제를 골라 볼까?" },
              { keys: ["friend", "friends", "sister", "brother", "cousin"], say: "That sounds so fun! Friends make everything better. What will you do together?", sayKo: "정말 재밌겠다! 친구가 있으면 모든 게 더 즐거워. 같이 뭐 할 거야?" },
              { keys: ["dog", "dogs", "puppy", "cat", "pet"], say: "Aww, take your pet! 🐶 Pets love to play outside! Do you want to try a new topic? 👇", sayKo: "와, 반려동물이랑 같이 가는구나! 밖에서 노는 걸 좋아할 거야! 새 주제를 골라 볼까?" },
              { keys: ["happy", "sunny", "fun", "good", "great", "excited", "excite"], say: "Yay! I hope you have a wonderful weekend! What will you eat?", sayKo: "와! 멋진 주말 보내길 바라! 뭐 먹을 거야?" },
              { keys: ["ice cream", "pizza", "snack", "food", "cake", "chicken"], say: "Yum! Weekend food is the best! 🍕 Do you want to talk about another topic? 👇", sayKo: "냠! 주말에 먹는 음식은 최고지! 다른 주제로 이야기해 볼까?" }
            ],
            fallback: [
              { say: "That sounds like a perfect weekend! Do you want to pick a new topic below? 👇", sayKo: "완벽한 주말이겠다! 아래에서 새 주제를 골라 볼까?" }
            ]
          },
          {
            chips: ["Yes, please!", "I will have so much fun!", "I can't wait!"],
            rules: [
              { keys: ["yes", "please", "fun", "wait", "excited"], say: "I'm excited for you! Tell me all about it next time! Do you want a new topic? 👇", sayKo: "나도 신나! 다음에 이야기해 줘! 새 주제로 갈까?" },
              { keys: ["no", "okay", "ok"], say: "Okay! Let's talk more. Pick a topic below! 👇", sayKo: "알겠어! 더 이야기하자. 아래에서 주제를 골라 봐!" },
              { keys: ["park", "zoo", "movie", "picnic", "beach", "camping"], say: "That sounds like the best weekend ever! Have so much fun, Alice! Do you want a new topic? 👇", sayKo: "최고의 주말이 되겠다! 정말 재밌게 보내, 앨리스! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "I hope your weekend is full of fun, Alice! Do you want to pick another topic? 👇", sayKo: "앨리스의 주말이 즐거움으로 가득하길 바라! 다른 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["I love weekends!", "What do you do on weekends?", "That was fun!"],
          rules: [
            { keys: ["what do you", "you do", "your weekend"], say: "On weekends, I like to read books and play with my dog! 🐶 What about you?", sayKo: "나는 주말에 책을 읽고 강아지랑 노는 걸 좋아해! 너는?" },
            { keys: ["love", "like", "best"], say: "Weekends are the best! What is your favorite part of the weekend?", sayKo: "주말이 최고지! 주말에서 제일 좋아하는 부분은 뭐야?" }
          ],
          fallback: [
            { say: "Weekends are so exciting! What else will you do, Alice?", sayKo: "주말은 정말 신나지! 앨리스는 또 뭐 할 거야?" },
            { say: "That sounds so fun! I hope it will be a sunny day! ☀️", sayKo: "정말 재밌겠다! 맑은 날이면 좋겠어!" }
          ]
        }
      },

      /* ------------------------------------------------------- 6. 날씨와 계절 */
      {
        id: "weather", emoji: "☀️", title: "날씨와 계절", en: "Weather & seasons",
        triggers: ["weather", "sunny", "rainy", "snowy", "cold", "hot", "warm", "cool", "summer", "winter", "spring", "fall", "autumn", "season", "seasons", "snow", "rain", "wind", "windy", "cloudy"],
        opener: "Look outside! How is the weather today, Alice?",
        openerKo: "밖을 봐! 앨리스, 오늘 날씨는 어때?",
        chips: ["It is sunny!", "It is cold.", "It is rainy."],
        stages: [
          {
            chips: ["I like summer.", "I love winter!", "My favorite season is spring.", "I like fall."],
            rules: [
              { keys: ["sunny", "hot", "warm", "bright", "nice"], say: "I love sunny days! ☀️ We can play outside! What is your favorite season?", sayKo: "나는 맑은 날이 정말 좋아! 밖에서 놀 수 있으니까! 네가 제일 좋아하는 계절은 뭐야?" },
              { keys: ["rainy", "rain", "cloudy", "windy", "wind", "wet", "storm"], say: "Rainy days are cozy! 🌧️ We can read books at home. What is your favorite season?", sayKo: "비 오는 날은 아늑해서 좋지! 집에서 책을 읽을 수 있어. 네가 제일 좋아하는 계절은 뭐야?" },
              { keys: ["snowy", "snow", "cold", "cool", "freezing"], say: "Wow, snow! ❄️ I love to make a snowman! What is your favorite season?", sayKo: "와, 눈! 나는 눈사람 만드는 걸 좋아해! 네가 제일 좋아하는 계절은 뭐야?" }
            ],
            fallback: [
              { say: "Oh, I see! Weather is so interesting. What is your favorite season?", sayKo: "아, 그렇구나! 날씨는 정말 재밌는 주제야. 네가 제일 좋아하는 계절은 뭐야?" }
            ]
          },
          {
            chips: ["I can swim.", "I can play in the snow.", "I can see flowers.", "I can eat ice cream."],
            rules: [
              { keys: ["summer"], say: "Summer is so fun! 🏖️ I love to swim and eat ice cream. What do you like to do in summer?", sayKo: "여름은 정말 재밌지! 나는 수영하고 아이스크림 먹는 걸 좋아해. 여름에 뭘 하고 싶어?" },
              { keys: ["winter"], say: "Winter is beautiful! ⛄ I love snow and hot chocolate. What do you like to do in winter?", sayKo: "겨울은 정말 아름다워! 나는 눈과 따뜻한 초코를 좋아해. 겨울에 뭘 하고 싶어?" },
              { keys: ["spring"], say: "Spring is so pretty! 🌸 Flowers bloom everywhere. What do you like to do in spring?", sayKo: "봄은 정말 예쁘지! 꽃이 어디에나 피어. 봄에 뭘 하고 싶어?" },
              { keys: ["fall", "autumn"], say: "Fall is lovely! 🍂 The leaves are red and yellow. What do you like to do in fall?", sayKo: "가을은 정말 멋지지! 나뭇잎이 빨갛고 노래. 가을에 뭘 하고 싶어?" }
            ],
            fallback: [
              { say: "That season sounds nice! What do you like to do then?", sayKo: "그 계절은 정말 좋겠다! 그때 뭘 하고 싶어?" }
            ]
          },
          {
            chips: ["I like to swim!", "I like to make a snowman.", "I like to see flowers.", "I like to jump in the leaves!"],
            rules: [
              { keys: ["swim", "swimming", "pool", "beach", "ice cream"], say: "Swimming is so cool! 🏊 Do you want to try a new topic? Pick one below! 👇", sayKo: "수영은 정말 멋지지! 새 주제를 골라 볼까? 아래에서 골라 봐!" },
              { keys: ["snow", "snowman", "ski", "skate", "skating"], say: "A snowman! ⛄ That is so fun! Do you want to try a new topic? 👇", sayKo: "눈사람! 정말 재밌겠다! 새 주제를 골라 볼까?" },
              { keys: ["flower", "flowers", "play", "park", "picnic"], say: "How lovely! 🌷 Playing outside is the best. Do you want to try a new topic? 👇", sayKo: "정말 사랑스럽다! 밖에서 노는 게 최고지. 새 주제를 골라 볼까?" },
              { keys: ["leaves", "leaf", "jump"], say: "Jumping in the leaves is so fun! 🍂 Do you want to try a new topic? 👇", sayKo: "나뭇잎 위를 점프하는 건 정말 재밌지! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "Every season has something fun! What else do you like, Alice? 👇", sayKo: "어느 계절에나 재밌는 게 있지! 앨리스는 또 뭘 좋아해?" }
            ]
          }
        ],
        free: {
          chips: ["I love sunny days!", "I like rainy days.", "That was fun!"],
          rules: [
            { keys: ["sunny", "sun"], say: "Sunny days make me happy! ☀️ Don't forget your hat!", sayKo: "맑은 날은 나를 행복하게 해! 모자 챙기는 거 잊지 마!" },
            { keys: ["rain", "rainy"], say: "Rainy days are fun too! 🌧️ You can jump in the puddles!", sayKo: "비 오는 날도 재밌지! 물웅덩이에서 뛰어놀 수 있어!" }
          ],
          fallback: [
            { say: "I love talking about the weather with you! ☀️ What do you want to talk about next?", sayKo: "너랑 날씨 이야기하는 게 정말 좋아! 다음엔 뭘 이야기할까?" },
            { say: "The weather is always changing, just like magic! ✨ Tell me more!", sayKo: "날씨는 마법처럼 항상 변해! 더 말해 줘!" }
          ]
        }
      },

      /* ------------------------------------------------------- 7. 책 */
      {
        id: "books", emoji: "📚", title: "좋아하는 책", en: "Books & stories",
        triggers: ["book", "books", "story", "stories", "read", "reading", "fairy", "tale", "comic", "library", "novel"],
        opener: "I love books! Do you like to read, Alice?",
        openerKo: "나는 책을 정말 좋아해! 앨리스, 책 읽는 거 좋아해?",
        chips: ["Yes, I love to read!", "Yes, I read every day.", "Sometimes I read."],
        stages: [
          {
            chips: ["I like story books.", "I like comics.", "My favorite book is about animals.", "I read with my mom."],
            rules: [
              { keys: ["yes", "love", "like", "every day", "always"], say: "Yay! Reading is like magic! ✨ What is your favorite book?", sayKo: "와! 책 읽기는 마법 같아! 네가 제일 좋아하는 책은 뭐야?" },
              { keys: ["no", "not", "sometimes", "little", "hard"], say: "That's okay! I can tell you a short story one day. What kind of stories do you like?", sayKo: "괜찮아! 언젠가 내가 짧은 이야기를 들려줄게. 어떤 이야기를 좋아해?" },
              { keys: ["mom", "dad", "teacher", "together"], say: "Reading together is so nice! 💛 What do you read together?", sayKo: "같이 읽는 건 정말 좋지! 같이 뭐 읽어?" }
            ],
            fallback: [
              { say: "Books are my favorite thing! What kind of books do you like?", sayKo: "책은 내가 제일 좋아하는 거야! 어떤 책을 좋아해?" }
            ]
          },
          {
            chips: ["It is funny.", "It is about a brave dog.", "It is about a princess.", "It is very exciting!"],
            rules: [
              { keys: ["fairy", "princess", "prince", "castle", "dragon"], say: "Fairy tales are wonderful! 🏰 I love stories about brave princesses! What happens in the story?", sayKo: "동화는 정말 멋지지! 나는 용감한 공주 이야기를 좋아해! 무슨 일이 일어나는 이야기야?" },
              { keys: ["animal", "animals", "dog", "cat", "rabbit", "bear", "fox"], say: "Animal stories are the best! 🐻 I love brave little animals. What is your favorite part?", sayKo: "동물 이야기는 최고야! 나는 용감한 작은 동물을 좋아해. 어느 부분이 제일 좋아?" },
              { keys: ["funny", "laugh", "silly", "joke"], say: "Funny books make us laugh! 😂 Who makes you laugh in the story?", sayKo: "웃긴 책은 우리를 웃게 하지! 이야기에서 누가 제일 웃겨?" },
              { keys: ["comic", "comics", "picture", "robot", "superhero", "space"], say: "Comics and superheroes are so cool! 🦸 I want to fly like a superhero! Who is your favorite character?", sayKo: "만화와 슈퍼히어로는 정말 멋지지! 나는 슈퍼히어로처럼 날고 싶어! 누가 제일 좋아?" }
            ],
            fallback: [
              { say: "That story sounds great! What happens at the end?", sayKo: "그 이야기 정말 재밌겠다! 끝에 무슨 일이 일어나?" },
              { say: "Ooh, I want to read it too! Who is your favorite character?", sayKo: "나도 읽어 보고 싶다! 제일 좋아하는 등장인물은 누구야?" }
            ]
          },
          {
            chips: ["It is exciting!", "It makes me happy.", "I want to read more books!", "I want to be a writer!"],
            rules: [
              { keys: ["exciting", "happy", "fun", "great", "good", "amazing"], say: "I'm so glad you like it! Books give us happy hearts. Do you want to try a new topic? 👇", sayKo: "좋아해서 정말 다행이야! 책은 우리에게 행복한 마음을 줘. 새 주제를 골라 볼까?" },
              { keys: ["more", "writer", "write", "make", "book"], say: "Wow, you want to write a book?! You can do it! What will your story be about?", sayKo: "와, 책을 쓰고 싶다고?! 할 수 있어! 어떤 이야기를 쓸 거야?" },
              { keys: ["funny", "animal", "princess", "magic", "robot", "dinosaur"], say: "That sounds like a wonderful story! I want to read it too! Do you want a new topic? 👇", sayKo: "정말 멋진 이야기 같아! 나도 읽어 보고 싶다! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "I love talking about books with you, Alice! Do you want to pick another topic below? 👇", sayKo: "앨리스랑 책 이야기하는 게 정말 좋아! 아래에서 다른 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["I love reading!", "Can you tell me a story?", "That was fun!"],
          rules: [
            { keys: ["tell", "story", "a story"], say: "Okay! Once upon a time, a little dog found a big red balloon. 🎈 The end! Did you like it?", sayKo: "좋아! 옛날옛날에 작은 강아지가 커다란 빨간 풍선을 찾았대. 끝! 마음에 들었어?" },
            { keys: ["love", "like", "reading"], say: "Reading is the best! What book should I read next?", sayKo: "독서는 최고야! 다음에 무슨 책을 읽으면 좋을까?" }
          ],
          fallback: [
            { say: "Stories are so much fun! What else do you want to talk about, Alice?", sayKo: "이야기는 정말 재밌어! 앨리스는 또 뭘 이야기하고 싶어?" },
            { say: "I love your stories! Tell me more! 📚", sayKo: "네 이야기 정말 좋아! 더 들려줘!" }
          ]
        }
      },

      /* ------------------------------------------------------- 8. 가족 */
      {
        id: "family", emoji: "👨‍👩‍👧", title: "우리 가족", en: "My family",
        triggers: ["family", "mom", "mother", "dad", "father", "sister", "brother", "grandma", "grandpa", "grandmother", "grandfather", "baby", "cousin", "parents"],
        opener: "Tell me about your family, Alice! Who is in your family?",
        openerKo: "앨리스, 네 가족에 대해 알려 줘! 우리 가족은 누가 있어?",
        chips: ["I have a mom, a dad, and a sister.", "I have a brother.", "I live with my mom and dad."],
        stages: [
          {
            chips: ["My mom is kind.", "My dad is funny.", "My sister is cute.", "My brother likes soccer."],
            rules: [
              { keys: ["mom", "mother"], say: "Your mom! 👩 I love my mom too. What is she like?", sayKo: "엄마구나! 나도 엄마를 좋아해. 엄마는 어떤 분이야?" },
              { keys: ["dad", "father"], say: "Your dad! 👨 Dads are so fun. What is he like?", sayKo: "아빠구나! 아빠는 정말 재밌지. 아빠는 어떤 분이야?" },
              { keys: ["sister"], say: "A sister! 👧 I always wanted a sister. What is her name?", sayKo: "언니/누나/여동생이구나! 나는 항상 자매가 있고 싶었어. 이름이 뭐야?" },
              { keys: ["brother"], say: "A brother! 👦 Brothers are fun. What does he like to do?", sayKo: "형/오빠/남동생이구나! 형제는 재밌지. 뭐 하는 걸 좋아해?" },
              { keys: ["grandma", "grandmother", "grandpa", "grandfather"], say: "Grandparents are so sweet! 👵 I love my grandma's cooking! What do you like to do with them?", sayKo: "조부모님은 정말 다정하지! 나는 할머니 음식을 좋아해. 같이 뭐 하는 걸 좋아해?" },
              { keys: ["baby", "cousin"], say: "How sweet! 👶 Families are so special. What do you like to play together?", sayKo: "정말 귀엽다! 가족은 정말 특별하지. 같이 뭐 하고 노는 걸 좋아해?" }
            ],
            fallback: [
              { say: "What a lovely family! 💛 Tell me more about them.", sayKo: "정말 사랑스러운 가족이구나! 더 말해 줘." },
              { say: "I like your family story! Who do you play with at home?", sayKo: "네 가족 이야기 좋아! 집에서 누구랑 놀아?" }
            ]
          },
          {
            chips: ["She likes to cook.", "He likes to play soccer with me.", "We like to read books.", "We like to play games."],
            rules: [
              { keys: ["kind", "nice", "sweet", "love", "caring"], say: "Aww, so kind! Kind people make us happy. What do you like to do together?", sayKo: "와, 정말 친절하시구나! 친절한 사람은 우리를 행복하게 해. 같이 뭐 하는 걸 좋아해?" },
              { keys: ["funny", "laugh", "joke", "silly"], say: "Haha, funny families are the best! 😂 What is the funniest thing they do?", sayKo: "하하, 웃긴 가족이 최고지! 제일 웃긴 게 뭐야?" },
              { keys: ["cook", "cooking", "food", "eat", "bake"], say: "Yum! Cooking together smells so good! 🍳 What is your favorite food they make?", sayKo: "냠! 같이 요리하면 정말 좋은 냄새가 나지! 그분들이 만들어 주는 것 중 제일 좋아하는 음식은 뭐야?" },
              { keys: ["soccer", "baseball", "game", "games", "bike", "play", "park"], say: "Playing together is so fun! ⚽ I love playing with my family too. Who wins the games?", sayKo: "같이 노는 건 정말 재밌지! 나도 가족과 노는 걸 좋아해. 게임은 누가 이겨?" },
              { keys: ["read", "book", "books", "study"], say: "Reading together is so nice! 📚 I love story time. What is your favorite story?", sayKo: "같이 책 읽는 건 정말 좋지! 나는 이야기 시간을 좋아해. 무슨 이야기를 제일 좋아해?" }
            ],
            fallback: [
              { say: "That sounds so nice! Do you want to try a new topic? Pick one below! 👇", sayKo: "정말 좋겠다! 새 주제를 골라 볼까? 아래에서 골라 봐!" }
            ]
          },
          {
            chips: ["I want a dog!", "I have a pet!", "I want a cat!"],
            rules: [
              { keys: ["dog", "dogs", "puppy", "cat", "cats", "pet", "pets", "rabbit", "fish"], say: "Aww, pets are family too! 🐶 Do you have a pet at home?", sayKo: "와, 반려동물도 가족이지! 집에 키우는 동물이 있어?" },
              { keys: ["yes", "have", "no", "want"], say: "Pets are so much fun! What would you name your pet?", sayKo: "반려동물은 정말 재밌어! 동물에게 어떤 이름을 지어 주고 싶어?" },
              { keys: ["mom", "dad", "sister", "brother", "cute", "kind"], say: "Your family sounds so sweet! I hope you have fun together today! Do you want a new topic? 👇", sayKo: "정말 다정한 가족이구나! 오늘도 같이 재밌게 보내! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "I love your family stories, Alice! Do you want to pick a new topic below? 👇", sayKo: "앨리스의 가족 이야기 정말 좋아! 아래에서 새 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["I love my family!", "We play together!", "That was fun!"],
          rules: [
            { keys: ["love", "best"], say: "Family is the best! 💛 I love my family too. What do you say to say thank you?", sayKo: "가족이 최고지! 나도 가족을 좋아해. 고맙다고 어떻게 말해?" },
            { keys: ["play", "together"], say: "Playing with family is so fun! What is your favorite game?", sayKo: "가족과 노는 건 정말 재밌어! 제일 좋아하는 게임은 뭐야?" }
          ],
          fallback: [
            { say: "Families are full of love! Tell me more, Alice. 💛", sayKo: "가족은 사랑으로 가득해! 더 말해 줘, 앨리스." },
            { say: "I love hearing about your family! What else do you do together?", sayKo: "네 가족 이야기 듣는 게 정말 좋아! 또 같이 뭐 해?" }
          ]
        }
      },

      /* ------------------------------------------------------- 9. 꿈 */
      {
        id: "dreams", emoji: "🌟", title: "커서 뭐가 되고 싶어?", en: "Dreams & future",
        triggers: ["dream", "dreams", "future", "doctor", "nurse", "pilot", "artist", "scientist", "singer", "engineer", "police", "vet", "chef", "astronaut", "firefighter", "teacher", "writer", "grow up"],
        opener: "I have a big dream! What do you want to be when you grow up, Alice?",
        openerKo: "나에게 큰 꿈이 있어! 앨리스는 커서 뭐가 되고 싶어?",
        chips: ["I want to be a doctor.", "I want to be a teacher.", "I want to be a scientist."],
        stages: [
          {
            chips: ["Because I want to help people.", "Because I love animals.", "Because it is fun!", "Because I like robots."],
            rules: [
              { keys: ["doctor", "nurse", "vet", "dentist"], say: "Wow, a doctor! 🩺 You can help sick people and animals! Why do you want to be one?", sayKo: "와, 의사구나! 아픈 사람과 동물을 도와줄 수 있지! 왜 그게 되고 싶어?" },
              { keys: ["teacher", "tutor"], say: "A teacher! 🍎 Teachers help children learn! What do you want to teach?", sayKo: "선생님이구나! 선생님은 아이들이 배우도록 도와줘! 뭘 가르치고 싶어?" },
              { keys: ["scientist", "engineer", "robot", "robots", "programmer", "coder"], say: "A scientist or engineer! 🔬 You can make new robots and machines! What do you want to make?", sayKo: "과학자나 엔지니어구나! 새로운 로봇과 기계를 만들 수 있어! 뭘 만들고 싶어?" },
              { keys: ["pilot", "astronaut", "space"], say: "A pilot or astronaut! ✈️ You can fly high in the sky! Where do you want to go?", sayKo: "조종사나 우주비행사구나! 하늘 높이 날 수 있어! 어디에 가고 싶어?" },
              { keys: ["artist", "painter", "writer", "singer", "dancer", "chef", "cook"], say: "How cool! 🎨 You can make beautiful art and music! What do you want to make?", sayKo: "멋지다! 멋진 예술과 음악을 만들 수 있겠어! 뭘 만들고 싶어?" },
              { keys: ["police", "firefighter", "soldier"], say: "You are so brave! 🚒 You can help people every day! Why do you want to do that?", sayKo: "정말 용감하구나! 매일 사람들을 도울 수 있어! 왜 그게 되고 싶어?" }
            ],
            fallback: [
              { say: "What a great dream! 🌟 Why do you want to be that?", sayKo: "정말 멋진 꿈이야! 왜 그게 되고 싶어?" },
              { say: "I believe in you, Alice! You can do it! What will you do to make it come true?", sayKo: "앨리스, 나는 너를 믿어! 넌 할 수 있어! 꿈을 이루려면 뭘 할 거야?" }
            ]
          },
          {
            chips: ["I will study hard.", "I will practice every day.", "I will read many books.", "It will be so fun!"],
            rules: [
              { keys: ["help", "people", "kind", "good"], say: "You have a kind heart! 💛 Helping people is the best job in the world. Do you want to try a new topic? 👇", sayKo: "정말 따뜻한 마음을 가졌구나! 사람들을 돕는 건 세상에서 제일 좋은 일이야. 새 주제를 골라 볼까?" },
              { keys: ["fun", "love", "like", "happy"], say: "Doing what you love is so important! I'm happy for you. Do you want to try a new topic? 👇", sayKo: "좋아하는 일을 하는 건 정말 중요해! 네가 기뻐. 새 주제를 골라 볼까?" },
              { keys: ["study", "practice", "hard", "learn", "book", "books"], say: "Wow, you work so hard! 🌟 You will be amazing! Do you want to try a new topic? 👇", sayKo: "와, 정말 열심히 하는구나! 정말 대단해질 거야! 새 주제를 골라 볼까?" },
              { keys: ["animal", "animals", "dog", "cat", "robot", "robots", "space", "sky"], say: "That sounds so exciting! 🌟 You have a big dream! Do you want to try a new topic? 👇", sayKo: "정말 신나겠다! 큰 꿈을 가졌구나! 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "That is a beautiful dream! What do you want to do first to get ready?", sayKo: "정말 아름다운 꿈이야! 꿈을 이루기 위해 먼저 뭘 하고 싶어?" }
            ]
          },
          {
            chips: ["Yes, I will do my best!", "I will be brave!", "I will try my best!"],
            rules: [
              { keys: ["yes", "best", "brave", "try", "will"], say: "Yay! I'm so proud of you, Alice! 🌟 Do you want to pick a new topic below? 👇", sayKo: "와! 앨리스, 정말 자랑스러워! 아래에서 새 주제를 골라 볼까?" },
              { keys: ["no", "okay", "ok", "think"], say: "That's okay! You have lots of time to dream. Do you want to pick a new topic? 👇", sayKo: "괜찮아! 꿈꿀 시간은 많이 있으니까. 새 주제를 골라 볼까?" },
              { keys: ["doctor", "teacher", "scientist", "pilot", "artist", "singer", "robot", "engineer"], say: "What a great dream! You will be amazing, Alice! Do you want a new topic below? 👇", sayKo: "정말 멋진 꿈이야! 앨리스는 정말 대단해질 거야! 아래에서 새 주제를 골라 볼까?" }
            ],
            fallback: [
              { say: "I love your big dream, Alice! Let's talk more or pick a new topic below. 👇", sayKo: "앨리스의 큰 꿈이 정말 좋아! 더 이야기하거나 아래에서 새 주제를 골라 봐!" }
            ]
          }
        ],
        free: {
          chips: ["What is your dream?", "I have a big dream!", "That was fun!"],
          rules: [
            { keys: ["your dream", "what is your", "you want to be", "your"], say: "My dream is to be a writer! I want to write stories for children like you! 📚 What about you?", sayKo: "내 꿈은 작가가 되는 거야! 너 같은 어린이를 위한 이야기를 쓰고 싶어! 너는?" },
            { keys: ["big", "dream", "love"], say: "Big dreams are wonderful! 🌟 Keep dreaming, Alice! What else do you want to be?", sayKo: "큰 꿈은 정말 멋져! 계속 꿈꿔 줘, 앨리스! 또 뭐가 되고 싶어?" }
          ],
          fallback: [
            { say: "You can be anything you want, Alice! 🌟 Tell me more about your dream!", sayKo: "앨리스는 원하는 건 뭐든 될 수 있어! 꿈에 대해 더 말해 줘!" },
            { say: "I believe in you! What else do you want to talk about?", sayKo: "나는 너를 믿어! 또 뭘 이야기하고 싶어?" }
          ]
        }
      },

      /* ------------------------------------------------------- 10. 웃긴 일·기분 */
      {
        id: "funny", emoji: "😂", title: "웃긴 일과 기분", en: "Funny moments & feelings",
        triggers: ["funny", "laugh", "laughed", "joke", "silly", "happy", "sad", "angry", "scared", "excited", "tired", "feeling", "feelings", "smile"],
        opener: "Let's share a funny story! What made you laugh today, Alice?",
        openerKo: "웃긴 이야기 나눠 보자! 앨리스, 오늘 뭐가 제일 웃겼어?",
        chips: ["My friend made me laugh!", "My dog was funny!", "A funny thing happened at school."],
        stages: [
          {
            chips: ["He did a silly dance.", "She fell down and laughed.", "My dog took my sock.", "I can't tell you, it's a secret!"],
            rules: [
              { keys: ["friend", "friends", "classmate"], say: "Friends can be so funny! 😄 What did your friend do?", sayKo: "친구들은 정말 웃길 수 있지! 친구가 뭘 했는데?" },
              { keys: ["dog", "dogs", "puppy", "cat", "cats", "pet"], say: "Haha, pets are so silly! 🐶 What did your pet do?", sayKo: "하하, 반려동물은 정말 장난꾸러기야! 뭘 했는데?" },
              { keys: ["school", "teacher", "class", "lunch"], say: "Haha, school is full of funny moments! 🏫 Can you tell me what happened?", sayKo: "하하, 학교에는 웃긴 일이 정말 많지! 무슨 일이 있었는지 말해 줄래?" },
              { keys: ["joke", "jokes", "funny", "silly"], say: "I love jokes! 😂 Can you tell me a joke too?", sayKo: "나는 농담이 정말 좋아! 너도 농담 하나 해 줄래?" }
            ],
            fallback: [
              { say: "Haha, that sounds funny! Tell me more! What happened next?", sayKo: "하하, 웃긴 일이겠다! 더 말해 줘! 그다음에 어떻게 됐어?" },
              { say: "I want to laugh too! 😂 Can you tell me more?", sayKo: "나도 같이 웃고 싶어! 더 말해 줄래?" }
            ]
          },
          {
            chips: ["I laughed a lot!", "I felt so happy!", "It was really funny!", "I couldn't stop laughing!"],
            rules: [
              { keys: ["laugh", "laughed", "laughing", "funny", "haha", "happy", "smile"], say: "Hahaha! Laughing is so good for us! 😂 How do you feel now?", sayKo: "하하하! 웃는 건 우리에게 정말 좋아! 지금 기분은 어때?" },
              { keys: ["sad", "cry", "angry", "mad", "scared", "worried"], say: "Oh, it's okay to feel that way. I'm here for you. 🤗 Do you want to tell me about it?", sayKo: "아, 그런 기분이 드는 건 괜찮아. 나는 네 편이야. 이야기해 줄래?" },
              { keys: ["tired", "sleepy", "hungry"], say: "Aw, you must be tired. Rest a little! 😴 What makes you feel better?", sayKo: "어, 많이 피곤한가 봐. 조금 쉬어! 기분이 나아지는 건 뭐야?" },
              { keys: ["secret", "can't", "cannot"], say: "Haha, a secret! 🤫 Okay, I will keep it safe! Do you want to talk about something else? 👇", sayKo: "하하, 비밀이구나! 알겠어, 안전하게 지켜 줄게! 다른 이야기해 볼까?" }
            ],
            fallback: [
              { say: "That is so funny! I love laughing with you. 😊 Do you want to try a new topic? 👇", sayKo: "정말 웃기다! 너랑 같이 웃는 게 좋아. 새 주제를 골라 볼까?" }
            ]
          },
          {
            chips: ["I feel happy now!", "Can I tell you one more joke?", "I want to make you laugh!"],
            rules: [
              { keys: ["happy", "good", "great", "better"], say: "Yay! Your happy face is my favorite! 😊 Let's talk again tomorrow, okay?", sayKo: "와! 네 행복한 얼굴이 제일 좋아! 내일 또 이야기하자, 응?" },
              { keys: ["joke", "laugh", "one more"], say: "Yes! I love jokes! 😂 Knock knock! Who's there? ... Tell me your joke first!", sayKo: "좋아! 나는 농담이 정말 좋아! 먼저 네 농담 들려줘!" },
              { keys: ["make you", "laugh"], say: "Awww, you are so sweet! You already make me laugh! 😄", sayKo: "와, 정말 다정하구나! 너는 이미 나를 웃게 하고 있어!" }
            ],
            fallback: [
              { say: "I had so much fun talking with you today, Alice! Do you want a new topic? 👇", sayKo: "오늘 앨리스랑 이야기해서 정말 즐거웠어! 새 주제를 골라 볼까?" }
            ]
          }
        ],
        free: {
          chips: ["Haha, that's so funny!", "Tell me a joke!", "That was fun!"],
          rules: [
            { keys: ["joke", "jokes", "tell me"], say: "Okay, here is one! Why did the cookie go to the doctor? Because it felt crummy! 😂 Did you like it?", sayKo: "좋아, 하나 들려줄게! 쿠키는 왜 병원에 갔을까? 몸이 축축 처져서랬어! 마음에 들었어?" },
            { keys: ["haha", "laugh", "funny"], say: "Hahaha! You are so much fun, Alice! 😂", sayKo: "하하하! 앨리스는 정말 재밌어!" }
          ],
          fallback: [
            { say: "Let's laugh together! Tell me something funny, Alice. 😄", sayKo: "같이 웃어 보자! 앨리스, 웃긴 얘기 하나 해 줘." },
            { say: "I love your happy stories! What else made you smile today?", sayKo: "네 즐거운 이야기가 정말 좋아! 오늘 또 뭐가 너를 웃게 했어?" }
          ]
        }
      }
    ]
  };
})();

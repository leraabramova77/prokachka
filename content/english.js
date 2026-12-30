registerSubject({
  id: 'english',
  title: 'Английский',
  subtitle: 'по мотивам IELTS',
  icon: '🇬🇧',
  color: '#d6336c',
  placement: [
    // ---------- Level 1 (A2–B1) ----------
    { level: 1, type: 'choice',
      q: "Choose the correct option: <b>My brother ___ football every Saturday.</b>",
      options: ["play", "plays", "is play", "playing"], answer: 1,
      explain: "Present Simple для привычек: he/she/it + глагол с окончанием <b>-s</b>: <i>plays</i>." },
    { level: 1, type: 'choice',
      q: "Which word means <b>a person who travels to see interesting places</b>?",
      options: ["a driver", "a guide", "a tourist", "a pilot"], answer: 2,
      explain: "<b>Tourist</b> — турист, человек, который путешествует ради впечатлений. Guide — экскурсовод, а не путешественник." },
    { level: 1, type: 'choice',
      q: "Read: <i>“Aida usually walks to school, but today it is raining, so her dad is driving her.”</i><br>How does Aida get to school today?",
      options: ["She walks.", "She takes a bus.", "She rides a bike.", "Her dad drives her."], answer: 3,
      explain: "Сегодня идёт дождь, поэтому папа её везёт: <i>today ... her dad is driving her</i>. «Usually walks» — это обычно, а не сегодня." },
    { level: 1, type: 'listen',
      text: "Hi, I'm Daniyar. I'm fourteen and I live in Bishkek. My favourite subject is biology, and at the weekend I play basketball with my friends.",
      q: "What does Daniyar do at the weekend?",
      options: ["He plays basketball.", "He studies biology.", "He visits his grandmother.", "He goes swimming."], answer: 0,
      explain: "Он говорит: <i>at the weekend I play basketball with my friends</i>." },

    // ---------- Level 2 (B1) ----------
    { level: 2, type: 'choice',
      q: "Choose the correct option: <b>I ___ this film three times, so I know the ending.</b>",
      options: ["saw", "have seen", "am seeing", "was seeing"], answer: 1,
      explain: "Опыт без точного времени + результат сейчас (я знаю концовку) → Present Perfect: <i>have seen</i>." },
    { level: 2, type: 'choice',
      q: "Choose the best word: <b>The museum was so ___ that we forgot to check the time.</b>",
      options: ["fascinating", "fascinated", "bored", "tiring"], answer: 0,
      explain: "Прилагательные на <b>-ing</b> описывают то, что вызывает чувство (музей увлекательный), а на <b>-ed</b> — само чувство человека (I was fascinated)." },
    { level: 2, type: 'choice',
      q: "Read: <i>“Most people think that camels store water in their humps. In fact, the hump is mostly fat, which the animal can use as energy when food is hard to find.”</i><br>According to the text, what is in a camel's hump?",
      options: ["Mainly water", "Mainly fat", "Water and blood", "Nothing important"], answer: 1,
      explain: "<i>The hump is mostly fat</i> — горб в основном из жира. Про воду — это распространённое заблуждение." },
    { level: 2, type: 'listen',
      text: "Attention, please. The school trip to Ala-Archa National Park has been moved from Friday to Saturday because of the weather. The bus will leave at eight thirty, not at nine. Please bring warm clothes and a packed lunch.",
      q: "What time will the bus leave?",
      options: ["At eight o'clock", "At nine o'clock", "At eight thirty", "At nine thirty"], answer: 2,
      explain: "<i>The bus will leave at eight thirty, not at nine</i> — в 8:30. Девять — это старое время." },

    // ---------- Level 3 (B1+–B2) ----------
    { level: 3, type: 'choice',
      q: "Choose the correct option: <b>If I ___ about the traffic, I would have left home earlier.</b>",
      options: ["knew", "had known", "would know", "have known"], answer: 1,
      explain: "Третий тип условных предложений (нереальное прошлое): <i>If + had + V3, would have + V3</i>." },
    { level: 3, type: 'choice',
      q: "Choose the word that best completes the sentence: <b>Scientists are trying to ___ the effects of plastic on marine life.</b>",
      options: ["make", "assess", "do", "take"], answer: 1,
      explain: "<b>Assess the effects</b> — оценить последствия. Это устойчивое сочетание (collocation) академического стиля." },
    { level: 3, type: 'choice',
      q: "Read: <i>“Although social media allows teenagers to stay in touch with distant friends, researchers warn that heavy use late at night can reduce sleep quality, which in turn affects concentration at school.”</i><br>What is the main point of the text?",
      options: ["Social media is useless for teenagers.", "Teenagers do not have distant friends.", "Social media has a benefit, but late-night use can harm learning.", "Researchers want to ban social media."], answer: 2,
      explain: "Текст признаёт плюс (связь с друзьями), но предупреждает: поздно ночью — хуже сон → хуже концентрация. Запретить никто не предлагает." },
    { level: 3, type: 'listen',
      text: "In today's lecture we will look at why some cities are hotter than the countryside around them. This effect, known as the urban heat island, happens mainly because concrete and asphalt absorb heat during the day and release it slowly at night. Planting trees is one of the cheapest ways to reduce it.",
      q: "According to the lecturer, what is one of the cheapest solutions?",
      options: ["Building taller houses", "Using more asphalt", "Planting trees", "Closing factories at night"], answer: 2,
      explain: "<i>Planting trees is one of the cheapest ways to reduce it</i> — посадка деревьев." },
  ],
  units: [
// ================= UNIT 1 =================
    {
      id: 'english-u1', level: 1, title: 'Я и мой мир (A2–B1)',
      lessons: [
        {
          id: 'english-u1-l1', title: 'Present Simple и Present Continuous', minutes: 15, skill: 'grammar',
          theory: `<p><b>Present Simple</b> — то, что бывает обычно, всегда, регулярно; факты.</p>
<ul><li><i>I <b>get up</b> at 7.</i> — Я встаю в 7 (каждый день).</li>
<li><i>Water <b>boils</b> at 100°C.</i> — факт.</li>
<li>he/she/it → +<b>s</b>: <i>She <b>lives</b> in Osh.</i> Отрицание: <i>doesn't live</i>, вопрос: <i>Does she live...?</i></li></ul>
<p>Слова-подсказки: <i>always, usually, often, sometimes, never, every day</i>.</p>
<p><b>Present Continuous</b> (am/is/are + -ing) — то, что происходит прямо сейчас или временно.</p>
<ul><li><i>I <b>am reading</b> now.</i> — Я читаю сейчас.</li>
<li><i>This week she <b>is staying</b> with her aunt.</i> — временно.</li></ul>
<p>Подсказки: <i>now, at the moment, today, this week, Look!, Listen!</i></p>
<p>⚠️ Глаголы состояния обычно <b>не</b> ставятся в Continuous: <i>know, like, want, need, believe, understand</i>. Правильно: <i>I <b>know</b> the answer</i>, а не <s>I am knowing</s>.</p>`,
          exercises: [
            { type: 'choice', q: "Look! The cat ___ on the roof.", options: ["sits", "sitting", "sit", "is sitting"], answer: 3,
              explain: "<i>Look!</i> — действие прямо сейчас → Present Continuous: <i>is sitting</i>." },
            { type: 'choice', q: "We ___ to the mountains every summer.", options: ["go", "are going", "goes", "going"], answer: 0,
              explain: "<i>Every summer</i> — регулярное действие → Present Simple. Подлежащее <i>we</i>, поэтому без -s." },
            { type: 'choice', q: "I ___ what you mean.", options: ["am understanding", "understanding", "understands", "understand"], answer: 3,
              explain: "<i>Understand</i> — глагол состояния, его не ставят в Continuous." },
            { type: 'input', q: "Write the correct form of the verb: <b>My sister (not / like) spicy food.</b>", answer: ["doesn't like", "does not like"],
              explain: "She → <i>doesn't</i> + глагол без -s: <i>doesn't like</i>." },
            { type: 'input', q: "Write the correct form: <b>Be quiet! The baby (sleep).</b>", answer: ["is sleeping", "'s sleeping"],
              explain: "«Тише!» — действие сейчас: <i>is sleeping</i>." },
            { type: 'choice', q: "Which sentence is correct?", options: ["She is usually walking to school.", "Does he plays the guitar?", "They are watching a film at the moment.", "I am wanting a new phone."], answer: 2,
              explain: "<i>At the moment</i> + Continuous — верно. <i>Usually</i> требует Simple, после <i>does</i> глагол без -s, <i>want</i> — глагол состояния." },
            { type: 'order', q: "Put the words in order to make a question.", words: ["What", "are", "you", "doing", "this", "weekend?"],
              explain: "Present Continuous для планов: <i>What are you doing this weekend?</i>" },
          ]
        },
        {
          id: 'english-u1-l2', title: 'Reading: Ghost of the Mountains', minutes: 20, skill: 'reading',
          theory: `<p>В IELTS Reading есть задание <b>True / False / Not Given</b>:</p>
<ul><li><b>True</b> — текст говорит то же самое (часто другими словами).</li>
<li><b>False</b> — текст говорит противоположное.</li>
<li><b>Not Given</b> — в тексте об этом просто нет информации.</li></ul>
<p>Совет: не используй собственные знания — только то, что написано. Ищи в тексте <b>синонимы</b> слов из вопроса: <i>rare = not common, large = big</i>.</p>`,
          article: `<h3>The Ghost of the Mountains</h3>
<p>High in the Tien Shan mountains of Kyrgyzstan lives an animal that very few people have ever seen with their own eyes. It is the snow leopard, and local hunters and scientists sometimes call it “the ghost of the mountains”. It has thick grey fur with dark spots, which helps it hide among the rocks and snow. Even experienced researchers can spend months in the mountains without seeing a single one.</p>
<p>Snow leopards are perfectly made for cold, high places. They usually live between 3,000 and 4,500 metres above sea level. Their wide paws work like natural snowshoes, so they do not sink into deep snow. Their very long tail is almost as long as their body. It helps them keep their balance when they jump between rocks, and at night they wrap it around their face to stay warm, like a scarf.</p>
<p>These cats mostly hunt wild mountain goats and sheep, such as the ibex and the argali. A snow leopard can jump up to six times the length of its body, which makes it an excellent hunter on steep slopes. However, it cannot roar like a lion or a tiger. Instead, it makes a soft sound that is similar to a cough.</p>
<p>Today snow leopards are in danger. In the past, people hunted them for their beautiful fur. Now the main problems are illegal hunting, fewer wild goats for food, and conflict with farmers whose animals are sometimes attacked. Climate change may also become a problem, because warmer weather can change the high mountain areas where they live.</p>
<p>Kyrgyzstan is one of the most important countries for these animals, and many people are working to protect them. Scientists put special cameras, called camera traps, on the mountain paths. When an animal walks past, the camera automatically takes a photo. Thanks to these cameras, researchers can count the leopards and even recognise individual cats, because the pattern of spots on every snow leopard is different, like a human fingerprint.</p>
<p>Some villages now earn money from eco-tourism. Visitors come to walk in the mountains, stay with local families and learn about wildlife. When local people see that living animals bring more money than dead ones, they become the leopards' best protectors.</p>`,
          exercises: [
            { type: 'choice', q: "<b>True / False / Not Given:</b> Researchers often see snow leopards during their work.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "В тексте: researchers <i>can spend months in the mountains without seeing a single one</i> — то есть видят редко. Это противоположно → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> A snow leopard uses its tail to keep warm.", options: ["True", "False", "Not Given"], answer: 0,
              explain: "<i>At night they wrap it around their face to stay warm</i> → True." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Snow leopards live longer than lions.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "Про продолжительность жизни в тексте ничего нет → Not Given." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Snow leopards can roar like tigers.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>It cannot roar like a lion or a tiger</i> → False." },
            { type: 'input', q: "Answer in ONE word from the text: What do scientists use to photograph the animals automatically? <b>camera ___</b>", answer: ["traps", "trap"],
              explain: "<i>special cameras, called camera traps</i>." },
            { type: 'input', q: "Answer with ONE word from the text: Every snow leopard has a different pattern of spots, like a human ___.", answer: ["fingerprint"],
              explain: "<i>like a human fingerprint</i> — как отпечаток пальца." },
            { type: 'choice', q: "Which heading fits the LAST paragraph best?", options: ["Tourism that helps wildlife", "Dangerous farmers", "How leopards hunt", "A sound like a cough"], answer: 0,
              explain: "Последний абзац о том, что эко-туризм приносит деньги и местные жители начинают защищать леопардов." },
            { type: 'choice', q: "In the text, the word <b>steep</b> (slopes) means…", options: ["very flat", "covered with grass", "going up or down sharply", "warm and sunny"], answer: 2,
              explain: "<b>Steep</b> — крутой (о склоне)." },
          ]
        },
        {
          id: 'english-u1-l3', title: 'Listening: школа и друзья', minutes: 15, skill: 'listening',
          theory: `<p>В IELTS Listening ты слушаешь диалоги и объявления и заполняешь пропуски или выбираешь ответ.</p>
<ul><li>Прочитай вопрос <b>до</b> прослушивания и подумай: что нужно услышать — время, имя, число, место?</li>
<li>Осторожно с «ловушками»: говорящий часто сначала называет один вариант, а потом исправляется: <i>“on Monday... oh no, sorry, on Tuesday”</i>.</li>
<li>Числа: <i>fifteen</i> (15) и <i>fifty</i> (50) звучат похоже — в <i>fifteen</i> ударение в конце.</li></ul>`,
          exercises: [
            { type: 'listen', text: "Anna: Hi Tom, are you coming to the drama club today? Tom: I can't today, I have a dentist appointment. Anna: Oh, okay. The next meeting is on Thursday at four. Tom: Great, I'll be there on Thursday.",
              q: "Why can't Tom come to the drama club today?", options: ["He is ill.", "He has a dentist appointment.", "He has a football match.", "He doesn't like drama."], answer: 1,
              explain: "Том говорит: <i>I have a dentist appointment</i> — запись к стоматологу." },
            { type: 'listen', text: "Anna: Hi Tom, are you coming to the drama club today? Tom: I can't today, I have a dentist appointment. Anna: Oh, okay. The next meeting is on Thursday at four. Tom: Great, I'll be there on Thursday.",
              q: "When is the next meeting?", options: ["Tuesday at four", "Thursday at five", "Thursday at four", "Friday at four"], answer: 2,
              explain: "<i>The next meeting is on Thursday at four.</i>" },
            { type: 'listen', text: "Good morning, students. This is an announcement from the school library. From next week, the library will be open from eight in the morning until six in the evening. You can borrow up to three books for two weeks.",
              q: "How many books can a student borrow?", options: ["Two", "Eight", "Six", "Three"], answer: 3,
              explain: "<i>You can borrow up to three books for two weeks</i> — до трёх книг (а «две» — это недели)." },
            { type: 'listen', text: "Hello, my name is Aigerim. I'm in grade eight. My best friend is Nurai. We sit together in maths and we both love drawing. Last year we won a poster competition about saving water.",
              q: "What did Aigerim and Nurai win?", options: ["A maths competition", "A drawing lesson", "A poster competition", "A singing contest"], answer: 2,
              explain: "<i>We won a poster competition about saving water.</i>" },
            { type: 'dictation', text: "My favourite subject is geography.", explain: "Слово <i>geography</i> — [dʒiˈɒɡrəfi]. Обрати внимание на <i>favourite</i> — британское написание с <b>u</b>." },
            { type: 'dictation', text: "We usually have lunch at half past twelve.", explain: "<i>Half past twelve</i> = 12:30." },
            { type: 'dictation', text: "Could you spell your surname, please?", explain: "Типичная фраза из IELTS Listening Part 1: <i>surname</i> — фамилия." },
          ]
        },
        {
          id: 'english-u1-l4', title: 'Speaking Part 1: расскажи о себе', minutes: 15, skill: 'speaking',
          theory: `<p><b>IELTS Speaking Part 1</b> — 4–5 минут простых вопросов о тебе: дом, учёба, хобби, еда, погода.</p>
<p>Правило: не отвечай одним словом. Формула <b>Ответ + Причина + Пример</b>:</p>
<p><i>Do you like reading? — <b>Yes, I do</b>, especially fantasy books, <b>because</b> they help me relax. <b>For example</b>, right now I'm reading a story about dragons.</i></p>
<p>Полезные фразы:</p>
<ul><li><i>Well, actually...</i> — Ну, вообще-то...</li>
<li><i>To be honest, ...</i> — Честно говоря...</li>
<li><i>I'd say that...</i> — Я бы сказала, что...</li>
<li><i>The main reason is that...</i> — Главная причина в том, что...</li>
<li><i>It depends. Sometimes..., but...</i> — Зависит от ситуации.</li></ul>`,
          exercises: [
            { type: 'speak', prompt: "<b>Part 1.</b> Where are you from? Can you describe your hometown?", seconds: 40,
              tips: ["Назови город и страну", "Добавь 2–3 детали: горы, рынок, парки, погода", "Скажи, что тебе нравится или не нравится", "Используй хотя бы одно 'because'"] },
            { type: 'speak', prompt: "<b>Part 1.</b> What do you usually do at the weekend?", seconds: 40,
              tips: ["Present Simple для привычек: I usually..., I often...", "Приведи конкретный пример", "Можно сравнить: on Saturdays..., but on Sundays..."] },
            { type: 'speak', prompt: "<b>Part 1.</b> Do you prefer studying in the morning or in the evening? Why?", seconds: 40,
              tips: ["Чётко выбери вариант", "Объясни причину: I feel more..., it's quieter...", "Фраза 'To be honest, ...' звучит естественно"] },
            { type: 'speak', prompt: "<b>Part 1.</b> What kind of food do you like?", seconds: 40,
              tips: ["Назови блюдо (можно местное: plov, manty, lagman)", "Коротко опиши его: It's made of...", "Скажи, когда ты его ешь"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "I live in Bishkek, the capital of Kyrgyzstan.", seconds: 10,
              tips: ["capital — ударение на первый слог: CA-pi-tal", "Не глотай окончание 'live in'"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "To be honest, I prefer reading to watching TV.", seconds: 10,
              tips: ["Звук th в 'the' — кончик языка между зубами", "prefer — ударение на второй слог: pre-FER"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "My favourite hobby is photography.", seconds: 10,
              tips: ["photography — ударение: pho-TO-gra-phy", "hobby — короткий звук [ɒ]"] },
          ]
        },
        {
          id: 'english-u1-l5', title: 'Writing: моё мнение (Task 2)', minutes: 20, skill: 'writing',
          theory: `<p><b>IELTS Writing Task 2</b> — эссе, где нужно высказать мнение. План на 4 абзаца:</p>
<ol><li><b>Введение</b>: перескажи тему своими словами + твоё мнение (<i>In my opinion, ...</i>).</li>
<li><b>Причина 1</b> + пример.</li>
<li><b>Причина 2</b> + пример.</li>
<li><b>Вывод</b>: <i>In conclusion, ...</i> — повтори мнение другими словами.</li></ol>
<p><b>Связки</b> (linking words): <i>Firstly, Secondly, In addition, Moreover</i> (добавить), <i>However, On the other hand</i> (противопоставить), <i>For example, For instance</i> (пример), <i>Therefore, As a result</i> (следствие).</p>
<p><b>Как оценивают</b> (простыми словами):</p>
<ul><li><b>Task Response</b> — ответила ли ты именно на вопрос и есть ли ясное мнение.</li>
<li><b>Coherence</b> — логичный порядок, абзацы, связки.</li>
<li><b>Lexical Resource</b> — разнообразие слов, без повторов.</li>
<li><b>Grammar</b> — разные конструкции и мало ошибок.</li></ul>`,
          exercises: [
            { type: 'choice', q: "Choose the best linking word: <i>Homework helps students practise. ___, too much homework can cause stress.</i>", options: ["Moreover", "For example", "However", "Firstly"], answer: 2,
              explain: "Вторая мысль противоположна первой → <i>However</i> (однако)." },
            { type: 'choice', q: "Choose the best linking word: <i>Cycling is good for your health. ___, it does not pollute the air.</i>", options: ["In addition", "However", "In conclusion", "Although"], answer: 0,
              explain: "Добавляем ещё один плюс → <i>In addition</i>." },
            { type: 'order', q: "Put the parts of a paragraph in the correct order.", words: ["Firstly, school uniforms save time in the morning.", "Students do not need to choose what to wear every day.", "For example, my cousin gets ready in ten minutes.", "As a result, she is never late for lessons."],
              explain: "Структура абзаца: главная мысль → объяснение → пример → результат." },
            { type: 'choice', q: "Which sentence is the best <b>opinion statement</b> for an introduction?", options: ["I think that phones should not be allowed in classrooms because they distract students.", "Phones are things that people have.", "Some people have phones and some people don't.", "There are a lot of phones."], answer: 0,
              explain: "Хорошее мнение во введении — ясное и с короткой причиной." },
            { type: 'input', q: "Complete with one word: <i>In ___, I believe that sport should be compulsory at school.</i> (the start of the last paragraph)", answer: ["conclusion"],
              explain: "<i>In conclusion</i> — «в заключение», стандартное начало вывода." },
            { type: 'essay', prompt: "<b>Task 2.</b> Some people think that students should not have homework at all. Do you agree or disagree? Give reasons and examples from your own experience.", minWords: 150,
              tips: ["Task Response: есть ли ясное мнение во введении и в выводе?", "Coherence: 4 абзаца, в каждом одна главная мысль, есть связки", "Lexical Resource: не повторяй слово homework 10 раз — используй assignments, tasks, schoolwork", "Grammar: есть Present Simple, can/should, хотя бы одно сложное предложение с because/although"],
              sample: `<p>Many people believe that homework is a waste of time and that students should only study at school. I partly understand this view, but in my opinion, some homework is useful as long as there is not too much of it.</p>
<p>Firstly, homework helps students remember what they learnt in class. For example, when I do maths exercises at home, I notice which topics I do not understand yet, and I can ask my teacher the next day. Without this practice, I would forget the rules very quickly.</p>
<p>Secondly, doing tasks alone teaches us to be independent and to plan our time. However, if teachers give too many assignments, students feel tired and have no time for sport, hobbies or their families. Therefore, I think schools should limit homework to about one hour a day.</p>
<p>In conclusion, I disagree that homework should be cancelled completely. A small amount of well-planned homework helps students learn, but too much of it can be harmful.</p>` },
          ]
        },
        {
          id: 'english-u1-l6', title: 'Past Simple, Past Continuous и сравнения', minutes: 15, skill: 'grammar',
          theory: `<p><b>Past Simple</b> — законченное действие в прошлом: <i>I <b>visited</b> Karakol last summer.</i> Неправильные глаголы: <i>go → went, see → saw, buy → bought</i>. Отрицание и вопрос — через <b>did</b>: <i>I didn't go. Did you go?</i></p>
<p><b>Past Continuous</b> (was/were + -ing) — действие шло в какой-то момент в прошлом, его часто «прерывает» короткое действие:</p>
<p><i>I <b>was walking</b> home when it <b>started</b> to rain.</i> — Я шла домой (длительно), когда начался дождь (коротко).</p>
<p><b>Сравнения:</b></p>
<ul><li>короткие прилагательные: <i>tall → taller → the tallest</i>; <i>big → bigger</i>; <i>happy → happier</i></li>
<li>длинные: <i>interesting → more interesting → the most interesting</i></li>
<li>исключения: <i>good → better → the best; bad → worse → the worst; far → further</i></li>
<li><i>as ... as</i> — такой же, как: <i>She is <b>as tall as</b> me.</i></li></ul>`,
          exercises: [
            { type: 'choice', q: "While I ___ dinner, the lights went out.", options: ["cooked", "was cooking", "am cooking", "cook"], answer: 1,
              explain: "Длительное действие (готовила), которое прервали → Past Continuous: <i>was cooking</i>." },
            { type: 'choice', q: "Yesterday we ___ a documentary about whales.", options: ["watch", "were watch", "watched", "have watched"], answer: 2,
              explain: "<i>Yesterday</i> + законченное действие → Past Simple: <i>watched</i>." },
            { type: 'input', q: "Write the past form of <b>buy</b>.", answer: ["bought"],
              explain: "<i>buy — bought — bought</i>, неправильный глагол." },
            { type: 'input', q: "Complete: <i>Issyk-Kul is ___ (big) than Song-Kul.</i>", answer: ["bigger"],
              explain: "Короткое прилагательное с одной гласной перед согласной → удваиваем: <i>big → bigger</i>." },
            { type: 'choice', q: "This is ___ book I have ever read.", options: ["the most interesting", "more interesting", "the interestingest", "most interesting than"], answer: 0,
              explain: "Длинное прилагательное, превосходная степень: <i>the most interesting</i>." },
            { type: 'choice', q: "My test result was bad, but Timur's was even ___.", options: ["badder", "worst", "more bad", "worse"], answer: 3,
              explain: "Исключение: <i>bad → worse → the worst</i>." },
            { type: 'order', q: "Put the words in order.", words: ["What", "were", "you", "doing", "at", "eight", "o'clock?"],
              explain: "Вопрос в Past Continuous: <i>What were you doing at eight o'clock?</i>" },
            { type: 'choice', q: "Which sentence is correct?", options: ["Did you went to the party?", "He didn't saw the message.", "They was playing chess.", "She was sleeping when I called."], answer: 3,
              explain: "После <i>did/didn't</i> — начальная форма (go, see); с <i>they</i> — <i>were</i>." },
          ]
        },
        {
          id: 'english-u1-l7', title: 'Reading: Caravans of the Silk Road', minutes: 20, skill: 'reading',
          theory: `<p>Задание <b>Matching headings</b>: нужно подобрать заголовок к абзацу.</p>
<ul><li>Читай сначала первое и последнее предложение абзаца — там обычно главная мысль.</li>
<li>Заголовок должен описывать <b>весь</b> абзац, а не одну деталь.</li>
<li>Не выбирай заголовок только потому, что в нём есть слово из текста — это частая ловушка.</li></ul>
<p>Полезные слова: <i>trade</i> — торговля, <i>merchant</i> — купец, <i>goods</i> — товары, <i>route</i> — путь, маршрут.</p>`,
          article: `<h3>Caravans of the Silk Road</h3>
<p><b>A.</b> More than two thousand years ago, long lines of camels and horses began to carry goods between China and the Mediterranean Sea. This network of routes later became known as the Silk Road. In fact, it was not one road at all, but many paths that crossed deserts, mountains and valleys. Some of the most important of these paths went through the land that is now Kyrgyzstan.</p>
<p><b>B.</b> Silk was the most famous product, and for a long time only the Chinese knew how to make it. People in Rome and Persia were ready to pay huge prices for the soft, shiny cloth. But merchants also carried many other goods: spices, paper, glass, horses, metal tools and even fruit such as peaches and grapes. Most merchants did not travel the whole route. Instead, they bought and sold goods in cities along the way, so a piece of silk often changed hands many times before it reached Europe.</p>
<p><b>C.</b> Travelling was slow and dangerous. A caravan could cover only about thirty or forty kilometres a day. In the mountains of the Tien Shan, travellers faced snowstorms, narrow passes and robbers. To stay safe, they rested in caravanserais — roadside inns with thick walls where people and animals could sleep. One famous example, Tash Rabat, still stands in the Naryn region. Its stone rooms show how important these stops were for tired travellers.</p>
<p><b>D.</b> Cities grew rich thanks to the trade. Near the modern town of Tokmok, visitors can still see the Burana Tower, which is all that remains of a busy medieval city. Markets in such cities were full of different languages, foods and religions. Merchants shared not only goods but also stories, music and inventions.</p>
<p><b>E.</b> Perhaps the most valuable things that travelled along the Silk Road were ideas. Paper-making, for example, slowly spread from China to the west, and it changed how people kept knowledge. Religions, medical knowledge and mathematical ideas also moved from one culture to another. Unfortunately, diseases travelled too, and some of them spread quickly along the busy routes.</p>
<p><b>F.</b> Today the old caravan routes are mostly quiet, but the idea of the Silk Road is still alive. New railways and highways connect Asia and Europe, and many tourists come to Kyrgyzstan to follow the footsteps of ancient merchants. The Silk Road reminds us that people from very different places have always been connected.</p>`,
          exercises: [
            { type: 'choice', q: "Choose the best heading for paragraph <b>B</b>.", options: ["More than just silk", "Dangers on the journey", "A road that still exists", "The tower near Tokmok"], answer: 0,
              explain: "Абзац B — о том, что везли не только шёлк, но и специи, бумагу, стекло и т.д." },
            { type: 'choice', q: "Choose the best heading for paragraph <b>C</b>.", options: ["Rich cities", "Modern railways", "A hard and risky trip", "Chinese inventions"], answer: 2,
              explain: "Абзац C — о медленных и опасных путешествиях и о караван-сараях." },
            { type: 'choice', q: "Choose the best heading for paragraph <b>E</b>.", options: ["Ideas on the move", "The price of silk", "Robbers in the mountains", "How camels travel"], answer: 0,
              explain: "Абзац E — о распространении идей: бумаги, религий, знаний." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Most merchants travelled all the way from China to Europe.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>Most merchants did not travel the whole route</i> → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Tash Rabat was built by a Chinese emperor.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "Кто построил Таш-Рабат, в тексте не сказано → Not Given." },
            { type: 'input', q: "NO MORE THAN TWO WORDS: How far could a caravan travel in one day? About thirty or forty ___.", answer: ["kilometres", "kilometers", "km"],
              explain: "<i>about thirty or forty kilometres a day</i>." },
            { type: 'input', q: "ONE WORD from the text: Roadside inns for travellers and animals were called ___.", answer: ["caravanserais", "caravanserai"],
              explain: "Караван-сарай — <i>caravanserai</i>, мн. ч. <i>caravanserais</i>." },
            { type: 'choice', q: "In paragraph B, <b>changed hands</b> means…", options: ["was repaired", "was cut into pieces", "became cheaper", "passed from one owner to another"], answer: 3,
              explain: "<i>Change hands</i> — переходить от одного владельца к другому." },
          ]
        },
        {
          id: 'english-u1-l8', title: 'Listening: путешествия и бронирование', minutes: 15, skill: 'listening',
          theory: `<p>IELTS Listening Part 1 — обычно бытовой разговор: бронь, запись, заказ. Нужно записать <b>имена, числа, даты, адреса</b>.</p>
<ul><li>Даты: <i>the twenty-first of May</i> = 21 May.</li>
<li>Цены: <i>fifteen dollars fifty</i> = $15.50.</li>
<li>Имена часто диктуют по буквам: <i>That's K-A-R-I-M-O-V.</i> Повтори английский алфавит, особенно буквы <b>A, E, I, G, J</b>.</li></ul>`,
          exercises: [
            { type: 'listen', text: "Receptionist: Good afternoon, Lakeside Guest House. How can I help you? Mira: Hello, I'd like to book a room for two nights, from the fifth of July. Receptionist: Certainly. Single or double? Mira: A double room, please. Receptionist: That's forty-five dollars a night, breakfast included.",
              q: "How many nights does Mira want to stay?", options: ["One", "Two", "Five", "Seven"], answer: 1,
              explain: "<i>a room for two nights</i>. Пятое — это дата заезда." },
            { type: 'listen', text: "Receptionist: Good afternoon, Lakeside Guest House. How can I help you? Mira: Hello, I'd like to book a room for two nights, from the fifth of July. Receptionist: Certainly. Single or double? Mira: A double room, please. Receptionist: That's forty-five dollars a night, breakfast included.",
              q: "How much does the room cost per night?", options: ["$15", "$40", "$54", "$45"], answer: 3,
              explain: "<i>forty-five dollars a night</i> = $45." },
            { type: 'listen', text: "Receptionist: Can I have your surname, please? Mira: Yes, it's Osmonova. O-S-M-O-N-O-V-A. Receptionist: Thank you. And a phone number? Mira: It's zero seven seven two, three four five, six eight nine.",
              q: "How is Mira's surname spelled?", options: ["Osmanova", "Osmonava", "Asmonova", "Osmonova"], answer: 3,
              explain: "Она диктует: <i>O-S-M-O-N-O-V-A</i>." },
            { type: 'listen', text: "Attention, passengers. The train to Balykchy is now departing from platform three, not platform two as shown on the board. The journey takes about four hours. Food is available in carriage five.",
              q: "Which platform does the train leave from?", options: ["Platform two", "Platform four", "Platform three", "Platform five"], answer: 2,
              explain: "<i>from platform three, not platform two</i> — классическая ловушка с исправлением." },
            { type: 'listen', text: "Guide: Welcome to the tour! Today we'll start at the history museum, then walk to the central square. After lunch, we'll take a bus to the Osh Bazaar. Please remember the tour finishes at five o'clock.",
              q: "What will the group do right after lunch?", options: ["Take a bus to the bazaar", "Visit the museum", "Walk to the square", "Go back to the hotel"], answer: 0,
              explain: "<i>After lunch, we'll take a bus to the Osh Bazaar.</i>" },
            { type: 'dictation', text: "I would like to book a table for four people.", explain: "<i>I would like to</i> = <i>I'd like to</i> — вежливая просьба." },
            { type: 'dictation', text: "The museum is closed on Mondays.", explain: "Дни недели пишутся с заглавной буквы: <i>Mondays</i>." },
            { type: 'dictation', text: "Please remember to bring your passport.", explain: "<i>Remember to do</i> — не забыть сделать." },
          ]
        },
        {
          id: 'english-u1-l9', title: 'Speaking Part 2: место, которое я посетила', minutes: 15, skill: 'speaking',
          theory: `<p><b>IELTS Speaking Part 2</b> — «карточка» (cue card). У тебя 1 минута на подготовку и до 2 минут на рассказ.</p>
<p>Как готовиться за минуту: запиши по 2–3 слова на каждый пункт «You should say». Говори по порядку пунктов — это и есть твой план.</p>
<p>Фразы-связки для рассказа:</p>
<ul><li><i>I'd like to talk about...</i> — Я хочу рассказать о...</li>
<li><i>It was about two years ago when...</i></li>
<li><i>The first thing I noticed was...</i></li>
<li><i>What I liked most was...</i></li>
<li><i>Another thing worth mentioning is...</i> — Ещё стоит упомянуть...</li>
<li><i>All in all, ...</i> — В целом...</li></ul>`,
          exercises: [
            { type: 'speak', prompt: `<b>Part 2 — Cue card.</b> Describe a place in your country that you have visited and liked.<br>You should say:<ul><li>where it is</li><li>when you went there and who with</li><li>what you did there</li></ul>and explain why you liked it.`, seconds: 120,
              tips: ["Начни с 'I'd like to talk about...'", "Ответь на все пункты по порядку", "Используй Past Simple: we went, we saw, we stayed", "Добавь чувства: I felt..., it was breathtaking", "Закончи фразой 'All in all, ...'"] },
            { type: 'speak', prompt: `<b>Part 2 — Cue card.</b> Describe a person who has helped you.<br>You should say:<ul><li>who this person is</li><li>how you know them</li><li>how they helped you</li></ul>and explain how you felt about it.`, seconds: 120,
              tips: ["Опиши человека 2–3 прилагательными: patient, kind, funny", "Расскажи конкретную историю", "Объясни, что изменилось после этого"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Why do you think people like travelling?", seconds: 60,
              tips: ["Дай 2 причины: new experiences, rest from routine", "Используй 'I think', 'Many people believe'", "Приведи пример"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "I'd like to talk about a trip to Issyk-Kul.", seconds: 10,
              tips: ["I'd — сокращение от I would", "talk — буква l не читается"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "What I liked most was the view of the mountains.", seconds: 10,
              tips: ["view — звук [v], а не [w]", "mountains — ударение на первый слог"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "All in all, it was an unforgettable experience.", seconds: 10,
              tips: ["unforgettable — un-for-GET-ta-ble", "experience — ex-PE-ri-ence"] },
          ]
        },
        {
          id: 'english-u1-l10', title: 'Writing Task 1: описываем диаграмму', minutes: 20, skill: 'writing',
          theory: `<p><b>IELTS Writing Task 1</b> — описать график или диаграмму (150+ слов). Своё мнение <b>не</b> нужно — только факты.</p>
<ol><li><b>Введение</b>: перескажи, что показывает диаграмма (другими словами).</li>
<li><b>Overview</b> (общий обзор): 1–2 главные тенденции — что самое большое, что росло.</li>
<li><b>Детали</b>: 2 абзаца с цифрами и сравнениями.</li></ol>
<p>Слова для изменений: <i>rise / increase</i> (расти), <i>fall / drop / decrease</i> (падать), <i>stay the same / remain stable</i>.</p>
<p>Наречия: <i>slightly</i> (немного), <i>gradually</i> (постепенно), <i>sharply / dramatically</i> (резко).</p>
<p>Сравнения: <i>the most popular, twice as many as, compared with</i>.</p>`,
          exercises: [
            { type: 'choice', q: "Choose the best word: <i>The number of visitors ___ from 200 to 800.</i>", options: ["fell", "rose", "remained", "dropped"], answer: 1,
              explain: "С 200 до 800 — рост: <i>rose</i> (rise — rose — risen)." },
            { type: 'choice', q: "Prices went up from $10 to $11. Which adverb describes this change best?", options: ["dramatically", "sharply", "slightly", "hugely"], answer: 2,
              explain: "Изменение маленькое → <i>slightly</i> (немного)." },
            { type: 'choice', q: "Which sentence is a good <b>overview</b>?", options: ["In 2010 the number was 45.", "The chart has many colours.", "I think football is the best sport.", "Overall, football was the most popular sport, while chess was the least popular."], answer: 3,
              explain: "Overview — общая картина без мелких цифр и без личного мнения." },
            { type: 'input', q: "Complete with one word: <i>Basketball was chosen by 40 students, which is twice as ___ as volleyball (20 students).</i>", answer: ["many"],
              explain: "<i>twice as many as</i> — вдвое больше (для исчисляемых)." },
            { type: 'essay', prompt: `<b>Task 1.</b> The information below shows how 200 students at a school in Bishkek travel to school.<br><ul><li>On foot: 70 students</li><li>By bus or marshrutka: 60 students</li><li>By car: 50 students</li><li>By bicycle: 15 students</li><li>By taxi: 5 students</li></ul>Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`, minWords: 150,
              tips: ["Task Achievement: есть введение, overview и все ключевые цифры", "Нет личного мнения — только факты", "Coherence: связки while, whereas, in contrast, followed by", "Lexical Resource: используй разные слова — walk / go on foot, the largest group / the majority", "Grammar: прошедшее или настоящее время используется последовательно"],
              sample: `<p>The data shows the different ways in which 200 students at a Bishkek school get to school.</p>
<p>Overall, walking is the most common way of travelling to school, while very few students use taxis or bicycles.</p>
<p>The largest group, 70 students, goes to school on foot, which is more than a third of the total. Public transport is the second most popular choice: 60 students take a bus or a marshrutka. Slightly fewer students, 50 in total, are driven to school by car.</p>
<p>In contrast, the remaining methods are much less popular. Only 15 students ride a bicycle, and just 5 students travel by taxi, which is fourteen times fewer than the number who walk.</p>
<p>To sum up, most students either walk or use public transport, while cycling and taxis are rare choices.</p>` },
          ]
        },
      ]
    },
// ================= UNIT 2 =================
    {
      id: 'english-u2', level: 2, title: 'Наука и жизнь (B1)',
      lessons: [
        {
          id: 'english-u2-l1', title: 'Present Perfect и Past Simple', minutes: 15, skill: 'grammar',
          theory: `<p><b>Present Perfect</b> (have/has + V3) — прошлое действие, важное <b>сейчас</b>; время не указано.</p>
<ul><li>Опыт: <i>I <b>have been</b> to Almaty.</i> — Я бывала в Алматы (когда — неважно).</li>
<li>Результат: <i>She <b>has lost</b> her keys.</i> — Ключей нет сейчас.</li>
<li>С тех пор и до сих пор: <i>We <b>have lived</b> here <b>for</b> five years / <b>since</b> 2020.</i></li></ul>
<p>Слова-подсказки: <i>ever, never, already, yet, just, for, since</i>.</p>
<p><b>Past Simple</b> — если указано, <b>когда</b>: <i>yesterday, last week, in 2019, two days ago</i>.</p>
<p>Сравни: <i>I <b>have seen</b> this film.</i> (опыт) — <i>I <b>saw</b> it <b>last Friday</b>.</i> (точное время)</p>
<p><b>for</b> + период (<i>for two hours</i>), <b>since</b> + начальная точка (<i>since Monday</i>).</p>`,
          exercises: [
            { type: 'choice', q: "Have you ever ___ sushi?", options: ["eat", "ate", "eaten", "eating"], answer: 2,
              explain: "Present Perfect: have + третья форма: <i>eat — ate — eaten</i>." },
            { type: 'choice', q: "I ___ my homework an hour ago.", options: ["finished", "have finished", "has finished", "finish"], answer: 0,
              explain: "<i>An hour ago</i> — точное время в прошлом → Past Simple." },
            { type: 'choice', q: "We have known each other ___ primary school.", options: ["for", "since", "ago", "during"], answer: 1,
              explain: "<i>Since</i> + начальная точка (с начальной школы)." },
            { type: 'input', q: "Complete with <b>for</b> or <b>since</b>: <i>She has played the komuz ___ three years.</i>", answer: ["for"],
              explain: "Три года — это период → <i>for</i>." },
            { type: 'input', q: "Write the correct form: <i>Oh no! I (break) my phone screen.</i> (result now)", answer: ["have broken", "'ve broken"],
              explain: "Результат виден сейчас → Present Perfect: <i>have broken</i>." },
            { type: 'choice', q: "Which sentence is correct?", options: ["I have visited Osh last year.", "They have went home.", "Did you ever been to Moscow?", "She has already finished the test."], answer: 3,
              explain: "<i>Already</i> + Present Perfect — верно. С <i>last year</i> нужен Past Simple; <i>been/gone</i> — третьи формы." },
            { type: 'order', q: "Put the words in order.", words: ["I", "haven't", "decided", "what", "to", "wear", "yet."],
              explain: "<i>Yet</i> стоит в конце отрицаний и вопросов в Present Perfect." },
          ]
        },
        {
          id: 'english-u2-l2', title: 'Reading: Why Teenagers Can\'t Fall Asleep', minutes: 20, skill: 'reading',
          theory: `<p>Задание <b>Short answer questions</b>: ответь словами из текста, соблюдая лимит («NO MORE THAN TWO WORDS»).</p>
<ul><li>Слова в ответе должны быть <b>из текста</b> и написаны без ошибок.</li>
<li>Вопросы идут в том же порядке, что и информация в тексте.</li>
<li>Найди в вопросе «ключевое слово» (имя, число, термин) и ищи его глазами — это называется <i>scanning</i>.</li></ul>
<p>Словарь: <i>body clock</i> — внутренние часы, <i>hormone</i> — гормон, <i>alert</i> — бодрый, <i>deprived</i> — лишённый.</p>`,
          article: `<h3>Why Teenagers Can't Fall Asleep</h3>
<p>Many parents complain that their teenage children stay up too late and are impossible to wake up in the morning. They often think it is a sign of laziness or too much time on the phone. However, sleep scientists say the real reason is mostly biological: during the teenage years, the body clock actually changes.</p>
<p>Every person has an internal “body clock” that tells us when to feel sleepy and when to feel awake. In the evening, the brain releases a hormone called melatonin, which makes us feel tired. In young children, melatonin appears early in the evening, so they fall asleep easily at eight or nine o'clock. But around the age of thirteen or fourteen, the release of melatonin starts about two hours later. As a result, a typical teenager simply does not feel sleepy until eleven o'clock or even later.</p>
<p>The problem is that school does not change its timetable. Teenagers need between eight and ten hours of sleep a night, but if they fall asleep at midnight and get up at seven, they get only seven hours. Over a week, they can lose ten hours of sleep or more. Researchers call this “social jet lag”, because it feels similar to flying to a different time zone every Monday morning.</p>
<p>Lack of sleep affects much more than mood. Studies have shown that sleep-deprived students find it harder to remember new information and to concentrate in class. They are also more likely to feel anxious and to eat unhealthy snacks. Sleep is the time when the brain organises everything it has learnt during the day, so a short night can make hard work less useful.</p>
<p>Screens make the situation worse. The blue light from phones and laptops tells the brain that it is still daytime, which delays melatonin even more. Exciting games or messages from friends also keep the brain alert.</p>
<p>So what can teenagers do? Experts suggest a few simple habits. Try to go to bed and wake up at similar times every day, even at weekends. Put the phone away at least thirty minutes before sleep, or keep it in another room. Get some daylight in the morning, because bright light helps to reset the body clock. Finally, avoid drinks with caffeine, such as cola or energy drinks, in the afternoon.</p>
<p>In some countries, schools have even moved their start time later, and they have reported better attendance and fewer students falling asleep in class.</p>`,
          exercises: [
            { type: 'choice', q: "<b>True / False / Not Given:</b> According to scientists, teenagers go to bed late mainly because they are lazy.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "Учёные говорят, что причина <i>mostly biological</i>, а не лень → False." },
            { type: 'input', q: "ONE WORD: Which hormone makes us feel tired?", answer: ["melatonin"],
              explain: "<i>a hormone called melatonin</i>." },
            { type: 'input', q: "NO MORE THAN TWO WORDS: What do researchers call the weekly loss of sleep?", answer: ["social jet lag", "jet lag"],
              explain: "<i>Researchers call this “social jet lag”</i>. Лимит — два слова, поэтому засчитывается и <i>jet lag</i>, но точнее всего — <i>social jet lag</i>." },
            { type: 'choice', q: "How much later does melatonin appear in teenagers?", options: ["About thirty minutes", "About one hour", "About two hours", "About ten hours"], answer: 2,
              explain: "<i>starts about two hours later</i>." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Girls need more sleep than boys.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "Про разницу между девочками и мальчиками в тексте нет → Not Given." },
            { type: 'choice', q: "Which advice is <b>NOT</b> mentioned in the text?", options: ["Do sport in the evening", "Keep the phone in another room", "Get daylight in the morning", "Avoid caffeine in the afternoon"], answer: 0,
              explain: "Про спорт вечером ничего не сказано. Остальные три совета есть в предпоследнем абзаце." },
            { type: 'choice', q: "The word <b>alert</b> in paragraph 5 is closest in meaning to…", options: ["awake and active", "sad", "confused", "hungry"], answer: 0,
              explain: "<b>Alert</b> — бодрый, внимательный, активный." },
            { type: 'choice', q: "What happened in schools that started later?", options: ["Students got lower marks.", "More students came to school and fewer fell asleep in class.", "Teachers complained.", "Nothing changed."], answer: 1,
              explain: "<i>better attendance and fewer students falling asleep in class</i>." },
          ]
        },
        {
          id: 'english-u2-l3', title: 'Listening: клубы и мини-лекция', minutes: 15, skill: 'listening',
          theory: `<p>IELTS Listening Part 2 — монолог (экскурсия, объявление), Part 4 — короткая лекция.</p>
<ul><li>Слушай <b>сигнальные слова</b>: <i>firstly, the main reason, however, finally</i> — они подсказывают, где ответ.</li>
<li>В вопросах с выбором ответа обычно упоминаются <b>все</b> варианты — но правильный только один. Слушай до конца.</li>
<li>В пропуск пиши точное слово, проверяй орфографию и единственное/множественное число.</li></ul>`,
          exercises: [
            { type: 'listen', text: "Welcome to the after-school clubs fair! This year we have three new clubs. The robotics club meets on Tuesdays in room twelve. The debate club meets on Wednesdays in the library. And the photography club, which was very popular last year, now meets on Fridays instead of Mondays.",
              q: "Where does the debate club meet?", options: ["In room twelve", "In the art room", "In the gym", "In the library"], answer: 3,
              explain: "<i>The debate club meets on Wednesdays in the library.</i>" },
            { type: 'listen', text: "Welcome to the after-school clubs fair! This year we have three new clubs. The robotics club meets on Tuesdays in room twelve. The debate club meets on Wednesdays in the library. And the photography club, which was very popular last year, now meets on Fridays instead of Mondays.",
              q: "When does the photography club meet now?", options: ["Mondays", "Tuesdays", "Wednesdays", "Fridays"], answer: 3,
              explain: "<i>now meets on Fridays instead of Mondays</i>." },
            { type: 'listen', text: "Today I'd like to talk about honeybees. A single bee produces only about one twelfth of a teaspoon of honey in its whole life. That's why a hive needs thousands of workers. But honey is not the most important thing bees give us. Around one third of the food we eat depends on pollination by bees and other insects.",
              q: "According to the speaker, what is the MOST important thing bees give us?", options: ["Honey", "Wax", "Pollination of food plants", "Jobs for farmers"], answer: 2,
              explain: "<i>Honey is not the most important thing</i> — важнее опыление (pollination), от которого зависит треть еды." },
            { type: 'listen', text: "Today I'd like to talk about honeybees. A single bee produces only about one twelfth of a teaspoon of honey in its whole life. That's why a hive needs thousands of workers. But honey is not the most important thing bees give us. Around one third of the food we eat depends on pollination by bees and other insects.",
              q: "How much of our food depends on pollination?", options: ["About one third", "About one twelfth", "About half", "Almost all"], answer: 0,
              explain: "<i>Around one third of the food we eat</i>. «One twelfth» — это про мёд от одной пчелы." },
            { type: 'listen', text: "Aibek: Have you finished the science project yet? Sara: Almost. I've written the introduction and the results, but I haven't made the poster yet. Aibek: The deadline is next Monday, isn't it? Sara: No, they moved it. It's this Friday now.",
              q: "What hasn't Sara done yet?", options: ["The introduction", "The results", "The poster", "The research"], answer: 2,
              explain: "<i>I haven't made the poster yet</i>." },
            { type: 'listen', text: "Aibek: Have you finished the science project yet? Sara: Almost. I've written the introduction and the results, but I haven't made the poster yet. Aibek: The deadline is next Monday, isn't it? Sara: No, they moved it. It's this Friday now.",
              q: "When is the deadline?", options: ["Next Monday", "This Friday", "Next Friday", "Tomorrow"], answer: 1,
              explain: "Айбек думал, что в понедельник, но Сара исправляет: <i>It's this Friday now</i>." },
            { type: 'dictation', text: "The experiment showed that plants grow faster in sunlight.", explain: "<i>Experiment, faster, sunlight</i> — проверь написание." },
            { type: 'dictation', text: "I have never been to a science museum before.", explain: "Present Perfect с <i>never</i> и <i>before</i> — опыт." },
          ]
        },
        {
          id: 'english-u2-l4', title: 'Speaking: технологии и свободное время', minutes: 15, skill: 'speaking',
          theory: `<p>В <b>Part 3</b> экзаменатор задаёт общие вопросы — не о тебе, а об обществе. Нужно рассуждать: давать мнение, причины, сравнивать.</p>
<ul><li>Мнение: <i>From my point of view, ... / I'm convinced that ...</i></li>
<li>Две стороны: <i>On the one hand, ... On the other hand, ...</i></li>
<li>Сравнение с прошлым: <i>Compared to our parents' generation, ...</i></li>
<li>Выиграть время: <i>That's an interesting question. Let me think...</i></li>
<li>Пример: <i>A good example of this is...</i></li></ul>`,
          exercises: [
            { type: 'speak', prompt: "<b>Part 1.</b> How often do you use the internet? What do you use it for?", seconds: 40,
              tips: ["Назови частоту: every day, several hours a day", "Перечисли 2–3 цели: studying, chatting, watching videos", "Present Simple + наречия частоты"] },
            { type: 'speak', prompt: "<b>Part 1.</b> Is there an app you couldn't live without? Why?", seconds: 40,
              tips: ["Назови приложение и что оно делает", "Объясни причину", "Можно пошутить: I'd be lost without it"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Do you think teenagers today spend too much time on their phones?", seconds: 60,
              tips: ["Используй On the one hand... On the other hand...", "Приведи пример из жизни", "Закончи своим мнением"] },
            { type: 'speak', prompt: "<b>Part 3.</b> How has technology changed the way people learn compared to the past?", seconds: 60,
              tips: ["Сравни: In the past..., but nowadays...", "Упомяни онлайн-уроки, видео, ИИ-помощников", "Назови и плюс, и минус"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "On the one hand, technology makes life easier.", seconds: 10,
              tips: ["technology — tech-NO-lo-gy", "easier — звук [iː] долгий"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "From my point of view, it depends on the person.", seconds: 10,
              tips: ["point of view — связно, без пауз", "depends — ударение на второй слог"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "Compared to the past, people communicate much faster.", seconds: 10,
              tips: ["communicate — com-MU-ni-cate", "faster — британское [ɑː]"] },
          ]
        },
        {
          id: 'english-u2-l5', title: 'Writing Task 2: обсуди обе точки зрения', minutes: 20, skill: 'writing',
          theory: `<p>Тип эссе <b>“Discuss both views and give your opinion”</b>. Нужно честно описать <b>обе</b> стороны и затем сказать, с какой ты согласна.</p>
<ol><li><b>Введение</b>: тема своими словами + «This essay will discuss both views» + твоё мнение.</li>
<li><b>Абзац 1</b>: первая точка зрения: <i>Some people argue that... This is because...</i></li>
<li><b>Абзац 2</b>: вторая точка зрения: <i>On the other hand, others believe that...</i></li>
<li><b>Вывод</b>: <i>In conclusion, although..., I believe that...</i></li></ol>
<p><b>Как не терять баллы:</b> Task Response — нельзя забыть своё мнение; Coherence — каждая точка зрения в своём абзаце; Lexical — синонимы (<i>people → individuals, some → many, important → essential</i>); Grammar — смешивай простые и сложные предложения (<i>which, although, if</i>).</p>`,
          exercises: [
            { type: 'choice', q: "Which phrase introduces the <b>second</b> view?", options: ["To begin with,", "In conclusion,", "For example,", "On the other hand,"], answer: 3,
              explain: "<i>On the other hand</i> — «с другой стороны», переход ко второму мнению." },
            { type: 'choice', q: "Choose the best synonym to avoid repeating <i>important</i>:", options: ["essential", "big", "nice", "fun"], answer: 0,
              explain: "<i>Essential</i> — необходимый, крайне важный. Академичнее, чем <i>big</i> или <i>nice</i>." },
            { type: 'order', q: "Put the introduction in order.", words: ["Nowadays, many students study online rather than in a classroom.", "Some people think this is the future of education, while others prefer traditional schools.", "This essay will discuss both views.", "In my opinion, a mix of both is the best solution."],
              explain: "Тема → два мнения → что будет в эссе → твоё мнение." },
            { type: 'input', q: "Complete with one word: <i>___ online lessons are convenient, many students miss their friends.</i> (meaning: Хотя)", answer: ["although", "though", "while", "whilst"],
              explain: "<i>Although</i> — «хотя», вводит противопоставление в одном предложении." },
            { type: 'choice', q: "Which sentence is an example of a <b>complex</b> sentence (good for the Grammar score)?", options: ["I like school.", "Online learning is popular.", "Students who study online can choose their own pace.", "It is good. It is bad."], answer: 2,
              explain: "Придаточное <i>who study online</i> делает предложение сложным." },
            { type: 'essay', prompt: "<b>Task 2.</b> Some people believe that children should learn to use computers and AI tools from a very young age. Others think that young children should focus on reading, writing and playing outside. Discuss both views and give your own opinion.", minWords: 200,
              tips: ["Task Response: обе стороны раскрыты + твоё мнение ясно", "Coherence: 4 абзаца, связки On the other hand / Furthermore / In conclusion", "Lexical Resource: синонимы — children / youngsters / kids; computers / digital devices", "Grammar: хотя бы 2 предложения с although / which / if"],
              sample: `<p>Technology is now part of almost every job, so some people think that children should start using computers and AI tools as early as possible. Others, however, believe that young children need books, pencils and outdoor games more than screens. This essay will discuss both views, and I will argue that basic skills should come first.</p>
<p>On the one hand, there are clear advantages to learning digital skills early. Children who use computers from a young age often become confident with new programs, which may help them in their future careers. Furthermore, educational apps can make subjects like maths more exciting, because they give instant feedback and turn practice into a game.</p>
<p>On the other hand, many teachers and parents worry that screens replace important experiences. Reading paper books and writing by hand develop concentration and memory, while playing outside helps children stay healthy and learn to cooperate with others. If a child spends hours in front of a tablet, they may miss these essential activities.</p>
<p>In conclusion, although digital skills are useful, I believe that young children should first focus on reading, writing and physical play. Computers and AI tools can be introduced gradually, once these foundations are strong.</p>` },
          ]
        },
        {
          id: 'english-u2-l6', title: 'Будущее время и модальные глаголы', minutes: 15, skill: 'grammar',
          theory: `<p><b>Три способа говорить о будущем:</b></p>
<ul><li><b>will</b> — решение в момент речи, обещание, предсказание-мнение: <i>I'm cold. — I'<b>ll close</b> the window. I think robots <b>will</b> do more jobs.</i></li>
<li><b>be going to</b> — план, который уже есть; или прогноз по признакам: <i>I'<b>m going to</b> study medicine. Look at the clouds — it'<b>s going to</b> rain.</i></li>
<li><b>Present Continuous</b> — договорённость с конкретным временем: <i>I'<b>m meeting</b> Aida at 5.</i></li></ul>
<p><b>Модальные глаголы</b> (после них — глагол без to):</p>
<ul><li><b>must</b> — должна (правило, сильная необходимость); <b>mustn't</b> — нельзя!</li>
<li><b>have to</b> — приходится (из-за внешних обстоятельств); <b>don't have to</b> — не обязательно</li>
<li><b>should</b> — следует (совет)</li>
<li><b>might / may</b> — может быть (возможность)</li>
<li><b>can / could</b> — умение, возможность, вежливая просьба</li></ul>
<p>⚠️ <i>mustn't</i> ≠ <i>don't have to</i>: <i>You <b>mustn't</b> run here</i> (запрещено) — <i>You <b>don't have to</b> come</i> (не обязательно).</p>`,
          exercises: [
            { type: 'choice', q: "— The phone is ringing! — OK, I ___ answer it.", options: ["will", "am going to", "am answering", "answer"], answer: 0,
              explain: "Решение принято прямо сейчас → <i>will</i> (I'll answer it)." },
            { type: 'choice', q: "I've bought a new notebook because I ___ start a diary.", options: ["will", "am going to", "might to", "must to"], answer: 1,
              explain: "План уже был (тетрадь купила заранее) → <i>be going to</i>." },
            { type: 'choice', q: "Look at that dark sky! It ___ rain.", options: ["is going to", "will to", "rains", "must"], answer: 0,
              explain: "Прогноз по видимым признакам → <i>is going to</i>." },
            { type: 'choice', q: "You ___ use your phone during the exam. It's against the rules.", options: ["don't have to", "might", "should", "mustn't"], answer: 3,
              explain: "Запрет → <i>mustn't</i>. <i>Don't have to</i> означало бы «не обязательно»." },
            { type: 'choice', q: "Tomorrow is Sunday, so I ___ get up early.", options: ["don't have to", "mustn't", "can't", "shouldn't to"], answer: 0,
              explain: "Не обязательно вставать рано → <i>don't have to</i>." },
            { type: 'input', q: "Give advice with one modal verb: <i>You look tired. You ___ go to bed earlier.</i>", answer: ["should", "ought to"],
              explain: "Совет → <i>should</i> (или <i>ought to</i>)." },
            { type: 'input', q: "Complete: <i>I'm not sure, but I ___ visit my cousins next week.</i> (= возможно)", answer: ["might", "may", "could"],
              explain: "Неуверенность → <i>might / may / could</i>." },
            { type: 'order', q: "Put the words in order.", words: ["We", "are", "flying", "to", "Istanbul", "on", "Friday."],
              explain: "Present Continuous для договорённости с конкретным временем." },
          ]
        },
        {
          id: 'english-u2-l7', title: 'Reading: The Lake That Never Freezes', minutes: 20, skill: 'reading',
          theory: `<p>Задание <b>Sentence completion</b> — закончи предложение словами из текста.</p>
<ul><li>Предложение в задании — перефразированный кусок текста. Найди это место.</li>
<li>Проверь, что после вставки предложение грамматически правильное.</li></ul>
<p>Словарь экологии: <i>ecosystem</i> — экосистема, <i>species</i> — вид (животных), <i>pollution</i> — загрязнение, <i>sewage</i> — сточные воды, <i>endangered</i> — под угрозой исчезновения, <i>sustainable</i> — устойчивый, не вредящий природе.</p>`,
          article: `<h3>The Lake That Never Freezes</h3>
<p>Lake Issyk-Kul in north-eastern Kyrgyzstan is one of the largest mountain lakes on Earth. It lies about 1,600 metres above sea level and is surrounded by the snowy peaks of the Tien Shan. The lake is around 180 kilometres long and, in some places, more than 600 metres deep. Its name is usually translated as “warm lake”, and there is a good reason for this: even in the coldest winters, Issyk-Kul does not freeze.</p>
<p>Scientists explain this surprising fact in several ways. Firstly, the lake is so deep that it stores a huge amount of heat from the summer sun. Secondly, the water is slightly salty, and salty water freezes at a lower temperature than fresh water. Many rivers and streams flow into Issyk-Kul, but no river flows out of it. Water leaves the lake only by evaporation, which leaves the salt behind.</p>
<p>The lake and its shores are home to a rich ecosystem. Rare fish species live in its clear waters, and thousands of water birds spend the winter there because the lake stays open. Because of its importance, the area is protected as a biosphere reserve, which means people try to balance nature protection with farming, tourism and everyday life.</p>
<p>However, the lake faces serious problems. In the past, fish that were not native to Issyk-Kul were added to the lake, and some of them competed with local species for food. Overfishing has also reduced the number of several native fish. Today, the biggest worry for many ecologists is pollution. Every summer, hundreds of thousands of tourists come to the beaches. New hotels and guest houses appear quickly, but not all of them have proper systems for cleaning sewage. Plastic bottles and bags left on the beaches can also end up in the water.</p>
<p>Climate change adds another threat. The glaciers in the mountains around the lake are getting smaller. For now, melting ice brings extra water into the rivers, but in the long term, smaller glaciers may mean less water for the lake and for the farms around it.</p>
<p>Many local people are trying to protect Issyk-Kul. Volunteers organise beach clean-ups, and some schools teach students to measure water quality. Some guest houses now offer sustainable tourism: they reduce plastic, sort rubbish and teach visitors about the lake's wildlife. Ecologists say that small actions, if many people do them, can make a big difference. The future of the “warm lake” depends on the choices people make today.</p>`,
          exercises: [
            { type: 'input', q: "ONE WORD: Water leaves the lake only through ___.", answer: ["evaporation"],
              explain: "<i>Water leaves the lake only by evaporation</i> — испарение." },
            { type: 'choice', q: "Which is NOT given as a reason why the lake doesn't freeze?", options: ["It is very deep.", "Its water is slightly salty.", "Hot springs heat the water.", "It stores heat from the summer."], answer: 2,
              explain: "Про горячие источники в тексте нет. Остальное — глубина, соль, накопленное тепло — упомянуто." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Several rivers flow out of Issyk-Kul.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>No river flows out of it</i> → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Water birds come to the lake in winter because it does not freeze.", options: ["True", "False", "Not Given"], answer: 0,
              explain: "<i>thousands of water birds spend the winter there because the lake stays open</i> → True." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> The number of tourists has doubled in the last five years.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "Сказано только «сотни тысяч туристов» — о росте за пять лет ничего нет → Not Given." },
            { type: 'input', q: "NO MORE THAN TWO WORDS: According to many ecologists, the biggest worry today is ___.", answer: ["pollution"],
              explain: "<i>the biggest worry for many ecologists is pollution</i>." },
            { type: 'choice', q: "What may happen in the long term because of smaller glaciers?", options: ["More floods every year", "Less water for the lake and farms", "Colder winters", "More fish species"], answer: 1,
              explain: "<i>smaller glaciers may mean less water for the lake and for the farms</i>." },
            { type: 'choice', q: "The word <b>native</b> (fish) means…", options: ["living there naturally from the beginning", "very large", "dangerous", "bought in a shop"], answer: 0,
              explain: "<b>Native</b> species — местные, коренные виды, живущие там изначально." },
          ]
        },
        {
          id: 'english-u2-l8', title: 'Listening: экскурсия и заполнение формы', minutes: 15, skill: 'listening',
          theory: `<p>Задание <b>Form completion</b>: ты заполняешь анкету по разговору. Пиши ровно то, что слышишь.</p>
<ul><li>Внимательно слушай, если человек говорит: <i>“Actually, ...”, “Sorry, I mean...”, “No, wait...”</i> — дальше будет правильный ответ.</li>
<li>Электронная почта: <i>at</i> = @, <i>dot</i> = точка, <i>underscore</i> = _.</li>
<li>Двойные буквы произносят: <i>double L</i> = LL.</li></ul>`,
          exercises: [
            { type: 'listen', text: "Woman: Hello, Green Volunteers. Man: Hi, I'd like to join the beach clean-up on Saturday. Woman: Great. What's your name? Man: Bolot Sydykov. Woman: And your age? Man: I'm fifteen. Woman: Perfect, the minimum age is fourteen. We meet at nine at the main pier.",
              q: "What is the minimum age to join?", options: ["Thirteen", "Sixteen", "Fifteen", "Fourteen"], answer: 3,
              explain: "<i>The minimum age is fourteen.</i> Пятнадцать — это возраст Болота." },
            { type: 'listen', text: "Woman: Hello, Green Volunteers. Man: Hi, I'd like to join the beach clean-up on Saturday. Woman: Great. What's your name? Man: Bolot Sydykov. Woman: And your age? Man: I'm fifteen. Woman: Perfect, the minimum age is fourteen. We meet at nine at the main pier.",
              q: "Where will the volunteers meet?", options: ["At the main pier", "At the bus station", "At the hotel", "At the school"], answer: 0,
              explain: "<i>We meet at nine at the main pier.</i> Pier — пирс, причал." },
            { type: 'listen', text: "Woman: Could I have your email address? Man: Sure, it's bolot underscore green at mail dot kg. Woman: Thanks. Please bring gloves. We'll give you bags and water.",
              q: "What should Bolot bring?", options: ["Bags", "Water", "Gloves", "A hat"], answer: 2,
              explain: "<i>Please bring gloves. We'll give you bags and water.</i>" },
            { type: 'listen', text: "Welcome to the Museum of Natural History. On the ground floor you'll find the dinosaur hall. The first floor is about the mountains of Central Asia, and the second floor has our new space exhibition. The café is next to the gift shop near the main entrance.",
              q: "Which floor has the space exhibition?", options: ["The ground floor", "The first floor", "The second floor", "The third floor"], answer: 2,
              explain: "<i>The second floor has our new space exhibition.</i>" },
            { type: 'listen', text: "In today's short talk I'll explain why recycling one aluminium can is so useful. Making a can from recycled metal uses about ninety-five percent less energy than making it from new materials. And aluminium can be recycled again and again without losing quality.",
              q: "How much less energy does recycling an aluminium can use?", options: ["About 5 percent", "About 50 percent", "About 59 percent", "About 95 percent"], answer: 3,
              explain: "<i>about ninety-five percent less energy</i>." },
            { type: 'dictation', text: "The beach clean-up starts at nine in the morning.", explain: "<i>Clean-up</i> пишется через дефис, но в диктанте знаки препинания не проверяются." },
            { type: 'dictation', text: "Plastic can stay in the environment for hundreds of years.", explain: "<i>Environment</i> — не пропусти букву <b>n</b> в середине: envi<b>ron</b>ment." },
          ]
        },
        {
          id: 'english-u2-l9', title: 'Speaking Part 2: навык, которому я научилась', minutes: 15, skill: 'speaking',
          theory: `<p>Чтобы говорить 2 минуты и не замолкать, используй <b>время и последовательность</b>:</p>
<ul><li><i>At first, ... Then, ... After a while, ... Eventually, ...</i></li>
<li><i>It took me about ... to ...</i> — У меня ушло ... на то, чтобы...</li>
<li><i>The hardest part was...</i> — Самым сложным было...</li>
<li><i>I've been doing it for ... since ...</i> — Present Perfect Continuous: я занимаюсь этим уже...</li>
<li><i>Looking back, I realise that...</i> — Оглядываясь назад, я понимаю...</li></ul>
<p>Если забыла слово — опиши его: <i>it's a kind of..., it's something you use to...</i>. Это нормально и даже ценится.</p>`,
          exercises: [
            { type: 'speak', prompt: `<b>Part 2 — Cue card.</b> Describe a skill you learned that you are proud of.<br>You should say:<ul><li>what the skill is</li><li>when and how you learned it</li><li>what difficulties you had</li></ul>and explain why you are proud of it.`, seconds: 120,
              tips: ["Используй слова последовательности: At first, Then, Eventually", "Есть фраза 'The hardest part was...'", "Смешивай Past Simple и Present Perfect", "Закончи объяснением, почему гордишься"] },
            { type: 'speak', prompt: `<b>Part 2 — Cue card.</b> Describe a piece of technology you use every day.<br>You should say:<ul><li>what it is</li><li>how long you have had it</li><li>what you use it for</li></ul>and explain how your life would be different without it.`, seconds: 120,
              tips: ["Present Perfect: I've had it for...", "Второй условный: Without it, I would...", "Минимум 3 разных способа использования"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Is it better to learn new skills from a teacher or from the internet?", seconds: 60,
              tips: ["Сравни оба варианта", "Используй 'whereas' или 'while'", "Дай итоговое мнение"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "The hardest part was staying motivated.", seconds: 10,
              tips: ["hardest — британское [ɑː], r не читается", "motivated — MO-ti-va-ted"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "I've been practising for almost two years.", seconds: 10,
              tips: ["I've — короткое, слитно", "almost — ударение на первый слог: AL-most"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "Looking back, I realise it was worth it.", seconds: 10,
              tips: ["worth — звук th на конце", "realise — RE-a-lise"] },
          ]
        },
        {
          id: 'english-u2-l10', title: 'Writing Task 1: линейный график', minutes: 20, skill: 'writing',
          theory: `<p>Линейный график показывает <b>изменения во времени</b>. Главное — описать тенденции, а не перечислять все числа подряд.</p>
<p><b>Две конструкции</b> — чередуй их:</p>
<ul><li>глагол + наречие: <i>The number of users <b>increased sharply</b>.</i></li>
<li>прилагательное + существительное: <i>There was <b>a sharp increase</b> in the number of users.</i></li></ul>
<p>Предлоги: <i>rose <b>from</b> 10 <b>to</b> 50</i>; <i>rose <b>by</b> 40</i> (на сколько); <i>peaked <b>at</b> 80</i> (достиг пика); <i><b>between</b> 2018 <b>and</b> 2022</i>.</p>
<p>Ещё полезно: <i>fluctuate</i> (колебаться), <i>level off</i> (выровняться), <i>reach a peak</i>.</p>`,
          exercises: [
            { type: 'choice', q: "Sales went from 20 to 60. Sales rose ___ 40.", options: ["to", "at", "by", "on"], answer: 2,
              explain: "<i>By</i> — «на сколько»: выросли на 40." },
            { type: 'choice', q: "Transform: <i>Visitors decreased slightly.</i> → <i>There was a ___ in visitors.</i>", options: ["slightly decrease", "slight decrease", "slight decreased", "decrease slight"], answer: 1,
              explain: "Прилагательное + существительное: <i>a slight decrease</i>." },
            { type: 'input', q: "One word: <i>The temperature reached a ___ of 35°C in July.</i> (самая высокая точка)", answer: ["peak", "high", "maximum"],
              explain: "<i>Reach a peak</i> — достичь пика." },
            { type: 'choice', q: "The line goes up and down many times. Which verb describes this?", options: ["level off", "remain stable", "plunge", "fluctuate"], answer: 3,
              explain: "<i>Fluctuate</i> — колебаться." },
            { type: 'essay', prompt: `<b>Task 1.</b> The information below shows the average number of hours per week that teenagers in one city spent on three activities between 2016 and 2024.<br><ul><li><b>Social media:</b> 2016 — 6 hours; 2020 — 14 hours; 2024 — 18 hours</li><li><b>Reading books:</b> 2016 — 7 hours; 2020 — 5 hours; 2024 — 4 hours</li><li><b>Sport:</b> 2016 — 5 hours; 2020 — 3 hours (because of lockdowns); 2024 — 5 hours</li></ul>Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`, minWords: 150,
              tips: ["Есть overview: соцсети резко выросли, чтение снизилось, спорт вернулся к прежнему уровню", "Используй обе конструкции: rose sharply / a sharp rise", "Правильные предлоги from...to, by, between", "Прошедшее время (данные 2016–2024)", "Никакого личного мнения"] },
          ]
        },
      ]
    },
// ================= UNIT 3 =================
    {
      id: 'english-u3', level: 3, title: 'Мир будущего (B1+–B2)',
      lessons: [
        {
          id: 'english-u3-l1', title: 'Условные предложения 0–3', minutes: 20, skill: 'grammar',
          theory: `<table><tr><th>Тип</th><th>Схема</th><th>Смысл</th></tr>
<tr><td><b>0</b></td><td>If + Present, Present</td><td>Всегда так (факт): <i>If you heat ice, it <b>melts</b>.</i></td></tr>
<tr><td><b>1</b></td><td>If + Present, will + V</td><td>Реальное будущее: <i>If it rains, we'<b>ll stay</b> home.</i></td></tr>
<tr><td><b>2</b></td><td>If + Past, would + V</td><td>Нереально/маловероятно сейчас: <i>If I <b>had</b> wings, I <b>would fly</b>.</i></td></tr>
<tr><td><b>3</b></td><td>If + had V3, would have V3</td><td>Нереальное прошлое (уже не изменить): <i>If I <b>had studied</b>, I <b>would have passed</b>.</i></td></tr></table>
<p>⚠️ После <b>if</b> не ставим <b>will</b>: <s>If it will rain</s> → <i>If it rains</i>.</p>
<p>Во втором типе часто <i>If I <b>were</b> you, I would...</i> — совет.</p>
<p><b>Unless</b> = if not: <i>You won't pass <b>unless</b> you practise.</i></p>`,
          exercises: [
            { type: 'choice', q: "If you mix blue and yellow, you ___ green.", options: ["got", "would get", "get", "had got"], answer: 2,
              explain: "Тип 0 — всегда верный факт: Present + Present." },
            { type: 'choice', q: "If she ___ harder, she will get into the robotics team.", options: ["trains", "will train", "trained", "had trained"], answer: 0,
              explain: "Тип 1: после <i>if</i> — Present Simple, без will." },
            { type: 'choice', q: "If I ___ you, I would apologise to her.", options: ["were", "am", "will be", "had been"], answer: 0,
              explain: "Совет во 2-м типе: <i>If I were you</i>." },
            { type: 'choice', q: "If we had left earlier, we ___ the train.", options: ["wouldn't miss", "won't miss", "didn't miss", "wouldn't have missed"], answer: 3,
              explain: "Тип 3 — нереальное прошлое: <i>would have + V3</i>." },
            { type: 'input', q: "Complete (type 2): <i>If I (have) more free time, I would learn Korean.</i>", answer: ["had"],
              explain: "Второй тип: If + Past Simple → <i>had</i>." },
            { type: 'input', q: "Complete (type 3): <i>She would have won if she (not / fall).</i>", answer: ["hadn't fallen", "had not fallen"],
              explain: "If + had + V3: <i>hadn't fallen</i> (fall — fell — fallen)." },
            { type: 'input', q: "One word meaning “if not”: <i>You will be late ___ you hurry.</i>", answer: ["unless"],
              explain: "<i>Unless you hurry</i> = <i>if you don't hurry</i>." },
            { type: 'order', q: "Put the words in order (type 2).", words: ["What", "would", "you", "do", "if", "you", "found", "a", "wallet?"],
              explain: "Вопрос во втором типе: <i>What would you do if you found...?</i>" },
          ]
        },
        {
          id: 'english-u3-l2', title: 'Reading: How Do Chatbots Learn to Talk?', minutes: 25, skill: 'reading',
          theory: `<p>На уровне B2 тексты длиннее, а вопросы — хитрее. Стратегия:</p>
<ol><li><b>Skimming</b> (1–2 минуты): быстро пробеги глазами, чтобы понять общую тему каждого абзаца.</li>
<li><b>Читай вопросы</b> и подчёркивай ключевые слова.</li>
<li><b>Scanning</b>: ищи нужное место и читай его внимательно.</li></ol>
<p>Для T/F/NG помни: слова <i>all, always, only, never</i> в утверждении часто делают его False или Not Given.</p>
<p>Словарь: <i>predict</i> — предсказывать, <i>pattern</i> — закономерность, <i>reliable</i> — надёжный, <i>bias</i> — предвзятость, <i>fabricate</i> — выдумывать.</p>`,
          article: `<h3>How Do Chatbots Learn to Talk?</h3>
<p><b>A.</b> Just a few years ago, talking to a computer felt like talking to a vending machine: you could only choose from a short list of commands. Today, millions of people chat with AI assistants that can explain physics, write poems and help plan a holiday. Many users find it hard to believe that there is no person typing on the other side. So how do these systems actually work?</p>
<p><b>B.</b> Most modern chatbots are built on what scientists call large language models. The basic idea is surprisingly simple. During training, the model is shown enormous amounts of text — books, articles, websites — and given one task again and again: predict the next word. If it sees “The capital of France is…”, it should learn that “Paris” is very likely to come next. After billions of examples, the model becomes extremely good at noticing patterns in language, from grammar to facts to the style of a scientific report.</p>
<p><b>C.</b> Prediction alone, however, does not make a helpful assistant. A model trained only on internet text might continue a question with another question, or copy the rude tone of some online comments. That is why developers add a second stage of training. People write examples of good answers and rate the model's responses, and the system gradually learns to be more helpful, polite and careful.</p>
<p><b>D.</b> Despite their impressive abilities, chatbots have important weaknesses. Because they generate text by predicting what sounds likely, they sometimes produce statements that sound confident but are simply wrong. Researchers call this “hallucination”. A chatbot might, for example, invent the title of a book that does not exist or give an incorrect date. It is not lying in the human sense; it has no intention to deceive. But the result can still be misleading.</p>
<p><b>E.</b> Another concern is bias. If the texts used in training contain unfair stereotypes about certain groups of people, the model may repeat them. Companies try to reduce this problem, but it is difficult to remove completely, since the training data comes from human writing, with all its imperfections.</p>
<p><b>F.</b> So should students use AI for their studies? Many teachers believe the answer is yes — but wisely. A chatbot can be an excellent partner for practising a language, checking an explanation or generating ideas. However, it should not replace your own thinking. Experts recommend three habits: check important facts in reliable sources, ask the AI to explain its reasoning, and use it to learn rather than to copy. Used in this way, AI can become a powerful tool rather than a shortcut that weakens your skills.</p>`,
          exercises: [
            { type: 'choice', q: "Choose the best heading for paragraph <b>B</b>.", options: ["Learning by guessing the next word", "A second stage of training", "When AI gets facts wrong", "Advice for students"], answer: 0,
              explain: "Абзац B объясняет основную идею: модель учится предсказывать следующее слово." },
            { type: 'choice', q: "Choose the best heading for paragraph <b>C</b>.", options: ["Unfair stereotypes", "Teaching the model good manners", "Computers like vending machines", "Why books are important"], answer: 1,
              explain: "Абзац C — о втором этапе обучения, когда модель учат быть вежливой и полезной." },
            { type: 'choice', q: "Choose the best heading for paragraph <b>D</b>.", options: ["How chatbots deceive people on purpose", "Rating responses", "The history of AI", "Confident but incorrect"], answer: 3,
              explain: "Абзац D — о «галлюцинациях»: уверенно, но неверно. Вариант «обманывают нарочно» — ловушка: в тексте сказано <i>no intention to deceive</i>." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Chatbots hallucinate because they want to trick users.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>It is not lying in the human sense; it has no intention to deceive</i> → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Bias in AI models can be removed completely with modern technology.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>It is difficult to remove completely</i> → утверждение противоречит тексту → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> The first chatbot was created in the 1960s.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "История первых чат-ботов в тексте не упоминается → Not Given (даже если ты это знаешь из других источников!)." },
            { type: 'input', q: "ONE WORD from the text: What do researchers call confident but wrong answers?", answer: ["hallucination", "hallucinations"],
              explain: "<i>Researchers call this “hallucination”</i>." },
            { type: 'choice', q: "Which habit is recommended in paragraph F?", options: ["Using AI to write all homework", "Never using AI", "Checking important facts in reliable sources", "Trusting AI more than teachers"], answer: 2,
              explain: "<i>check important facts in reliable sources</i> — одна из трёх привычек." },
          ]
        },
        {
          id: 'english-u3-l3', title: 'Listening: учебная дискуссия и лекция', minutes: 20, skill: 'listening',
          theory: `<p>IELTS Listening Part 3 — разговор двух-трёх студентов о проекте. Здесь важно понимать <b>мнения</b>, а не только факты.</p>
<ul><li>Согласие: <i>Exactly. / That's a good point. / I couldn't agree more.</i></li>
<li>Несогласие: <i>I'm not so sure. / I see what you mean, but... / Actually, I think...</i></li>
<li>Если один говорит идею, а второй её отвергает — эта идея обычно <b>не</b> ответ.</li></ul>`,
          exercises: [
            { type: 'listen', text: "Kerim: So, for our presentation on renewable energy, I think we should focus on solar power. Alina: Hmm, I'm not so sure. Everyone will choose solar. What about hydropower? Kyrgyzstan gets most of its electricity from rivers. Kerim: That's a good point. It's more relevant to our country, too. Let's do that.",
              q: "What topic do the students finally choose?", options: ["Solar power", "Wind power", "Hydropower", "Nuclear power"], answer: 2,
              explain: "Керим предложил солнечную энергию, Алина — гидроэнергию, и Керим согласился: <i>Let's do that</i>." },
            { type: 'listen', text: "Kerim: So, for our presentation on renewable energy, I think we should focus on solar power. Alina: Hmm, I'm not so sure. Everyone will choose solar. What about hydropower? Kyrgyzstan gets most of its electricity from rivers. Kerim: That's a good point. It's more relevant to our country, too. Let's do that.",
              q: "Why does Alina not want to choose solar power?", options: ["Other students will probably choose it.", "It is too expensive.", "It doesn't work in winter.", "The teacher doesn't like it."], answer: 0,
              explain: "<i>Everyone will choose solar</i> — все выберут эту тему." },
            { type: 'listen', text: "Alina: How should we divide the work? Kerim: I could do the research on dams, and you could design the slides. Alina: Actually, I'd rather do the research. I'm better at finding statistics. You're more creative with design. Kerim: Fair enough.",
              q: "What will Alina do?", options: ["Design the slides", "Do the research", "Give the whole talk", "Interview an engineer"], answer: 1,
              explain: "Керим сначала предложил наоборот, но Алина говорит: <i>I'd rather do the research</i>, и он соглашается." },
            { type: 'listen', text: "Good afternoon. Today's lecture is about memory. Many students believe that reading a textbook several times is the best way to remember information. However, research shows that a technique called retrieval practice is far more effective. This simply means testing yourself, for example with flashcards, instead of rereading. Another useful method is spacing: studying a topic in short sessions over several days rather than all at once.",
              q: "According to the lecturer, which method is LESS effective?", options: ["Testing yourself", "Using flashcards", "Rereading the textbook", "Studying over several days"], answer: 2,
              explain: "Лектор говорит, что многие считают перечитывание лучшим, <i>however</i> самопроверка гораздо эффективнее." },
            { type: 'listen', text: "Good afternoon. Today's lecture is about memory. Many students believe that reading a textbook several times is the best way to remember information. However, research shows that a technique called retrieval practice is far more effective. This simply means testing yourself, for example with flashcards, instead of rereading. Another useful method is spacing: studying a topic in short sessions over several days rather than all at once.",
              q: "What does “spacing” mean?", options: ["Studying in a quiet space", "Studying everything at once", "Leaving space in your notes", "Studying in short sessions over several days"], answer: 3,
              explain: "<i>studying a topic in short sessions over several days rather than all at once</i>." },
            { type: 'dictation', text: "Retrieval practice is more effective than rereading.", explain: "<i>Retrieval</i> — извлечение (из памяти). <i>Rereading</i> — перечитывание." },
            { type: 'dictation', text: "Kyrgyzstan produces most of its electricity from rivers.", explain: "<i>Electricity</i> — e-lec-TRI-ci-ty." },
            { type: 'dictation', text: "I see what you mean, but I'm not completely convinced.", explain: "Вежливое несогласие — полезная фраза для Speaking." },
          ]
        },
        {
          id: 'english-u3-l4', title: 'Speaking Part 3: общество и экология', minutes: 20, skill: 'speaking',
          theory: `<p>Для высокого балла в Part 3 нужно <b>развивать</b> ответ: мнение → причина → пример → следствие или контраргумент.</p>
<ul><li>Осторожные формулировки (hedging): <i>It seems to me that..., It's likely that..., To some extent...</i></li>
<li>Причина и следствие: <i>This is mainly due to..., As a consequence, ..., This leads to...</i></li>
<li>Обобщение: <i>Generally speaking, ..., In most cases, ...</i></li>
<li>Взгляд в будущее: <i>In the long run, ..., I'd expect that in the future...</i></li>
<li>Признать другую сторону: <i>Admittedly, ..., That said, ...</i></li></ul>`,
          exercises: [
            { type: 'speak', prompt: "<b>Part 3.</b> Whose responsibility is it to protect the environment — governments, companies or individuals?", seconds: 90,
              tips: ["Рассмотри минимум две стороны", "Используй hedging: To some extent..., It seems to me...", "Приведи пример (пластик, транспорт, Иссык-Куль)", "Закончи чётким выводом"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Do you think tourism does more good or harm to small communities?", seconds: 90,
              tips: ["Плюсы: работа, доход, обмен культурами", "Минусы: мусор, рост цен, потеря традиций", "Фраза 'That said, ...' для перехода", "Предложи решение: sustainable tourism"] },
            { type: 'speak', prompt: "<b>Part 3.</b> How might artificial intelligence change the jobs people do in the next twenty years?", seconds: 90,
              tips: ["Используй будущее: will, is likely to, might", "Назови профессии, которые изменятся, и новые профессии", "Используй условное предложение: If AI..., people would/will..."] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "Admittedly, there are some disadvantages as well.", seconds: 10,
              tips: ["admittedly — ad-MIT-ted-ly", "disadvantages — dis-ad-VAN-ta-ges"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "In the long run, this could lead to serious environmental problems.", seconds: 12,
              tips: ["environmental — en-vi-ron-MEN-tal", "serious — SE-ri-ous"] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "Generally speaking, young people are more open to new technology.", seconds: 12,
              tips: ["generally — GE-ne-ral-ly", "technology — tech-NO-lo-gy"] },
          ]
        },
        {
          id: 'english-u3-l5', title: 'Writing Task 2: проблема и решение', minutes: 25, skill: 'writing',
          theory: `<p>Тип эссе <b>Problem / Solution</b>: «What are the causes/problems? What solutions can you suggest?»</p>
<ol><li><b>Введение</b>: тема своими словами + «This essay will examine the main causes and suggest some solutions».</li>
<li><b>Причины/проблемы</b>: 2 причины с объяснением и примером.</li>
<li><b>Решения</b>: 2 решения, связанные с причинами (кто и что должен сделать).</li>
<li><b>Вывод</b>: кратко повтори.</li></ol>
<p>Лексика: <i>a major cause of, contribute to, lead to, result in</i>; решения: <i>one effective measure would be to..., governments could..., it is essential that...</i></p>
<p><b>Уровень B2:</b> Task Response — ответь на <b>обе</b> части вопроса; Coherence — каждое решение связано с проблемой; Lexical — точные слова (<i>tackle, reduce, encourage</i>); Grammar — пассив, условные, придаточные.</p>`,
          exercises: [
            { type: 'choice', q: "Choose the most academic option: <i>Air pollution ___ health problems such as asthma.</i>", options: ["makes", "does", "leads to", "gives"], answer: 2,
              explain: "<i>Lead to</i> — приводить к. Точное академичное сочетание." },
            { type: 'choice', q: "Which collocation is correct?", options: ["tackle a problem", "make a solution", "do a problem", "take a cause"], answer: 0,
              explain: "<i>Tackle a problem</i> — браться за решение проблемы. Решение — <i>find a solution</i>." },
            { type: 'order', q: "Put the body paragraph in order.", words: ["One effective solution would be to improve public transport.", "If buses were cleaner, faster and cheaper, more people would leave their cars at home.", "For instance, several cities have introduced electric buses and dedicated bus lanes.", "As a result, traffic jams and air pollution could be significantly reduced."],
              explain: "Решение → объяснение (условное предложение) → пример → результат." },
            { type: 'input', q: "One word: <i>Heavy traffic ___ to air pollution in many cities.</i> (вносит вклад)", answer: ["contributes"],
              explain: "<i>Contribute to</i> — способствовать, вносить вклад. Подлежащее <i>traffic</i> — ед. ч., поэтому <i>contributes</i>." },
            { type: 'essay', prompt: "<b>Task 2.</b> In many cities, the air is becoming more polluted every year. What are the main causes of this problem, and what measures could be taken to solve it?", minWords: 250,
              tips: ["Task Response: и причины, и решения раскрыты полностью", "Coherence: решения логически связаны с причинами", "Lexical Resource: lead to, contribute to, tackle, emissions, measures", "Grammar: пассив (should be introduced), условные (If..., would...), придаточные (which, who)", "Объём не меньше 250 слов"],
              sample: `<p>Air quality in many cities around the world is getting worse, and residents of places such as Bishkek can often see a grey cloud of smog in winter. This essay will examine the main causes of this problem and suggest some measures that could help to tackle it.</p>
<p>The first major cause is the growing number of vehicles. As cities expand and incomes rise, more families buy cars, many of which are old and produce high levels of emissions. In addition, traffic jams mean that engines run for longer, which increases pollution even further. The second cause is the way homes are heated. In winter, many households burn coal or even rubbish in stoves, releasing smoke and harmful particles directly into the air that people breathe.</p>
<p>There are, however, several practical solutions. Firstly, governments should invest in clean and reliable public transport. If buses were modern, frequent and affordable, many people would leave their cars at home, and the number of vehicles on the roads would fall. Strict rules could also be introduced to stop the oldest and most polluting cars from being used. Secondly, the problem of home heating could be addressed by connecting more houses to central heating or by offering financial support to families who switch from coal to cleaner energy, such as electricity or gas.</p>
<p>In conclusion, air pollution in cities is mainly caused by heavy traffic and the burning of coal for heat. Although these problems are serious, they can be reduced if governments improve public transport and help households to use cleaner energy. Clean air is essential for public health, so these measures should be taken without delay.</p>` },
          ]
        },
        {
          id: 'english-u3-l6', title: 'Пассив, косвенная речь и придаточные', minutes: 20, skill: 'grammar',
          theory: `<p><b>Пассив</b> (be + V3) — важно действие, а не кто его сделал:</p>
<ul><li><i>Paper <b>was invented</b> in China.</i> — Бумага была изобретена в Китае.</li>
<li><i>The results <b>will be announced</b> tomorrow.</i> / <i>The bridge <b>is being built</b>.</i> / <i>Many species <b>have been found</b>.</i></li>
<li>Кто сделал — через <b>by</b>: <i>written <b>by</b> a student</i>.</li></ul>
<p><b>Косвенная речь</b> — время «сдвигается назад»:</p>
<ul><li><i>“I <b>am</b> tired.”</i> → She said (that) she <b>was</b> tired.</li>
<li><i>“I <b>will</b> help.”</i> → He said he <b>would</b> help.</li>
<li><i>“We <b>have finished</b>.”</i> → They said they <b>had finished</b>.</li>
<li>Вопросы — прямой порядок слов: <i>“Where do you live?”</i> → She asked where I <b>lived</b>.</li></ul>
<p><b>Придаточные (relative clauses):</b> <i>who</i> — о людях, <i>which</i> — о предметах, <i>where</i> — о месте, <i>whose</i> — чей.</p>
<p><b>Фразовые глаголы</b> — глагол + частица, смысл меняется: <i>give up</i> (бросить), <i>find out</i> (узнать), <i>carry out</i> (проводить — исследование), <i>come up with</i> (придумать).</p>`,
          exercises: [
            { type: 'choice', q: "The Burana Tower ___ about a thousand years ago.", options: ["built", "was built", "has built", "is building"], answer: 1,
              explain: "Башню построили (не она сама строила) → пассив в прошлом: <i>was built</i>." },
            { type: 'input', q: "Make it passive: <i>They are repairing the road.</i> → <i>The road ___ ___ repaired.</i> (2 words)", answer: ["is being"],
              explain: "Present Continuous Passive: <i>is being + V3</i>." },
            { type: 'choice', q: "“I will call you later,” Dana said. → Dana said she ___ me later.", options: ["will call", "called", "calls", "would call"], answer: 3,
              explain: "В косвенной речи <i>will</i> → <i>would</i>." },
            { type: 'choice', q: "He asked me where ___.", options: ["do I live", "did I live", "I lived", "I do live"], answer: 2,
              explain: "Косвенный вопрос — прямой порядок слов и сдвиг времени: <i>where I lived</i>." },
            { type: 'choice', q: "That's the scientist ___ discovered a new species of frog.", options: ["who", "which", "where", "whose"], answer: 0,
              explain: "О человеке → <i>who</i>." },
            { type: 'choice', q: "Karakol is the town ___ my grandparents live.", options: ["which", "who", "where", "whose"], answer: 2,
              explain: "О месте → <i>where</i>." },
            { type: 'input', q: "Phrasal verb (2 words): <i>Scientists ___ ___ an experiment to test the idea.</i> (провели)", answer: ["carried out"],
              explain: "<i>Carry out an experiment</i> — провести эксперимент." },
            { type: 'choice', q: "Don't ___ ! You're almost at the finish line.", options: ["give up", "find out", "look after", "turn on"], answer: 0,
              explain: "<i>Give up</i> — сдаваться, бросать." },
          ]
        },
        {
          id: 'english-u3-l7', title: 'Reading: Rubbish in Orbit', minutes: 25, skill: 'reading',
          theory: `<p>Задание <b>Summary completion</b>: дан краткий пересказ части текста с пропусками. Заполни их словами из текста.</p>
<ul><li>Сначала найди, какому абзацу соответствует пересказ.</li>
<li>Определи, какая часть речи нужна в пропуск (существительное? число? глагол?).</li>
<li>Пересказ использует синонимы — не ищи точные совпадения слов.</li></ul>
<p>Словарь: <i>orbit</i> — орбита, <i>debris</i> — обломки, <i>collision</i> — столкновение, <i>satellite</i> — спутник, <i>chain reaction</i> — цепная реакция.</p>`,
          article: `<h3>Rubbish in Orbit</h3>
<p>When we think about pollution, we usually imagine plastic in the ocean or smoke above a city. Yet one of the fastest-growing rubbish problems is happening hundreds of kilometres above our heads. Since the first satellite was launched in 1957, humans have sent thousands of objects into space, and many of them never came back. Old satellites that no longer work, empty rocket parts and tiny pieces of broken metal are all still circling the Earth. Together, they are known as space debris, or simply space junk.</p>
<p>The numbers are striking. Space agencies track tens of thousands of objects larger than a tennis ball, and scientists estimate that there are hundreds of millions of smaller fragments, many no bigger than a grain of sand. These pieces might seem harmless, but in orbit they travel at enormous speeds — often more than seven kilometres per second, many times faster than a bullet. At this speed, even a tiny fleck of paint can damage a spacecraft window, and a piece of metal the size of a coin could destroy a satellite.</p>
<p>The International Space Station regularly has to change its position to avoid passing too close to dangerous debris. Astronauts on board have sometimes been told to move into their spacecraft, ready to leave quickly, while a piece of junk passed nearby. Fortunately, there has never been a serious accident, but the risk is growing every year.</p>
<p>What worries scientists most is a scenario described in 1978 by an American scientist named Donald Kessler. He suggested that if there were enough objects in orbit, one collision could create thousands of new fragments. These fragments could then hit other satellites, creating even more debris, in a kind of chain reaction. In the worst case, some orbits could become so crowded with junk that they would be unusable for many years. This would be a disaster for modern life, because we depend on satellites for weather forecasts, navigation, television and the internet.</p>
<p>Engineers are now testing creative ways to clean up space. Some ideas include using nets or harpoons to catch dead satellites, sending small “space tugs” to pull old objects down so they burn up in the atmosphere, and attaching magnets to grab debris. Another important approach is prevention: new satellites are increasingly designed to leave orbit and burn up at the end of their working lives.</p>
<p>Space junk is a reminder that pollution does not stop at the edge of the sky. As more countries and private companies launch satellites, international cooperation will be essential to keep space safe for future generations.</p>`,
          exercises: [
            { type: 'input', q: "<b>Summary:</b> Space debris includes old satellites, parts of ___ and small pieces of metal. (ONE WORD)", answer: ["rockets", "rocket"],
              explain: "<i>empty rocket parts</i> — части ракет." },
            { type: 'input', q: "<b>Summary:</b> Objects in orbit often move at more than seven ___ per second. (ONE WORD)", answer: ["kilometres", "kilometers"],
              explain: "<i>more than seven kilometres per second</i>." },
            { type: 'input', q: "<b>Summary:</b> The idea of a dangerous chain reaction of collisions was described by Donald ___ in 1978. (ONE WORD)", answer: ["Kessler"],
              explain: "<i>an American scientist named Donald Kessler</i>." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> The International Space Station has been seriously damaged by space junk.", options: ["True", "False", "Not Given"], answer: 1,
              explain: "<i>There has never been a serious accident</i> → False." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Even very small pieces of debris can cause damage.", options: ["True", "False", "Not Given"], answer: 0,
              explain: "<i>even a tiny fleck of paint can damage a spacecraft window</i> → True." },
            { type: 'choice', q: "<b>True / False / Not Given:</b> Most space junk was produced by one country.", options: ["True", "False", "Not Given"], answer: 2,
              explain: "Какая страна произвела больше мусора, в тексте не сказано → Not Given." },
            { type: 'choice', q: "Which method of dealing with space junk is described as <b>prevention</b>?", options: ["Catching satellites with nets", "Using magnets", "Designing satellites to leave orbit at the end of their lives", "Sending space tugs"], answer: 2,
              explain: "<i>Another important approach is prevention: new satellites are increasingly designed to leave orbit...</i>" },
            { type: 'choice', q: "Why would a crowded orbit be a disaster for modern life?", options: ["Astronauts could not return to Earth.", "We need satellites for forecasts, navigation and the internet.", "The atmosphere would become polluted.", "Rockets would become more expensive."], answer: 1,
              explain: "<i>we depend on satellites for weather forecasts, navigation, television and the internet</i>." },
          ]
        },
        {
          id: 'english-u3-l8', title: 'Listening: лекции о спорте и мозге', minutes: 20, skill: 'listening',
          theory: `<p>IELTS Listening Part 4 — лекция без пауз. Помогает понимание <b>структуры лекции</b>:</p>
<ul><li>Новая часть: <i>Let's move on to..., Turning now to...</i></li>
<li>Важное: <i>The key point here is..., What's crucial is...</i></li>
<li>Пример: <i>To illustrate this, ..., Take ... for example.</i></li>
<li>Вывод: <i>To sum up, ..., So what this shows is...</i></li></ul>
<p>При заполнении пропусков проверяй лимит слов: если сказано ONE WORD ONLY, ответ из двух слов не засчитают.</p>`,
          exercises: [
            { type: 'listen', text: "Let's move on to the role of sleep in sport. In one well-known study, university basketball players were asked to sleep at least ten hours a night for several weeks. By the end of the study, their sprint times had improved and their shooting accuracy had increased by around nine percent. The key point here is that rest is not the opposite of training; it is part of training.",
              q: "What did the basketball players do in the study?", options: ["Trained twice a day", "Stopped training for weeks", "Changed their diet", "Slept at least ten hours a night"], answer: 3,
              explain: "<i>were asked to sleep at least ten hours a night</i>." },
            { type: 'listen', text: "Let's move on to the role of sleep in sport. In one well-known study, university basketball players were asked to sleep at least ten hours a night for several weeks. By the end of the study, their sprint times had improved and their shooting accuracy had increased by around nine percent. The key point here is that rest is not the opposite of training; it is part of training.",
              q: "What is the lecturer's key point?", options: ["Basketball is better than other sports.", "Athletes should train more.", "Rest is part of training.", "Sprinting improves shooting."], answer: 2,
              explain: "<i>The key point here is that rest is not the opposite of training; it is part of training.</i>" },
            { type: 'listen', text: "Turning now to the teenage brain. The part of the brain responsible for planning and controlling impulses, called the prefrontal cortex, continues to develop until people are around twenty-five. Meanwhile, the areas connected with emotions and rewards are very active during adolescence. To illustrate this, teenagers often take more risks when their friends are watching.",
              q: "Until about what age does the prefrontal cortex continue to develop?", options: ["Fifteen", "Eighteen", "Twenty-one", "Twenty-five"], answer: 3,
              explain: "<i>continues to develop until people are around twenty-five</i>." },
            { type: 'listen', text: "Turning now to the teenage brain. The part of the brain responsible for planning and controlling impulses, called the prefrontal cortex, continues to develop until people are around twenty-five. Meanwhile, the areas connected with emotions and rewards are very active during adolescence. To illustrate this, teenagers often take more risks when their friends are watching.",
              q: "What example does the lecturer give?", options: ["Teenagers take more risks when friends are watching.", "Teenagers sleep more at weekends.", "Teenagers forget things easily.", "Teenagers prefer sweet food."], answer: 0,
              explain: "<i>To illustrate this, teenagers often take more risks when their friends are watching.</i>" },
            { type: 'listen', text: "To sum up, there are three simple ways to protect your brain while studying: get enough sleep, take short breaks every forty-five minutes or so, and do some physical exercise, even if it's just a ten-minute walk. Surprisingly, drinking enough water also makes a measurable difference to concentration.",
              q: "How often does the lecturer suggest taking a short break?", options: ["Every ten minutes", "Every twenty-five minutes", "About every forty-five minutes", "Every two hours"], answer: 2,
              explain: "<i>take short breaks every forty-five minutes or so</i>. Десять минут — это прогулка." },
            { type: 'dictation', text: "Rest is not the opposite of training.", explain: "<i>Opposite</i> — противоположность, OP-po-site." },
            { type: 'dictation', text: "The prefrontal cortex continues to develop until the age of twenty-five.", explain: "<i>Prefrontal cortex</i> — префронтальная кора мозга." },
            { type: 'dictation', text: "Drinking enough water improves concentration.", explain: "<i>Enough</i> — [ɪˈnʌf], gh читается как f." },
          ]
        },
        {
          id: 'english-u3-l9', title: 'Speaking: пробный экзамен Part 1–3', minutes: 20, skill: 'speaking',
          theory: `<p>Полный IELTS Speaking длится 11–14 минут. Проведи его сама, по порядку, без остановок.</p>
<p><b>Как оценивают</b> (простыми словами):</p>
<ul><li><b>Fluency & Coherence</b> — говоришь ли ты плавно, без долгих пауз, и логично.</li>
<li><b>Lexical Resource</b> — разнообразие слов, устойчивые выражения.</li>
<li><b>Grammar</b> — разные времена и сложные предложения.</li>
<li><b>Pronunciation</b> — понятно ли тебя, правильные ударения и интонация.</li></ul>
<p>Совет: запиши себя на телефон и послушай — так легче заметить «э-э-э» и повторы.</p>`,
          exercises: [
            { type: 'speak', prompt: "<b>Part 1.</b> Do you enjoy spending time in nature? Where do you usually go?", seconds: 40,
              tips: ["Ответ + причина + пример", "Назови конкретное место (Ala-Archa, Issyk-Kul, Chon-Kemin)"] },
            { type: 'speak', prompt: "<b>Part 1.</b> Has the way you spend your free time changed since you were a child?", seconds: 40,
              tips: ["Сравни: When I was younger, I used to..., but now I...", "Конструкция used to — отличный плюс за грамматику"] },
            { type: 'speak', prompt: `<b>Part 2 — Cue card.</b> Describe an invention that you think has changed the world.<br>You should say:<ul><li>what the invention is</li><li>when and how it was invented (if you know)</li><li>how people use it</li></ul>and explain why you think it is so important.`, seconds: 120,
              tips: ["Используй пассив: it was invented..., it is used...", "Условное предложение: If it hadn't been invented, ...", "Говори все 2 минуты, следуя пунктам", "Закончи фразой-выводом"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Some people say that inventions make our lives more stressful, not easier. What do you think?", seconds: 90,
              tips: ["Рассмотри обе стороны", "Используй Admittedly, ... / That said, ...", "Приведи конкретный пример"] },
            { type: 'speak', prompt: "<b>Part 3.</b> Should governments spend money on space exploration or on solving problems on Earth?", seconds: 90,
              tips: ["Чёткое мнение в начале", "Аргументы: спутники, технологии, вдохновение vs бедность, климат", "In the long run, ..."] },
            { type: 'speak', prompt: "Say this phrase clearly:", target: "If it hadn't been invented, our lives would be completely different.", seconds: 12,
              tips: ["hadn't been — слитно", "completely — com-PLETE-ly"] },
          ]
        },
        {
          id: 'english-u3-l10', title: 'Writing: Task 1 и эссе-мнение на 250 слов', minutes: 30, skill: 'writing',
          theory: `<p>Финальный урок по письму: полный экзамен — Task 1 (20 минут, 150+ слов) и Task 2 (40 минут, 250+ слов).</p>
<p><b>Сравнения в Task 1 уровня B2:</b> <i>whereas, while, in contrast, by comparison; X was three times higher than Y; the proportion of ... was significantly larger</i>.</p>
<p><b>Эссе-мнение на высокий балл:</b></p>
<ul><li>Мнение ясно и <b>одинаково</b> во введении, в теле и в выводе.</li>
<li>Каждый аргумент развит: идея → объяснение → пример.</li>
<li>Можно признать противоположное мнение и опровергнуть его: <i>Some may argue that..., however, ...</i></li>
<li>Не используй сокращения (<i>don't → do not</i>) и разговорные слова (<i>kids, stuff, a lot of → many/a large number of</i>).</li></ul>`,
          exercises: [
            { type: 'choice', q: "Which word is too <b>informal</b> for an IELTS essay?", options: ["children", "a great deal of", "stuff", "consequently"], answer: 2,
              explain: "<i>Stuff</i> — разговорное слово. Лучше <i>things, items, materials</i>." },
            { type: 'choice', q: "Choose the best comparison: <i>In 2024, 60% of students used AI tools, ___ only 15% did so in 2020.</i>", options: ["whereas", "because", "so", "unless"], answer: 0,
              explain: "<i>Whereas</i> — «тогда как», противопоставляет два факта." },
            { type: 'input', q: "Complete: 60% is ___ times higher than 15%. (number word)", answer: ["four", "4"],
              explain: "60 ÷ 15 = 4 → <i>four times higher</i>." },
            { type: 'choice', q: "Which sentence correctly <b>acknowledges and rejects</b> the opposite view?", options: ["Everybody agrees with me.", "Some may argue that exams are fair; however, they often measure memory rather than real understanding.", "Exams are bad and that's it.", "I don't know what other people think."], answer: 1,
              explain: "Признаём чужое мнение (<i>Some may argue...</i>) и опровергаем его (<i>however...</i>)." },
            { type: 'essay', prompt: `<b>Task 1.</b> The information below shows the percentage of energy produced from different sources in a country in 2005 and 2025.<br><ul><li><b>Coal:</b> 2005 — 45%; 2025 — 20%</li><li><b>Hydropower:</b> 2005 — 35%; 2025 — 40%</li><li><b>Gas:</b> 2005 — 15%; 2025 — 15%</li><li><b>Solar and wind:</b> 2005 — 5%; 2025 — 25%</li></ul>Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`, minWords: 150,
              tips: ["Overview: уголь сильно снизился, солнце и ветер сильно выросли, газ не изменился", "Сравнения: whereas, five times, remained unchanged", "Проценты — используй proportion / share / percentage", "Нет личного мнения"],
              sample: `<p>The data compares the proportion of energy that a country generated from four different sources in 2005 and 2025.</p>
<p>Overall, the country moved away from coal and towards renewable energy over the twenty-year period. Hydropower became the largest source, while the share of gas did not change.</p>
<p>In 2005, coal was the main source of energy, providing 45% of the total. By 2025, however, this figure had fallen by more than half, to just 20%. Hydropower, by contrast, rose slightly from 35% to 40%, making it the most important source in 2025.</p>
<p>The most dramatic change was seen in solar and wind power. Their share grew from only 5% in 2005 to 25% in 2025, which is five times higher, and they overtook coal by the end of the period. Meanwhile, gas remained stable at 15% in both years.</p>
<p>In summary, renewable sources such as hydropower, solar and wind played a much greater role in 2025, whereas the use of coal declined significantly.</p>` },
            { type: 'essay', prompt: "<b>Task 2.</b> Some people think that school exams should be replaced by long-term projects and continuous assessment. To what extent do you agree or disagree?", minWords: 250,
              tips: ["Task Response: позиция ясна (fully agree / partly agree / disagree) и не меняется", "Coherence: 4–5 абзацев, у каждого есть главная мысль", "Lexical Resource: assessment, evaluate, memorise, pressure, practical skills", "Grammar: условные, пассив, придаточные; нет сокращений", "Есть признание противоположного мнения"] },
          ]
        },
      ]
    },
  ]
});

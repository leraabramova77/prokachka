// Дополнительный раздел английского: сокращения (contractions, аббревиатуры, чатовые сокращения).
(function () {
  // Добавляет к каждому ответу с обычным апострофом ' вариант с «типографским» ’
  const ap = (...xs) => xs.flatMap((x) => (x.includes("'") ? [x, x.replace(/'/g, '’')] : [x]));

  extendSubject('english', {
    id: 'english-abbr', level: 1, title: 'Сокращения в английском', after: 'english-u1',
    lessons: [
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l1',
        title: "I'm, you're, we've: сокращения с be, have, will, would",
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>В живом английском люди почти всегда «склеивают» местоимение и короткий глагол. Вместо пропавших букв ставят <b>апостроф</b> — значок <code>'</code>. Такие слова называются <b>contractions</b> (сокращённые формы).</p>
<table>
<tr><th>Полная форма</th><th>Сокращение</th><th>Пример</th></tr>
<tr><td>I am</td><td><b>I'm</b></td><td>I'm fourteen.</td></tr>
<tr><td>you are / we are / they are</td><td><b>you're / we're / they're</b></td><td>You're late!</td></tr>
<tr><td>he is / she is / it is</td><td><b>he's / she's / it's</b></td><td>It's cold today.</td></tr>
<tr><td>I have / we have / they have</td><td><b>I've / we've / they've</b></td><td>We've finished.</td></tr>
<tr><td>he has / she has</td><td><b>he's / she's</b></td><td>She's got a cat.</td></tr>
<tr><td>I will / she will</td><td><b>I'll / she'll</b></td><td>She'll call you.</td></tr>
<tr><td>I would / I had</td><td><b>I'd</b></td><td>I'd like tea.</td></tr>
</table>
<p><b>Ловушка 1: 's</b> бывает <i>is</i> или <i>has</i>. Смотри на следующее слово:</p>
<ul>
<li><i>She's <b>reading</b></i> (-ing) → she <b>is</b> reading.</li>
<li><i>She's <b>finished</b></i> (3-я форма) → she <b>has</b> finished.</li>
</ul>
<p><b>Ловушка 2: 'd</b> бывает <i>would</i> или <i>had</i>:</p>
<ul>
<li>после <i>'d</i> идёт <b>обычный глагол</b> (like, go, help) → <b>would</b>: <i>I'd go</i> = I would go;</li>
<li>после <i>'d</i> идёт <b>3-я форма</b> (gone, seen, eaten) или <i>better</i> → <b>had</b>: <i>I'd seen it</i> = I had seen it; <i>You'd better hurry</i> = you had better hurry.</li>
<li>Исключение: <i>I'd <b>have</b> gone</i> — здесь после 'd стоит <i>have</i>, значит это <b>would</b> have gone.</li>
</ul>
<p>Важно: сокращаем только когда глагол не в конце фразы. <i>Yes, I am.</i> — нельзя сказать «Yes, I'm».</p>`,
        exercises: [
          { type: 'choice',
            q: "What is the short form of <b>they are</b>?",
            options: ["their", "they're", "there", "theyr'e"], answer: 1,
            explain: "They + are → <b>they're</b>: апостроф стоит на месте пропавшей буквы <i>a</i>." },
          { type: 'input',
            q: "Сократи: <b>I am</b> ready for the test.",
            answer: ap("I'm"),
            explain: "I am → <b>I'm</b>. Апостроф заменяет букву <i>a</i>." },
          { type: 'input',
            q: "Сократи: <b>We have</b> already bought the tickets.",
            answer: ap("We've"),
            explain: "We have → <b>we've</b>. После него 3-я форма (bought), так что have здесь вспомогательный — его можно сократить." },
          { type: 'choice',
            q: "<b>He's broken his phone again.</b><br>What does <i>he's</i> mean here?",
            options: ["he is", "he was", "he does", "he has"], answer: 3,
            explain: "После <i>he's</i> стоит 3-я форма <i>broken</i> → это Present Perfect: he <b>has</b> broken." },
          { type: 'choice',
            q: "<b>I'd love to come to your party!</b><br>What does <i>I'd</i> mean here?",
            options: ["I would", "I had", "I did", "I could"], answer: 0,
            explain: "После <i>I'd</i> идёт обычный глагол <i>love</i> → <b>I would</b> love. «I'd love to» — вежливое «с удовольствием»." },
          { type: 'choice',
            q: "<b>When we arrived, the film had started — I'd missed the beginning.</b><br>What does <i>I'd</i> mean here?",
            options: ["I would", "I did", "I had", "I should"], answer: 2,
            explain: "После <i>I'd</i> стоит 3-я форма <i>missed</i> (would так не употребляется: нужно было бы <i>would miss</i>), и речь о том, что случилось раньше другого прошлого действия → <b>I had</b> missed (Past Perfect)." },
          { type: 'input',
            q: "Сократи: <b>She will</b> help you with maths tomorrow.",
            answer: ap("She'll"),
            explain: "She will → <b>she'll</b>. Will теряет <i>wi</i>, остаётся <i>'ll</i>." },
          { type: 'order',
            q: "Собери предложение: «Думаю, сегодня будет дождь».",
            words: ["I", "think", "it'll", "rain", "today."],
            explain: "<b>It'll</b> = it will. Будущее время: I think it'll rain today." }
        ]
      },
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l2',
        title: "Don't, won't, can't и ловушки it's / its",
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>Частица <b>not</b> тоже сокращается: <b>n't</b>. Апостроф стоит на месте буквы <i>o</i>.</p>
<table>
<tr><th>Полная форма</th><th>Сокращение</th><th>Полная форма</th><th>Сокращение</th></tr>
<tr><td>do not</td><td><b>don't</b></td><td>was not</td><td><b>wasn't</b></td></tr>
<tr><td>does not</td><td><b>doesn't</b></td><td>have not</td><td><b>haven't</b></td></tr>
<tr><td>did not</td><td><b>didn't</b></td><td>should not</td><td><b>shouldn't</b></td></tr>
<tr><td>is not</td><td><b>isn't</b></td><td>can not / cannot</td><td><b>can't</b></td></tr>
<tr><td>are not</td><td><b>aren't</b></td><td>will not</td><td><b>won't</b> (неправильное!)</td></tr>
</table>
<p>⚠️ <b>won't</b> = will not (а не «wiln't»). <b>can't</b> = cannot — полная форма пишется <b>слитно</b>.</p>
<h4>Ловушки: звучат одинаково, пишутся по-разному</h4>
<table>
<tr><th>С апострофом (сокращение)</th><th>Без апострофа</th></tr>
<tr><td><b>it's</b> = it is / it has: <i>It's sunny.</i></td><td><b>its</b> = его/её (о предмете, животном): <i>The dog wagged its tail.</i></td></tr>
<tr><td><b>you're</b> = you are: <i>You're right.</i></td><td><b>your</b> = твой: <i>Is this your bag?</i></td></tr>
<tr><td><b>they're</b> = they are: <i>They're coming.</i></td><td><b>their</b> = их: <i>their house</i>; <b>there</b> = там / есть: <i>over there, there is</i></td></tr>
<tr><td><b>who's</b> = who is / who has: <i>Who's next?</i></td><td><b>whose</b> = чей: <i>Whose pen is this?</i></td></tr>
<tr><td><b>let's</b> = let us (давай): <i>Let's go!</i></td><td><b>lets</b> = позволяет: <i>Mum lets me stay up late.</i></td></tr>
</table>
<p>Проверка: подставь полную форму. Если «it is» подходит по смыслу — пиши <b>it's</b>, если нет — <b>its</b>.</p>`,
        exercises: [
          { type: 'input',
            q: "Сократи: My brother <b>does not</b> like spicy food.",
            answer: ap("doesn't"),
            explain: "Does not → <b>doesn't</b>. Апостроф — на месте <i>o</i> из <i>not</i>." },
          { type: 'input',
            q: "Сократи: I promise I <b>will not</b> tell anyone.",
            answer: ap("won't"),
            explain: "Will not → <b>won't</b>. Это особая форма, её надо просто запомнить." },
          { type: 'choice',
            q: "Choose the correct word: <b>The cat is licking ___ paw.</b>",
            options: ["it's", "its", "its'", "it is"], answer: 1,
            explain: "Речь о принадлежности (лапа кошки) → <b>its</b> без апострофа. «The cat is licking it is paw» — бессмыслица." },
          { type: 'choice',
            q: "Choose the correct word: <b>Look! ___ dancing on the stage — Aibek and his sister.</b>",
            options: ["Their", "There", "They're", "Theyre"], answer: 2,
            explain: "Нужно «они танцуют» = they are dancing → <b>They're</b>." },
          { type: 'choice',
            q: "Choose the correct word: <b>___ jacket is this? It was on the floor.</b>",
            options: ["Who's", "Whose", "Who is", "Whos"], answer: 1,
            explain: "Вопрос «чья?» → <b>Whose</b>. Who's = who is, а «Who is jacket is this?» не имеет смысла." },
          { type: 'choice',
            q: "Which sentence is correct?",
            options: ["Lets meet after school.", "Our teacher let's us use dictionaries.", "Our teacher lets us use dictionaries.", "Let's she go home."], answer: 2,
            explain: "<b>lets</b> = позволяет (he/she lets). <b>Let's</b> = давай(те): <i>Let's meet...</i> В первом варианте не хватает апострофа, во втором он лишний, а четвёртый неграмотный." },
          { type: 'input',
            q: "Напиши полностью (без сокращения): We <b>can't</b> open the window.",
            answer: ["cannot", "can not"],
            explain: "Can't = <b>cannot</b> (пишется слитно). Вариант <i>can not</i> тоже встречается, но обычно пишут слитно." },
          { type: 'choice',
            q: "Choose the correct option: <b>If ___ hungry, there's soup in the fridge.</b>",
            options: ["your", "you're", "youre", "you"], answer: 1,
            explain: "Нужно «если ты голоден» = if you are hungry → <b>you're</b>. <i>Your</i> = твой." }
        ]
      },
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l3',
        title: 'Gonna, wanna, gotta: разговорный английский',
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>В песнях, фильмах и чатах ты постоянно слышишь <i>gonna</i>, <i>wanna</i>... Это запись того, как слова <b>сливаются в быстрой речи</b>.</p>
<table>
<tr><th>Разговорное</th><th>Полная форма</th><th>Пример</th></tr>
<tr><td><b>gonna</b></td><td>going to</td><td>I'm gonna call you later.</td></tr>
<tr><td><b>wanna</b></td><td>want to / want a</td><td>Do you wanna play?</td></tr>
<tr><td><b>gotta</b></td><td>(have) got to = must</td><td>I gotta go, bye!</td></tr>
<tr><td><b>kinda</b></td><td>kind of = немного, вроде</td><td>The film was kinda boring.</td></tr>
<tr><td><b>ain't</b></td><td>am not / isn't / aren't / haven't</td><td>It ain't easy. (очень неформально)</td></tr>
<tr><td><b>y'all</b></td><td>you all = вы все (юг США)</td><td>See y'all tomorrow!</td></tr>
</table>
<p><b>Важно:</b> <i>gonna</i> заменяет <i>going to</i> только перед глаголом: <i>I'm gonna sleep</i> ✓. А «I'm gonna school» ✗ — тут <i>going to</i> значит «иду в», так не сокращают.</p>
<h4>Когда можно, когда нельзя</h4>
<ul>
<li>✅ Можно: разговор с друзьями, сообщения, комментарии.</li>
<li>⚠️ Осторожно в IELTS Speaking: <i>gonna</i> в быстрой речи звучит естественно, но <i>ain't</i> и <i>y'all</i> лучше не использовать.</li>
<li>❌ Нельзя: эссе, IELTS Writing, письмо учителю. Экзаменатор снизит балл за стиль.</li>
</ul>`,
        exercises: [
          { type: 'choice',
            q: "What does <b>gotta</b> mean in <i>“Sorry, I gotta finish my homework.”</i>?",
            options: ["have got to (must)", "going to", "got a", "want to"], answer: 0,
            explain: "<b>Gotta</b> = (have) got to = должна, надо." },
          { type: 'input',
            q: "Напиши полной формой (2 слова): <i>I <b>wanna</b> learn Korean.</i>",
            answer: ["want to"],
            explain: "<b>Wanna</b> = want to: I want to learn Korean." },
          { type: 'input',
            q: "Напиши полной формой (2 слова): <i>We're <b>gonna</b> be late!</i>",
            answer: ["going to"],
            explain: "<b>Gonna</b> = going to: We're going to be late!" },
          { type: 'choice',
            q: "Where is <b>gonna</b> used correctly?",
            options: ["I'm gonna the cinema.", "She gonna to visit us.", "They're gonna win the match.", "We gonna school by bus."], answer: 2,
            explain: "<i>Gonna</i> нужен be (I'm, they're) и глагол после него: <b>They're gonna win</b>. В остальных нет глагола после gonna или пропущено be." },
          { type: 'choice',
            q: "In which situation is <b>“It ain't fair!”</b> OK to use?",
            options: ["In an IELTS essay", "In a text message to a close friend", "In a letter to the school director", "In a science report"], answer: 1,
            explain: "<b>Ain't</b> — очень разговорное слово. Только с друзьями, никогда в официальных текстах и на экзамене." },
          { type: 'choice',
            q: "Choose the best version for an <b>IELTS Writing</b> essay.",
            options: ["Kids wanna use phones all the time.", "Kids kinda use phones too much.", "Kids gotta use phones less.", "Children tend to use phones too much."], answer: 3,
            explain: "В эссе нужен формальный стиль: <i>children</i> вместо <i>kids</i> и никаких wanna/kinda/gotta." },
          { type: 'order',
            q: "Собери неформальную фразу из чата: «Хочешь посмотреть фильм сегодня вечером?»",
            words: ["Do", "you", "wanna", "watch", "a", "movie", "tonight?"],
            explain: "<b>Wanna</b> = want to. В переписке с другом так писать нормально." }
        ]
      },
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l4',
        title: 'Mr, Dr, e.g., etc.: письменные аббревиатуры',
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>Эти сокращения используют <b>на письме</b> — в книгах, письмах, расписаниях. Многие из них можно и в формальных текстах.</p>
<table>
<tr><th>Сокращение</th><th>Полностью</th><th>Значение</th></tr>
<tr><td><b>Mr</b></td><td>Mister</td><td>господин (любой мужчина)</td></tr>
<tr><td><b>Mrs</b></td><td>(Missis)</td><td>замужняя женщина</td></tr>
<tr><td><b>Ms</b> [мз]</td><td>—</td><td>женщина, не важно, замужем ли (самый нейтральный)</td></tr>
<tr><td><b>Dr</b></td><td>Doctor</td><td>врач или учёный со степенью</td></tr>
<tr><td><b>St</b></td><td>Street / Saint</td><td>улица / святой: <i>12 Baker St</i>, <i>St Petersburg</i></td></tr>
<tr><td><b>e.g.</b></td><td>for example (лат. exempli gratia)</td><td>например</td></tr>
<tr><td><b>i.e.</b></td><td>that is (лат. id est)</td><td>то есть, а именно</td></tr>
<tr><td><b>etc.</b></td><td>et cetera</td><td>и так далее</td></tr>
<tr><td><b>vs</b></td><td>versus</td><td>против: <i>Kyrgyzstan vs Japan</i></td></tr>
<tr><td><b>a.m. / p.m.</b></td><td>до полудня / после полудня</td><td><i>7 a.m.</i> = 7 утра, <i>7 p.m.</i> = 7 вечера</td></tr>
<tr><td><b>approx.</b></td><td>approximately</td><td>примерно</td></tr>
<tr><td><b>Jan, Feb, Mar...</b></td><td>January, February...</td><td>месяцы</td></tr>
<tr><td><b>UK / USA / UN</b></td><td>United Kingdom / United States of America / United Nations</td><td>Великобритания / США / ООН</td></tr>
<tr><td><b>PE</b></td><td>Physical Education</td><td>физкультура</td></tr>
<tr><td><b>PTO</b></td><td>Please turn over</td><td>«см. на обороте»</td></tr>
<tr><td><b>RSVP</b></td><td>(франц.) répondez s'il vous plaît</td><td>«пожалуйста, ответьте» — в приглашениях</td></tr>
</table>
<p><b>e.g. или i.e.?</b> e.g. — один из примеров (их может быть много), i.e. — уточнение (единственный вариант). <i>I like citrus fruits, e.g. oranges.</i> / <i>I'll see you on the last day of school, i.e. 31 May.</i></p>
<p>В британском английском точку после Mr, Mrs, Dr обычно не ставят, в американском ставят: <i>Mr. Smith</i>. Оба варианта правильные.</p>
<h4>Акронимы</h4>
<p><b>Акроним</b> — аббревиатура, которую читают <b>как обычное слово</b>, а не по буквам: <b>NASA</b> [наса], <b>UNESCO</b>. Некоторые акронимы так прижились, что стали обычными словами с маленькой буквы: <b>laser</b> (light amplification by stimulated emission of radiation), <b>scuba</b> (self-contained underwater breathing apparatus — акваланг).</p>
<p>А <b>UK, USA, PE</b> читают по буквам [ю-кей] — это просто аббревиатуры (initialisms), не акронимы.</p>`,
        exercises: [
          { type: 'choice',
            q: "You don't know if a woman is married. Which title is best?",
            options: ["Mrs", "Mr", "Ms", "Dr"], answer: 2,
            explain: "<b>Ms</b> — нейтральное обращение к женщине, не указывает семейное положение." },
          { type: 'choice',
            q: "<b>The school concert starts at 6 p.m.</b><br>When does it start?",
            options: ["At 6 in the morning", "At 6 in the evening", "At midnight", "At 6 minutes past"], answer: 1,
            explain: "<b>p.m.</b> = после полудня, значит 6 p.m. — шесть вечера (18:00)." },
          { type: 'choice',
            q: "Choose the correct abbreviation: <b>Bring something to drink, ___ water, juice or tea.</b>",
            options: ["e.g.", "i.e.", "RSVP", "vs"], answer: 0,
            explain: "Перечисляем <b>примеры</b> (можно принести и другое) → <b>e.g.</b> = for example." },
          { type: 'choice',
            q: "Choose the correct abbreviation: <b>The test is on the first Monday of March, ___ 1 March.</b>",
            options: ["etc.", "e.g.", "i.e.", "approx."], answer: 2,
            explain: "Уточняем, какая именно дата — вариант один → <b>i.e.</b> = that is." },
          { type: 'input',
            q: "Напиши полностью (одно слово): the bus takes <b>approx.</b> 40 minutes.",
            answer: ["approximately"],
            explain: "<b>approx.</b> = approximately — примерно." },
          { type: 'choice',
            q: "You see <b>RSVP</b> at the bottom of a birthday invitation. What should you do?",
            options: ["Turn the page over", "Bring a present", "Tell the host if you are coming", "Come very early"], answer: 2,
            explain: "<b>RSVP</b> — «пожалуйста, ответьте»: сообщи, придёшь ты или нет. «Переверни страницу» — это PTO." },
          { type: 'choice',
            q: "Which one is an <b>acronym</b> (read as a word, not letter by letter)?",
            options: ["UK", "PE", "USA", "NASA"], answer: 3,
            explain: "<b>NASA</b> читается как слово [наса] — это акроним. UK, PE, USA произносят по буквам." },
          { type: 'input',
            q: "Какое слово-акроним значит «акваланг» (self-contained underwater breathing apparatus)?",
            answer: ["scuba"],
            explain: "<b>Scuba</b> — первые буквы self-contained underwater breathing apparatus. Пишется уже с маленькой буквы, как обычное слово." }
        ]
      },
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l5',
        title: 'BTW, IMO, LOL: сокращения в чатах',
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>В переписке и соцсетях люди экономят время и пишут сокращения из первых букв фразы.</p>
<table>
<tr><th>Сокращение</th><th>Полностью</th><th>По-русски</th></tr>
<tr><td><b>BTW</b></td><td>by the way</td><td>кстати</td></tr>
<tr><td><b>ASAP</b></td><td>as soon as possible</td><td>как можно скорее</td></tr>
<tr><td><b>FYI</b></td><td>for your information</td><td>к твоему сведению</td></tr>
<tr><td><b>IMO</b></td><td>in my opinion</td><td>по-моему</td></tr>
<tr><td><b>TBH</b></td><td>to be honest</td><td>честно говоря</td></tr>
<tr><td><b>LOL</b></td><td>laughing out loud</td><td>ха-ха, смешно</td></tr>
<tr><td><b>OMG</b></td><td>oh my god</td><td>о боже!</td></tr>
<tr><td><b>IDK</b></td><td>I don't know</td><td>не знаю</td></tr>
<tr><td><b>BRB</b></td><td>be right back</td><td>скоро вернусь</td></tr>
<tr><td><b>DM</b></td><td>direct message</td><td>личное сообщение, «в личку»</td></tr>
<tr><td><b>FAQ</b></td><td>frequently asked questions</td><td>частые вопросы (раздел на сайте)</td></tr>
<tr><td><b>AKA</b></td><td>also known as</td><td>также известный как</td></tr>
</table>
<h4>Почему нельзя в IELTS Writing</h4>
<p>Экзаменатор оценивает, умеешь ли ты писать <b>академическим языком</b>. Сокращения из чатов — признак неформального стиля, и это снижает балл. Кроме того, слова «IMO» или «TBH» не показывают твой словарный запас. Пиши полностью и красиво:</p>
<ul>
<li>IMO → <i>In my opinion,</i> / <i>I believe that...</i></li>
<li>TBH → <i>To be honest,</i> (а в эссе лучше <i>Admittedly,</i>)</li>
<li>BTW → <i>In addition,</i> / <i>Moreover,</i></li>
</ul>
<p>FAQ и AKA встречаются и в обычных текстах (на сайтах), но в эссе их тоже лучше избегать.</p>`,
        exercises: [
          { type: 'choice',
            q: "Your friend writes: <b>“brb, mum is calling me”</b>. What does she mean?",
            options: ["She is leaving forever.", "She will be back soon.", "She doesn't know.", "She is laughing."], answer: 1,
            explain: "<b>BRB</b> = be right back — скоро вернусь." },
          { type: 'input',
            q: "Расшифруй <b>IMO</b> (три слова).",
            answer: ["in my opinion"],
            explain: "<b>IMO</b> = in my opinion — по-моему." },
          { type: 'input',
            q: "Расшифруй <b>ASAP</b> (четыре слова).",
            answer: ["as soon as possible"],
            explain: "<b>ASAP</b> = as soon as possible — как можно скорее." },
          { type: 'choice',
            q: "<b>“Send me the photos in a ___, not in the group chat.”</b>",
            options: ["FAQ", "DM", "FYI", "AKA"], answer: 1,
            explain: "<b>DM</b> = direct message, личное сообщение — в отличие от общего чата." },
          { type: 'choice',
            q: "<b>Marshall Mathers, ___ Eminem, is a famous rapper.</b>",
            options: ["BTW", "IDK", "TBH", "AKA"], answer: 3,
            explain: "<b>AKA</b> = also known as — также известный как (псевдоним)." },
          { type: 'choice',
            q: "Which sentence is best for an <b>IELTS Writing</b> essay?",
            options: ["TBH, homework is useless.", "IMO homework should be shorter.", "In my opinion, homework should be shorter.", "Homework is boring LOL."], answer: 2,
            explain: "В эссе все слова пишутся полностью: <b>In my opinion,</b>. TBH, IMO и LOL — чатовый стиль, за него снижают балл." },
          { type: 'order',
            q: "Перепиши чатовое «FYI the lesson starts at 9» полными словами. Собери фразу.",
            words: ["For", "your", "information,", "the", "lesson", "starts", "at", "9."],
            explain: "<b>FYI</b> = for your information — к твоему сведению." }
        ]
      },
      // ------------------------------------------------------------------
      {
        id: 'english-abbr-l6',
        title: 'Сокращения на экзамене: Writing vs Speaking',
        minutes: 15,
        skill: 'grammar',
        theory: `
<p>Главное правило IELTS:</p>
<table>
<tr><th></th><th>Writing (эссе, Task 2)</th><th>Speaking (устная часть)</th></tr>
<tr><td>Contractions (don't, it's, I'm)</td><td>❌ лучше <b>не использовать</b>: пиши <i>do not, it is</i></td><td>✅ <b>естественно</b>: говори <i>I don't, it's</i></td></tr>
<tr><td>gonna, wanna, kinda</td><td>❌ никогда</td><td>⚠️ можно в быстрой речи, но не злоупотребляй</td></tr>
<tr><td>LOL, IMO, BTW</td><td>❌ никогда</td><td>❌ это не говорят вслух на экзамене</td></tr>
<tr><td>e.g., i.e., etc.</td><td>✅ можно, но в эссе лучше словами: <i>for example</i></td><td>— (вслух говорят <i>for example</i>)</td></tr>
</table>
<p><b>Почему так?</b> Эссе — формальный текст, как статья в журнале. Полные формы звучат серьёзнее. А в разговоре полные формы, наоборот, звучат как у робота: «I do not know, I am not sure» — экзаменатор подумает, что ты зажата.</p>
<h4>Как слышатся сокращения</h4>
<ul>
<li><b>won't</b> [уоунт] ≠ <b>want</b> [уонт]: в won't звук «оу».</li>
<li><b>can't</b> — британцы говорят [ка:нт] с долгим «а», а <b>can</b> в предложении звучит коротко и слабо [кән].</li>
<li><b>I'd've</b> = I would have [айдəв] — так быстро говорят <i>I would have</i>: <i>I'd've helped you.</i></li>
</ul>`,
        exercises: [
          { type: 'input',
            q: "Перепиши формально для эссе (полной формой): <i>Many teenagers <b>don't</b> get enough sleep.</i>",
            answer: ["do not"],
            explain: "В IELTS Writing лучше полная форма: <b>do not</b>." },
          { type: 'input',
            q: "Скажи естественно (сократи) для Speaking: <i>I <b>have not</b> been to London yet.</i>",
            answer: ap("haven't"),
            explain: "В устной речи естественнее <b>haven't</b>: I haven't been to London yet." },
          { type: 'order',
            q: "Ответ экзаменатору в Speaking, звучит естественно: «Мне бы понравилось жить у моря».",
            words: ["I'd", "love", "to", "live", "by", "the", "sea."],
            explain: "<b>I'd love to</b> = I would love to — в устной речи это звучит естественно." },
          { type: 'listen',
            text: "Honestly, I'd've helped you with the project if you'd asked me.",
            q: "What did the speaker say?",
            options: ["I helped you with the project.", "I will help you with the project.", "I would have helped you with the project.", "I have helped you with the project."], answer: 2,
            explain: "<b>I'd've helped</b> = I would have helped — «я бы помогла (но ты не попросила)»." },
          { type: 'listen',
            text: "Sorry, I won't be at training tomorrow. I've got a dentist appointment.",
            q: "Will the speaker come to training tomorrow?",
            options: ["No, she won't.", "Yes, she wants to.", "Yes, after the dentist.", "She doesn't know yet."], answer: 0,
            explain: "<b>I won't be</b> = I will not be — она не придёт, потому что идёт к стоматологу. Не путай <i>won't</i> [уоунт] и <i>want</i>." },
          { type: 'listen',
            text: "I can't come to the cinema on Saturday, but I can come on Sunday.",
            q: "When can the speaker go to the cinema?",
            options: ["On Saturday", "On Sunday", "On both days", "On neither day"], answer: 1,
            explain: "<b>I can't come ... on Saturday, but I can come on Sunday</b> — в субботу не может, в воскресенье может." },
          { type: 'dictation',
            text: "We don't have any homework today, so let's go to the park.",
            explain: "<b>don't</b> = do not, <b>let's</b> = let us (давай). Не забудь апострофы." },
          { type: 'dictation',
            text: "She's already finished her essay, but I haven't started mine.",
            explain: "<b>She's finished</b> = she has finished (после 's идёт 3-я форма), <b>haven't</b> = have not." }
        ]
      }
    ]
  });
})();

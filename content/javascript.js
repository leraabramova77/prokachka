registerSubject({
  id: 'javascript',
  title: 'JavaScript',
  subtitle: 'язык, на котором оживают сайты',
  icon: '⚡',
  color: '#f7b500',
  placement: [
    { level: 1, type: 'choice', q: 'Что вернёт <code>typeof \'42\'</code>?', options: ['boolean', 'undefined', 'number', 'string'], answer: 3, explain: '42 в кавычках — это текст, то есть строка (string).' },
    { level: 1, type: 'choice', q: `Что выведет код?<pre><code>let x = 10;
if (x > 5) {
  console.log('большое');
} else {
  console.log('маленькое');
}</code></pre>`, options: ['маленькое', '10', 'большое', 'ничего'], answer: 2, explain: '10 > 5 — истина, срабатывает первая ветка.' },
    { level: 2, type: 'choice', q: 'Что вернёт <code>[1, 2, 3].map(x => x * 10)</code>?', options: ['[11, 12, 13]', '[10, 20, 30]', '60', '[1, 2, 3]'], answer: 1, explain: 'map применяет функцию к каждому элементу и собирает новый массив.' },
    { level: 2, type: 'choice', q: `Что выведет код?<pre><code>const cat = { name: 'Мурка', age: 3 };
console.log(cat.name);</code></pre>`, options: ['Мурка', 'cat', 'name', '3'], answer: 0, explain: 'Через точку достаём значение свойства name.' },
    { level: 3, type: 'choice', q: `В каком порядке появятся буквы?<pre><code>console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');</code></pre>`, options: ['B A C', 'C B A', 'A B C', 'A C B'], answer: 3, explain: 'setTimeout откладывает функцию «на потом», даже с задержкой 0. Сначала выполняется весь обычный код.' },
    { level: 3, type: 'choice', q: `Что вернёт третий вызов c()?<pre><code>function makeCounter() {
  let n = 0;
  return function () { n++; return n; };
}
const c = makeCounter();
c(); c();</code></pre>`, options: ['1', '0', '3', 'undefined'], answer: 2, explain: 'Внутренняя функция помнит свою переменную n (это замыкание): 1, 2, 3.' }
  ],
  units: [
    {
      id: 'javascript-u1', level: 1, title: 'Первые шаги: переменные, типы, условия, циклы',
      lessons: [
        {
          id: 'javascript-u1-l1', title: 'Переменные и типы данных', minutes: 15,
          theory: `<p><b>JavaScript</b> (JS) — язык, который работает в каждом браузере. Им оживляют сайты, пишут игры, серверы и приложения.</p>
<p>Переменные объявляют двумя словами:</p>
<pre><code>let score = 0;        // let — значение можно менять
const city = 'Бишкек'; // const — поменять нельзя
score = 10;           // можно
// city = 'Ош';       // ошибка!</code></pre>
<p>Основные <b>типы данных</b>:</p>
<ul>
<li><code>number</code> — числа: <code>14</code>, <code>3.5</code>, <code>-7</code>;</li>
<li><code>string</code> — строки (текст в кавычках): <code>'привет'</code>, <code>"42"</code>;</li>
<li><code>boolean</code> — логические: <code>true</code> / <code>false</code>;</li>
<li><code>undefined</code> — «значение ещё не задано»;</li>
<li><code>null</code> — «специально пусто».</li>
</ul>
<p>Узнать тип: <code>typeof 5</code> → <code>'number'</code>.</p>
<p><b>Функция</b> — именованный кусок кода. В заданиях ты будешь дописывать функции: внутри пишешь <code>return</code> и то, что функция должна вернуть.</p>
<pre><code>function hello() {
  return 'Привет!';
}</code></pre>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>typeof \'42\'</code>?', options: ['number', 'string', 'boolean', 'undefined'], answer: 1, explain: 'В кавычках — значит строка.' },
            { type: 'choice', q: `Что произойдёт?<pre><code>const pi = 3.14;
pi = 3;</code></pre>`, options: ['Будет ошибка: const нельзя изменить', 'Ничего', 'pi станет 3', 'pi станет 6.14'], answer: 0, explain: 'const объявляет константу. Попытка присвоить новое значение вызывает ошибку.' },
            { type: 'choice', q: 'Какое значение имеет тип boolean?', options: ['0', 'null', '\'true\'', 'false'], answer: 3, explain: 'boolean — это только true или false без кавычек. \'true\' в кавычках — строка.' },
            { type: 'choice', q: 'Чему равно <code>typeof undefined</code>?', options: ['\'object\'', '\'string\'', '\'undefined\'', '\'null\''], answer: 2, explain: 'У undefined собственный тип с таким же названием.' },
            { type: 'jscode', q: 'Напиши функцию <code>greet(name)</code>, которая возвращает приветствие: для <code>\'Айпери\'</code> → <code>\'Привет, Айпери!\'</code>.', starter: `function greet(name) {
  // верни строку: 'Привет, ' + имя + '!'
}`, solution: `function greet(name) {
  return 'Привет, ' + name + '!';
}`, tests: [{ call: "greet('Айпери')", expect: 'Привет, Айпери!' }, { call: "greet('Бек')", expect: 'Привет, Бек!' }], explain: 'Строки склеиваются знаком +: <code>\'Привет, \' + name + \'!\'</code>.' },
            { type: 'jscode', q: 'Напиши функцию <code>getType(x)</code>, которая возвращает тип значения x (используй <code>typeof</code>).', starter: `function getType(x) {

}`, solution: `function getType(x) {
  return typeof x;
}`, tests: [{ call: 'getType(5)', expect: 'number' }, { call: "getType('5')", expect: 'string' }, { call: 'getType(true)', expect: 'boolean' }], explain: '<code>return typeof x;</code> — typeof сам возвращает название типа строкой.' },
            { type: 'jscode', q: 'Напиши функцию <code>nextYearAge(age)</code>, которая возвращает, сколько лет будет через год.', starter: `function nextYearAge(age) {

}`, solution: `function nextYearAge(age) {
  return age + 1;
}`, tests: [{ call: 'nextYearAge(14)', expect: 15 }, { call: 'nextYearAge(0)', expect: 1 }], explain: 'Просто <code>return age + 1;</code>.' }
          ]
        },
        {
          id: 'javascript-u1-l2', title: 'Числа и операторы', minutes: 15,
          theory: `<p>Арифметика в JS:</p>
<ul>
<li><code>+ - * /</code> — как в математике; <code>7 / 2</code> = <code>3.5</code>;</li>
<li><code>%</code> — остаток от деления: <code>7 % 3</code> = 1;</li>
<li><code>**</code> — степень: <code>2 ** 3</code> = 8;</li>
<li>порядок действий обычный: <code>2 + 3 * 4</code> = 14, а <code>(2 + 3) * 4</code> = 20.</li>
</ul>
<p>Полезные функции объекта <code>Math</code>:</p>
<pre><code>Math.round(4.6)  // 5  — округление
Math.floor(4.6)  // 4  — вниз
Math.ceil(4.1)   // 5  — вверх
Math.max(3, 9, 2) // 9
Math.abs(-7)     // 7  — модуль</code></pre>
<p>Сокращения: <code>x += 5</code> — то же, что <code>x = x + 5</code>; <code>x++</code> — увеличить на 1.</p>
<p>Превратить строку в число: <code>Number('12')</code> → 12. Если не получается — <code>NaN</code> («Not a Number», не число).</p>`,
          exercises: [
            { type: 'choice', q: 'Чему равно <code>2 + 3 * 4</code>?', options: ['20', '14', '24', '9'], answer: 1, explain: 'Умножение выполняется раньше сложения: 3 · 4 = 12, 2 + 12 = 14.' },
            { type: 'input', q: 'Чему равно <code>17 % 5</code>?', answer: ['2'], explain: '17 = 5 · 3 + 2, остаток 2.' },
            { type: 'choice', q: 'Чему равно <code>Math.floor(9.99)</code>?', options: ['10', '9.9', '9', '0'], answer: 2, explain: 'floor всегда округляет вниз.' },
            { type: 'choice', q: 'Что получится: <code>Number(\'абв\')</code>?', options: ['0', 'NaN', '\'абв\'', 'ошибка'], answer: 1, explain: 'Текст нельзя превратить в число, результат — NaN.' },
            { type: 'jscode', q: 'Напиши функцию <code>perimeter(a, b)</code> — периметр прямоугольника со сторонами a и b.', starter: `function perimeter(a, b) {

}`, solution: `function perimeter(a, b) {
  return 2 * (a + b);
}`, tests: [{ call: 'perimeter(3, 4)', expect: 14 }, { call: 'perimeter(10, 1)', expect: 22 }], explain: 'Периметр = 2 · (a + b). Не забудь скобки!' },
            { type: 'jscode', q: 'Напиши функцию <code>isEven(n)</code>, которая возвращает <code>true</code>, если n чётное, и <code>false</code>, если нечётное.', starter: `function isEven(n) {

}`, solution: `function isEven(n) {
  return n % 2 === 0;
}`, tests: [{ call: 'isEven(4)', expect: true }, { call: 'isEven(7)', expect: false }, { call: 'isEven(0)', expect: true }], explain: 'Сравнение само даёт true/false: <code>return n % 2 === 0;</code>' },
            { type: 'jscode', q: 'Напиши функцию <code>fullMinutes(seconds)</code>: сколько ПОЛНЫХ минут в данном числе секунд.', starter: `function fullMinutes(seconds) {

}`, solution: `function fullMinutes(seconds) {
  return Math.floor(seconds / 60);
}`, tests: [{ call: 'fullMinutes(130)', expect: 2 }, { call: 'fullMinutes(59)', expect: 0 }, { call: 'fullMinutes(600)', expect: 10 }], explain: '130 / 60 = 2.16…, а Math.floor отбрасывает дробную часть.' }
          ]
        },
        {
          id: 'javascript-u1-l3', title: 'Строки', minutes: 15,
          theory: `<p>Строки пишут в кавычках: <code>'...'</code>, <code>"..."</code> или обратных <code>\`...\`</code>.</p>
<p>В обратных кавычках можно вставлять значения — это <b>шаблонная строка</b>:</p>
<pre><code>const name = 'Алия';
const msg = \`Привет, \${name}! Тебе \${13 + 1} лет.\`;
// 'Привет, Алия! Тебе 14 лет.'</code></pre>
<p>Полезное:</p>
<pre><code>'Ош'.length            // 2
'мир'.toUpperCase()    // 'МИР'
'ДОМ'.toLowerCase()    // 'дом'
'программа'.slice(0, 3)  // 'про' — с 0 до 3 (не включая 3)
'Бишкек'.includes('кек') // true
'кот'[1]               // 'о'</code></pre>
<p>Строки <b>не меняются</b>: методы возвращают новую строку, а старая остаётся прежней.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>\'программа\'.slice(0, 3)</code>?', options: ['\'про\'', '\'прог\'', '\'рог\'', '\'амм\''], answer: 0, explain: 'С индекса 0 до индекса 3, не включая 3: п, р, о.' },
            { type: 'choice', q: 'Что вернёт <code>\'Ала-Тоо\'.includes(\'тоо\')</code>?', options: ['4', 'ошибка', 'true', 'false'], answer: 3, explain: 'Сравнение учитывает регистр: «Тоо» и «тоо» — разные строки.' },
            { type: 'choice', q: 'Чему равна строка <code>`2 + 2 = ${2 + 2}`</code>?', options: ['\'2 + 2 = 22\'', '\'2 + 2 = ${2 + 2}\'', '\'2 + 2 = 4\'', '\'4 = 4\''], answer: 2, explain: 'Внутри ${ } вычисляется выражение, его результат вставляется в строку.' },
            { type: 'input', q: 'Чему равно <code>\'Иссык-Куль\'.length</code>?', answer: ['10'], explain: 'И-с-с-ы-к, дефис, К-у-л-ь: 5 + 1 + 4 = 10. Дефис — тоже символ.' },
            { type: 'jscode', q: 'Напиши функцию <code>shout(text)</code>, которая возвращает текст большими буквами с восклицательным знаком: <code>\'ура\'</code> → <code>\'УРА!\'</code>.', starter: `function shout(text) {

}`, solution: `function shout(text) {
  return text.toUpperCase() + '!';
}`, tests: [{ call: "shout('ура')", expect: 'УРА!' }, { call: "shout('hello')", expect: 'HELLO!' }], explain: '<code>text.toUpperCase() + \'!\'</code>.' },
            { type: 'jscode', q: 'Напиши функцию <code>initials(first, last)</code>: <code>initials(\'Айгерим\', \'Садыкова\')</code> → <code>\'А.С.\'</code>.', starter: `function initials(first, last) {

}`, solution: `function initials(first, last) {
  return first[0] + '.' + last[0] + '.';
}`, tests: [{ call: "initials('Айгерим', 'Садыкова')", expect: 'А.С.' }, { call: "initials('Bob', 'Lee')", expect: 'B.L.' }], explain: 'Первая буква — элемент с индексом 0: <code>first[0]</code>.' },
            { type: 'jscode', q: 'Напиши функцию <code>lastChar(s)</code>, которая возвращает последний символ строки.', starter: `function lastChar(s) {

}`, solution: `function lastChar(s) {
  return s[s.length - 1];
}`, tests: [{ call: "lastChar('кот')", expect: 'т' }, { call: "lastChar('JS')", expect: 'S' }], explain: 'Последний индекс равен длине минус 1: <code>s[s.length - 1]</code>.' }
          ]
        },
        {
          id: 'javascript-u1-l4', title: 'Условия', minutes: 16,
          theory: `<p>Условие выбирает, какой код выполнить:</p>
<pre><code>if (score >= 90) {
  return 'отлично';
} else if (score >= 70) {
  return 'хорошо';
} else {
  return 'надо подтянуть';
}</code></pre>
<p><b>Сравнивай через <code>===</code></b>. Двойное <code>==</code> сначала приводит типы, поэтому <code>'5' == 5</code> — true, а <code>'5' === 5</code> — false. Строгое сравнение надёжнее.</p>
<p>Логика: <code>&amp;&amp;</code> (и), <code>||</code> (или), <code>!</code> (не).</p>
<p><b>Тернарный оператор</b> — короткий if для выбора значения:</p>
<pre><code>const word = age >= 18 ? 'взрослый' : 'подросток';</code></pre>
<p>В условиях «ложными» считаются: <code>false</code>, <code>0</code>, <code>''</code> (пустая строка), <code>null</code>, <code>undefined</code>, <code>NaN</code>. Всё остальное — «истинное».</p>`,
          exercises: [
            { type: 'choice', q: 'Чему равно <code>\'5\' === 5</code>?', options: ['true', 'false', '5', 'ошибка'], answer: 1, explain: 'Строгое сравнение проверяет и тип: строка ≠ число.' },
            { type: 'choice', q: 'Чему равно <code>age >= 18 ? \'да\' : \'нет\'</code>, если age = 14?', options: ['\'нет\'', 'true', '\'да\'', '14'], answer: 0, explain: '14 >= 18 — ложь, поэтому берётся значение после двоеточия.' },
            { type: 'choice', q: 'Какое значение считается «ложным» в условии?', options: ['\'0\'', '[]', '\'false\'', '0'], answer: 3, explain: 'Число 0 — ложное. А строки \'0\' и \'false\' непустые, значит истинные.' },
            { type: 'jscode', q: 'Напиши функцию <code>grade(score)</code>: 90 и больше → <code>\'отлично\'</code>, от 70 → <code>\'хорошо\'</code>, от 50 → <code>\'удовлетворительно\'</code>, иначе <code>\'плохо\'</code>.', starter: `function grade(score) {

}`, solution: `function grade(score) {
  if (score >= 90) return 'отлично';
  if (score >= 70) return 'хорошо';
  if (score >= 50) return 'удовлетворительно';
  return 'плохо';
}`, tests: [{ call: 'grade(95)', expect: 'отлично' }, { call: 'grade(70)', expect: 'хорошо' }, { call: 'grade(55)', expect: 'удовлетворительно' }, { call: 'grade(10)', expect: 'плохо' }], explain: 'Проверяй от большего к меньшему: return сразу завершает функцию.' },
            { type: 'jscode', q: 'Напиши функцию <code>maxOf3(a, b, c)</code>, которая возвращает наибольшее из трёх чисел. Попробуй без <code>Math.max</code>.', starter: `function maxOf3(a, b, c) {

}`, solution: `function maxOf3(a, b, c) {
  let m = a;
  if (b > m) m = b;
  if (c > m) m = c;
  return m;
}`, tests: [{ call: 'maxOf3(1, 5, 3)', expect: 5 }, { call: 'maxOf3(9, 2, 4)', expect: 9 }, { call: 'maxOf3(-1, -5, -2)', expect: -1 }], explain: 'Запоминаем «рекордсмена» m и сравниваем с остальными.' },
            { type: 'jscode', q: 'Проезд в автобусе: детям до 7 лет — 0 сом, от 7 до 17 лет включительно — 10 сом, остальным — 20 сом. Напиши <code>ticketPrice(age)</code>.', starter: `function ticketPrice(age) {

}`, solution: `function ticketPrice(age) {
  if (age < 7) return 0;
  if (age <= 17) return 10;
  return 20;
}`, tests: [{ call: 'ticketPrice(5)', expect: 0 }, { call: 'ticketPrice(7)', expect: 10 }, { call: 'ticketPrice(17)', expect: 10 }, { call: 'ticketPrice(30)', expect: 20 }], explain: 'Аккуратно с границами: 7 уже платит 10, 17 ещё платит 10.' },
            { type: 'order', q: 'Собери код, который выводит «можно», если и возраст от 12, и есть разрешение родителей.', words: ['if (age >= 12 && allowed) {', "console.log('можно');", '} else {', "console.log('нельзя');", '}'], explain: 'Оба условия нужны одновременно — поэтому &&.' }
          ]
        },
        {
          id: 'javascript-u1-l5', title: 'Циклы', minutes: 16,
          theory: `<p>Циклы повторяют код.</p>
<pre><code>for (let i = 1; i &lt;= 5; i++) {
  console.log(i);   // 1 2 3 4 5
}

let n = 100;
while (n > 1) {
  n = n / 2;
}</code></pre>
<p>Внутри цикла можно управлять ходом:</p>
<ul>
<li><code>break</code> — немедленно выйти из цикла;</li>
<li><code>continue</code> — пропустить остаток этого прохода и перейти к следующему.</li>
</ul>
<pre><code>for (let i = 1; i &lt;= 10; i++) {
  if (i % 2 === 0) continue; // чётные пропускаем
  if (i > 7) break;          // после 7 — стоп
  console.log(i);            // 1 3 5 7
}</code></pre>
<p>Частая схема в функциях: завести переменную-результат до цикла, менять её в цикле, после цикла вернуть.</p>`,
          exercises: [
            { type: 'choice', q: `Что выведет код?<pre><code>for (let i = 0; i &lt; 10; i += 3) {
  console.log(i);
}</code></pre>`, options: ['0 3 6 9', '3 6 9', '0 3 6', '0 3 6 9 12'], answer: 0, explain: 'i = 0, 3, 6, 9; следующее 12 уже не меньше 10.' },
            { type: 'choice', q: 'Что делает <code>continue</code>?', options: ['Завершает программу', 'Завершает весь цикл', 'Пропускает остаток текущего прохода и переходит к следующему', 'Повторяет текущий проход'], answer: 2, explain: 'continue — «этот раз пропускаем, едем дальше». Выход из цикла — break.' },
            { type: 'input', q: `Что выведет код?<pre><code>let s = 0;
for (let i = 1; i &lt;= 10; i++) {
  if (i === 4) break;
  s += i;
}
console.log(s);</code></pre>`, answer: ['6'], explain: 'Складываем 1 + 2 + 3 = 6, на i = 4 цикл прерывается.' },
            { type: 'jscode', q: 'Напиши функцию <code>sumTo(n)</code> — сумма всех чисел от 1 до n.', starter: `function sumTo(n) {
  let s = 0;
  // цикл
  return s;
}`, solution: `function sumTo(n) {
  let s = 0;
  for (let i = 1; i <= n; i++) s += i;
  return s;
}`, tests: [{ call: 'sumTo(4)', expect: 10 }, { call: 'sumTo(100)', expect: 5050 }, { call: 'sumTo(1)', expect: 1 }], explain: 'Классический накопитель: s += i в цикле от 1 до n.' },
            { type: 'jscode', q: 'Напиши функцию <code>factorial(n)</code>: произведение 1 · 2 · … · n. Для n = 0 ответ 1.', starter: `function factorial(n) {

}`, solution: `function factorial(n) {
  let p = 1;
  for (let i = 2; i <= n; i++) p *= i;
  return p;
}`, tests: [{ call: 'factorial(5)', expect: 120 }, { call: 'factorial(0)', expect: 1 }, { call: 'factorial(1)', expect: 1 }], explain: 'Для произведения начинаем с 1 (а не с 0!), иначе всё умножится на ноль.' },
            { type: 'jscode', q: 'Напиши функцию <code>countdown(n)</code>, которая возвращает строку обратного отсчёта: <code>countdown(3)</code> → <code>\'3 2 1 Старт!\'</code>.', starter: `function countdown(n) {

}`, solution: `function countdown(n) {
  let s = '';
  for (let i = n; i >= 1; i--) s += i + ' ';
  return s + 'Старт!';
}`, tests: [{ call: 'countdown(3)', expect: '3 2 1 Старт!' }, { call: 'countdown(1)', expect: '1 Старт!' }], explain: 'Цикл идёт вниз (i--), к строке приклеиваем число и пробел.' },
            { type: 'choice', q: `Сколько раз выполнится тело цикла?<pre><code>let n = 64;
while (n > 1) {
  n = n / 2;
}</code></pre>`, options: ['5', '6', '32', '64'], answer: 1, explain: '64 → 32 → 16 → 8 → 4 → 2 → 1: шесть делений.' }
          ]
        }
      ]
    },
    {
      id: 'javascript-u2', level: 2, title: 'Функции, массивы, объекты',
      lessons: [
        {
          id: 'javascript-u2-l1', title: 'Функции подробнее', minutes: 16,
          theory: `<p>Функции бывают разных видов:</p>
<pre><code>// объявление функции
function square(x) {
  return x * x;
}

// стрелочная функция — короткая запись
const cube = (x) => x * x * x;

// параметр по умолчанию
function hello(name = 'гость') {
  return 'Привет, ' + name;
}
hello();        // 'Привет, гость'
hello('Нурай'); // 'Привет, Нурай'</code></pre>
<p><code>return</code> сразу выходит из функции. Код после него не выполнится.</p>
<p>Функцию можно передать в другую функцию как значение — так работают <code>map</code>, <code>filter</code>, обработчики событий.</p>
<p>Хорошая функция делает <b>одно дело</b> и называется глаголом: <code>getTotal</code>, <code>isValid</code>, <code>formatDate</code>.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>((a, b) => a * b)(3, 4)</code>?', options: ['7', '12', '34', 'undefined'], answer: 1, explain: 'Это стрелочная функция, которую сразу вызвали с 3 и 4.' },
            { type: 'choice', q: `Что вернёт f()?<pre><code>function f() {
  return 1;
  return 2;
}</code></pre>`, options: ['1', '[1, 2]', 'undefined', '2'], answer: 0, explain: 'Первый return завершает функцию, до второго дело не доходит.' },
            { type: 'choice', q: 'Что вернёт <code>hello()</code> из теории (параметр по умолчанию \'гость\')?', options: ['\'Привет, undefined\'', 'ошибка', '\'Привет, \'', '\'Привет, гость\''], answer: 3, explain: 'Аргумент не передан — подставляется значение по умолчанию.' },
            { type: 'jscode', q: 'Напиши функцию <code>average(a, b, c)</code> — среднее арифметическое трёх чисел.', starter: `function average(a, b, c) {

}`, solution: `function average(a, b, c) {
  return (a + b + c) / 3;
}`, tests: [{ call: 'average(3, 4, 5)', expect: 4 }, { call: 'average(5, 5, 2)', expect: 4 }, { call: 'average(0, 0, 3)', expect: 1 }], explain: 'Скобки обязательны: сначала сумма, потом деление.' },
            { type: 'jscode', q: 'Напиши <code>toFahrenheit(c)</code>: перевод градусов Цельсия в Фаренгейты по формуле F = C · 9 / 5 + 32.', starter: `function toFahrenheit(c) {

}`, solution: `function toFahrenheit(c) {
  return c * 9 / 5 + 32;
}`, tests: [{ call: 'toFahrenheit(0)', expect: 32 }, { call: 'toFahrenheit(100)', expect: 212 }, { call: 'toFahrenheit(-40)', expect: -40 }], explain: 'Просто перепиши формулу. Забавно: при −40 обе шкалы совпадают.' },
            { type: 'jscode', q: 'Напиши <code>welcome(name, lang)</code> с параметром по умолчанию <code>lang = \'ru\'</code>. Если lang равен <code>\'kg\'</code>, верни <code>\'Салам, \' + name</code>, иначе <code>\'Привет, \' + name</code>.', starter: `function welcome(name, lang = 'ru') {

}`, solution: `function welcome(name, lang = 'ru') {
  if (lang === 'kg') return 'Салам, ' + name;
  return 'Привет, ' + name;
}`, tests: [{ call: "welcome('Аза')", expect: 'Привет, Аза' }, { call: "welcome('Аза', 'kg')", expect: 'Салам, Аза' }], explain: 'Если второй аргумент не передали, lang = \'ru\'.' },
            { type: 'order', q: 'Собери стрелочную функцию, которая возвращает квадрат числа.', words: ['const', 'square', '=', '(x)', '=>', 'x * x;'], explain: 'Стрелочная функция: (параметры) => выражение. Результат выражения возвращается сам.' }
          ]
        },
        {
          id: 'javascript-u2-l2', title: 'Массивы', minutes: 16,
          theory: `<pre><code>const fruits = ['яблоко', 'груша'];
fruits.push('слива');     // в конец  → ['яблоко','груша','слива']
fruits.pop();             // убрать последний
fruits.unshift('киви');   // в начало
fruits.shift();           // убрать первый
fruits.indexOf('груша');  // 1  (или -1, если нет)
fruits.includes('банан'); // false
fruits.slice(0, 1);       // ['яблоко'] — копия части
fruits.length;            // 2</code></pre>
<p>Перебор:</p>
<pre><code>for (const f of fruits) { console.log(f); }
for (let i = 0; i &lt; fruits.length; i++) { console.log(i, fruits[i]); }</code></pre>
<p><b>Ловушка</b>: <code>[10, 9, 1].sort()</code> даст <code>[1, 10, 9]</code> — по умолчанию сортируются строки! Для чисел: <code>arr.sort((a, b) => a - b)</code>.</p>
<p>Массив, объявленный через <code>const</code>, менять можно (push, pop), нельзя только присвоить переменной новый массив.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>[\'а\', \'б\', \'в\'].indexOf(\'г\')</code>?', options: ['3', 'undefined', '-1', '0'], answer: 2, explain: 'Если элемента нет, indexOf возвращает -1.' },
            { type: 'choice', q: `Что выведет код?<pre><code>const a = [1, 2, 3];
a.push(4);
a.shift();
console.log(a);</code></pre>`, options: ['[1, 2, 3]', '[2, 3, 4]', '[1, 2, 3, 4]', '[2, 3]'], answer: 1, explain: 'push добавил 4 в конец, shift убрал 1 из начала.' },
            { type: 'choice', q: 'Что вернёт <code>[10, 9, 1].sort()</code>?', options: ['[1, 10, 9]', '[9, 10, 1]', '[1, 9, 10]', '[10, 9, 1]'], answer: 0, explain: 'Без функции сравнения числа сортируются как строки: «1» < «10» < «9».' },
            { type: 'jscode', q: 'Напиши <code>sumArray(arr)</code> — сумма всех чисел массива. Для пустого массива — 0.', starter: `function sumArray(arr) {

}`, solution: `function sumArray(arr) {
  let s = 0;
  for (const x of arr) s += x;
  return s;
}`, tests: [{ call: 'sumArray([1, 2, 3])', expect: 6 }, { call: 'sumArray([])', expect: 0 }, { call: 'sumArray([-5, 5, 10])', expect: 10 }], explain: 'Накопитель s = 0 и цикл for…of.' },
            { type: 'jscode', q: 'Напиши <code>maxArray(arr)</code> — наибольший элемент массива (массив не пустой, числа могут быть отрицательными).', starter: `function maxArray(arr) {

}`, solution: `function maxArray(arr) {
  let m = arr[0];
  for (const x of arr) if (x > m) m = x;
  return m;
}`, tests: [{ call: 'maxArray([3, 8, 1])', expect: 8 }, { call: 'maxArray([-4, -2, -9])', expect: -2 }, { call: 'maxArray([7])', expect: 7 }], explain: 'Начинай с arr[0], а не с 0 — иначе для отрицательных чисел ответ будет неверным.' },
            { type: 'jscode', q: 'Напиши <code>countPositive(arr)</code> — сколько в массиве чисел больше нуля.', starter: `function countPositive(arr) {

}`, solution: `function countPositive(arr) {
  let c = 0;
  for (const x of arr) if (x > 0) c++;
  return c;
}`, tests: [{ call: 'countPositive([1, -2, 3, 0])', expect: 2 }, { call: 'countPositive([-1, -1])', expect: 0 }], explain: 'Счётчик c увеличиваем только когда x > 0. Ноль не положительный.' },
            { type: 'input', q: 'Чему равно <code>[\'a\', \'b\', \'c\', \'d\'].slice(1, 3).length</code>?', answer: ['2'], explain: 'slice(1, 3) берёт индексы 1 и 2: [\'b\', \'c\'].' }
          ]
        },
        {
          id: 'javascript-u2-l3', title: 'map, filter, reduce', minutes: 18,
          theory: `<p>Три «суперметода» массивов принимают функцию:</p>
<p><b>map</b> — превратить каждый элемент. Длина та же.</p>
<pre><code>[1, 2, 3].map(x => x * 2)  // [2, 4, 6]</code></pre>
<p><b>filter</b> — оставить только подходящие (функция возвращает true/false).</p>
<pre><code>[5, 12, 8, 20].filter(x => x > 10)  // [12, 20]</code></pre>
<p><b>reduce</b> — «свернуть» массив в одно значение.</p>
<pre><code>[1, 2, 3, 4].reduce((sum, x) => sum + x, 0)  // 10
// 0 — начальное значение sum
// шаги: 0+1=1, 1+2=3, 3+3=6, 6+4=10</code></pre>
<p>Их можно соединять в цепочку:</p>
<pre><code>[1, 2, 3, 4, 5]
  .filter(x => x % 2 === 1)  // [1, 3, 5]
  .map(x => x * x)           // [1, 9, 25]
  .reduce((s, x) => s + x, 0) // 35</code></pre>
<p>Исходный массив не меняется — получаем новый.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>[1, 2, 3].map(x => x + 1)</code>?', options: ['6', '[1, 2, 3, 1]', '9', '[2, 3, 4]'], answer: 3, explain: 'К каждому элементу прибавили 1.' },
            { type: 'choice', q: 'Что вернёт <code>[\'кот\', \'слон\', \'ёж\'].filter(w => w.length > 2)</code>?', options: ['[3, 4, 2]', '[\'ёж\']', '[\'кот\', \'слон\']', '[\'слон\']'], answer: 2, explain: 'Длины 3, 4, 2. Больше 2 — «кот» и «слон».' },
            { type: 'input', q: 'Что вернёт <code>[2, 3, 4].reduce((p, x) => p * x, 1)</code>?', answer: ['24'], explain: '1 · 2 = 2, 2 · 3 = 6, 6 · 4 = 24.' },
            { type: 'jscode', q: 'Напиши <code>doubleAll(arr)</code>, которая возвращает новый массив, где каждое число удвоено. Используй <code>map</code>.', starter: `function doubleAll(arr) {
  return arr.map(/* ... */);
}`, solution: `function doubleAll(arr) {
  return arr.map(x => x * 2);
}`, tests: [{ call: 'doubleAll([1, 2, 3])', expect: [2, 4, 6] }, { call: 'doubleAll([])', expect: [] }], explain: '<code>arr.map(x => x * 2)</code>' },
            { type: 'jscode', q: 'Напиши <code>onlyEven(arr)</code> — только чётные числа массива. Используй <code>filter</code>.', starter: `function onlyEven(arr) {

}`, solution: `function onlyEven(arr) {
  return arr.filter(x => x % 2 === 0);
}`, tests: [{ call: 'onlyEven([1, 2, 3, 4, 6])', expect: [2, 4, 6] }, { call: 'onlyEven([1, 3])', expect: [] }], explain: '<code>arr.filter(x => x % 2 === 0)</code>' },
            { type: 'jscode', q: 'В корзине цены товаров в сомах. Напиши <code>total(prices)</code> — общая сумма через <code>reduce</code>.', starter: `function total(prices) {

}`, solution: `function total(prices) {
  return prices.reduce((s, x) => s + x, 0);
}`, tests: [{ call: 'total([120, 80, 50])', expect: 250 }, { call: 'total([])', expect: 0 }], explain: 'Не забудь начальное значение 0 — без него reduce на пустом массиве выдаёт ошибку.' },
            { type: 'jscode', q: 'Напиши <code>squaresOfOdd(arr)</code>: взять нечётные числа и вернуть массив их квадратов. <code>[1, 2, 3]</code> → <code>[1, 9]</code>.', starter: `function squaresOfOdd(arr) {

}`, solution: `function squaresOfOdd(arr) {
  return arr.filter(x => x % 2 !== 0).map(x => x * x);
}`, tests: [{ call: 'squaresOfOdd([1, 2, 3])', expect: [1, 9] }, { call: 'squaresOfOdd([5, 6, 7])', expect: [25, 49] }], explain: 'Цепочка: сначала filter, потом map. Для нечётных удобнее x % 2 !== 0 (работает и с отрицательными).' }
          ]
        },
        {
          id: 'javascript-u2-l4', title: 'Объекты', minutes: 17,
          theory: `<p><b>Объект</b> хранит данные парами «ключ: значение» — как анкета:</p>
<pre><code>const student = {
  name: 'Мээрим',
  grade: 8,
  hobbies: ['рисование', 'шахматы'],
  sayHi() { return 'Я ' + this.name; }  // метод — функция внутри объекта
};

student.name          // 'Мээрим'
student['grade']      // 8 — через квадратные скобки
student.city = 'Бишкек';   // добавили новое свойство
student.grade = 9;         // изменили
delete student.hobbies;    // удалили
student.sayHi()       // 'Я Мээрим'
Object.keys(student)  // массив ключей</code></pre>
<p>Квадратные скобки нужны, когда ключ лежит в переменной: <code>const k = 'name'; student[k]</code>.</p>
<p>Несуществующее свойство даёт <code>undefined</code>. Проверить наличие: <code>'city' in student</code>.</p>
<p>Короткая запись: если переменные называются как ключи, можно писать <code>{ name, grade }</code> вместо <code>{ name: name, grade: grade }</code>.</p>`,
          exercises: [
            { type: 'choice', q: `Что выведет код?<pre><code>const p = { name: 'Тимур', age: 15 };
const key = 'age';
console.log(p[key]);</code></pre>`, options: ['undefined', '15', 'Тимур', '\'age\''], answer: 1, explain: 'p[key] — то же, что p[\'age\'] или p.age.' },
            { type: 'choice', q: 'Что вернёт <code>({ a: 1 }).b</code>?', options: ['undefined', 'ошибка', '0', 'null'], answer: 0, explain: 'Свойства b нет — получаем undefined, без ошибки.' },
            { type: 'choice', q: 'Что вернёт <code>Object.keys({ x: 1, y: 2, z: 3 })</code>?', options: ['{ x, y, z }', '[1, 2, 3]', '3', '[\'x\', \'y\', \'z\']'], answer: 3, explain: 'Object.keys даёт массив названий свойств.' },
            { type: 'jscode', q: 'Напиши <code>makeStudent(name, grade)</code>, которая возвращает объект <code>{ name: ..., grade: ... }</code>.', starter: `function makeStudent(name, grade) {

}`, solution: `function makeStudent(name, grade) {
  return { name: name, grade: grade };
}`, tests: [{ call: "makeStudent('Аян', 8)", expect: { name: 'Аян', grade: 8 } }, { call: "makeStudent('Лия', 9).grade", expect: 9 }], explain: 'Можно и короче: <code>return { name, grade };</code>' },
            { type: 'jscode', q: 'Напиши <code>fullName(person)</code>: для <code>{ first: \'Чынгыз\', last: \'Айтматов\' }</code> вернуть <code>\'Чынгыз Айтматов\'</code>.', starter: `function fullName(person) {

}`, solution: `function fullName(person) {
  return person.first + ' ' + person.last;
}`, tests: [{ call: "fullName({ first: 'Чынгыз', last: 'Айтматов' })", expect: 'Чынгыз Айтматов' }, { call: "fullName({ first: 'Ада', last: 'Лавлейс' })", expect: 'Ада Лавлейс' }], explain: 'Достаём два свойства через точку и склеиваем с пробелом.' },
            { type: 'jscode', q: 'Напиши <code>countLetters(word)</code>, которая возвращает объект: сколько раз встречается каждая буква. <code>\'мама\'</code> → <code>{ м: 2, а: 2 }</code>.', starter: `function countLetters(word) {
  const result = {};
  // для каждой буквы увеличь result[буква]
  return result;
}`, solution: `function countLetters(word) {
  const result = {};
  for (const ch of word) {
    result[ch] = (result[ch] || 0) + 1;
  }
  return result;
}`, tests: [{ call: "countLetters('мама')", expect: { 'м': 2, 'а': 2 } }, { call: "countLetters('кот')", expect: { 'к': 1, 'о': 1, 'т': 1 } }], explain: 'Если буквы ещё нет, result[ch] — undefined, а <code>undefined || 0</code> даёт 0.' },
            { type: 'order', q: 'Собери объект книги.', words: ['const book = {', "title: 'Белый пароход',", 'pages: 160', '};'], explain: 'Пары ключ: значение разделяются запятыми, объект — в фигурных скобках.' }
          ]
        },
        {
          id: 'javascript-u2-l5', title: 'Методы строк', minutes: 16,
          theory: `<pre><code>'  привет  '.trim()          // 'привет' — убрать пробелы по краям
'a,b,c'.split(',')           // ['a', 'b', 'c'] — разрезать
['a', 'b', 'c'].join('-')    // 'a-b-c' — склеить массив
'мама'.replace('м', 'п')     // 'пама' — заменяет только первое
'мама'.replaceAll('м', 'п')  // 'папа'
'ха'.repeat(3)               // 'хахаха'
'7'.padStart(3, '0')         // '007'
'Бишкек'.indexOf('к')        // 3
'Ок'.startsWith('О')         // true</code></pre>
<p>Приём «через массив»: строку разбиваем <code>split</code>, работаем с массивом (<code>reverse</code>, <code>map</code>, <code>filter</code>), склеиваем <code>join</code>.</p>
<pre><code>'кот'.split('')            // ['к', 'о', 'т']
'кот'.split('').reverse().join('')  // 'ток'</code></pre>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>\'один два три\'.split(\' \')</code>?', options: ['\'одиндватри\'', '[\'один два три\']', '[\'один\', \'два\', \'три\']', '3'], answer: 2, explain: 'Строка режется по пробелам на массив слов.' },
            { type: 'choice', q: 'Что вернёт <code>\'ла\'.repeat(2) + \'!\'</code>?', options: ['\'ла!\'', '\'лала!\'', '\'ла2!\'', '\'ла!ла!\''], answer: 1, explain: 'repeat(2) повторяет строку дважды, потом приклеиваем «!».' },
            { type: 'choice', q: 'Что вернёт <code>\'5\'.padStart(3, \'0\')</code>?', options: ['\'005\'', '\'0005\'', '\'500\'', '\'5\''], answer: 0, explain: 'Дополняем слева нулями до длины 3.' },
            { type: 'jscode', q: 'Напиши <code>reverseWords(s)</code>, которая меняет порядок слов: <code>\'я люблю код\'</code> → <code>\'код люблю я\'</code>.', starter: `function reverseWords(s) {

}`, solution: `function reverseWords(s) {
  return s.split(' ').reverse().join(' ');
}`, tests: [{ call: "reverseWords('я люблю код')", expect: 'код люблю я' }, { call: "reverseWords('привет')", expect: 'привет' }], explain: 'split(\' \') → reverse() → join(\' \').' },
            { type: 'jscode', q: 'Напиши <code>isPalindrome(word)</code> — true, если слово читается одинаково в обе стороны (без учёта регистра). <code>\'Шалаш\'</code> → true.', starter: `function isPalindrome(word) {

}`, solution: `function isPalindrome(word) {
  const w = word.toLowerCase();
  return w === w.split('').reverse().join('');
}`, tests: [{ call: "isPalindrome('Шалаш')", expect: true }, { call: "isPalindrome('казан')", expect: false }, { call: "isPalindrome('топот')", expect: true }], explain: 'Сначала toLowerCase, потом сравниваем с перевёрнутой копией.' },
            { type: 'jscode', q: 'Напиши <code>capitalize(s)</code>: первая буква большая, остальные маленькие. <code>\'бИШКЕК\'</code> → <code>\'Бишкек\'</code>.', starter: `function capitalize(s) {

}`, solution: `function capitalize(s) {
  return s[0].toUpperCase() + s.slice(1).toLowerCase();
}`, tests: [{ call: "capitalize('бИШКЕК')", expect: 'Бишкек' }, { call: "capitalize('ош')", expect: 'Ош' }], explain: 's[0] — первая буква, s.slice(1) — всё остальное.' },
            { type: 'input', q: 'Что вернёт <code>\'a-b-c\'.split(\'-\').join(\'+\')</code>? (без кавычек)', answer: ['a+b+c'], explain: 'Разрезали по дефисам, склеили плюсами.' }
          ]
        }
      ]
    },
    {
      id: 'javascript-u3', level: 3, title: 'Данные, замыкания, DOM и асинхронность',
      lessons: [
        {
          id: 'javascript-u3-l1', title: 'Массивы объектов', minutes: 18,
          theory: `<p>Реальные данные почти всегда — массив объектов: список учеников, товаров, сообщений.</p>
<pre><code>const students = [
  { name: 'Аян', score: 87 },
  { name: 'Бегимай', score: 95 },
  { name: 'Данияр', score: 72 }
];

students.find(s => s.score > 90)   // { name: 'Бегимай', score: 95 } — первый подходящий
students.some(s => s.score &lt; 75)   // true — хотя бы один
students.every(s => s.score > 50)  // true — все
students.map(s => s.name)          // ['Аян', 'Бегимай', 'Данияр']

// сортировка по баллам по убыванию (копия через slice)
students.slice().sort((a, b) => b.score - a.score)</code></pre>
<p>Функция сравнения в <code>sort</code> возвращает отрицательное число, если a должен стоять раньше b; положительное — если позже.</p>
<p><code>a - b</code> — по возрастанию, <code>b - a</code> — по убыванию.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>students.find(s => s.score > 100)</code> для массива из теории?', options: ['false', '[]', 'null', 'undefined'], answer: 3, explain: 'Если ничего не найдено, find возвращает undefined. (filter вернул бы пустой массив.)' },
            { type: 'choice', q: 'Чем отличается <code>some</code> от <code>every</code>?', options: ['some возвращает массив, every — число', 'every — хотя бы один, some — все', 'some — хотя бы один подходит, every — подходят все', 'Ничем'], answer: 2, explain: 'some = «есть ли хоть один», every = «все ли».' },
            { type: 'choice', q: 'Как отсортировать объекты по полю age по ВОЗРАСТАНИЮ?', options: ['arr.sort((a, b) => b.age - a.age)', 'arr.sort((a, b) => a.age - b.age)', 'arr.sort(age)', 'arr.sort()'], answer: 1, explain: 'a.age - b.age отрицательно, когда a младше — тогда a идёт раньше.' },
            { type: 'jscode', q: 'Напиши <code>topStudent(list)</code> — имя ученика с наибольшим score.', starter: `function topStudent(list) {

}`, solution: `function topStudent(list) {
  let best = list[0];
  for (const s of list) if (s.score > best.score) best = s;
  return best.name;
}`, tests: [{ call: "topStudent([{ name: 'Аян', score: 87 }, { name: 'Бегимай', score: 95 }, { name: 'Данияр', score: 72 }])", expect: 'Бегимай' }, { call: "topStudent([{ name: 'Ли', score: 50 }])", expect: 'Ли' }], explain: 'Тот же поиск максимума, только сравниваем s.score, а возвращаем name.' },
            { type: 'jscode', q: 'Напиши <code>averageScore(list)</code> — средний балл (поле score) всех учеников.', starter: `function averageScore(list) {

}`, solution: `function averageScore(list) {
  return list.reduce((s, x) => s + x.score, 0) / list.length;
}`, tests: [{ call: 'averageScore([{ score: 80 }, { score: 90 }, { score: 100 }])', expect: 90 }, { call: 'averageScore([{ score: 5 }, { score: 4 }])', expect: 4.5 }], explain: 'Сумма через reduce (начальное значение 0), делим на длину.' },
            { type: 'jscode', q: 'Напиши <code>namesByAge(people)</code> — массив имён, отсортированных от младшего к старшему.', starter: `function namesByAge(people) {

}`, solution: `function namesByAge(people) {
  return people.slice().sort((a, b) => a.age - b.age).map(p => p.name);
}`, tests: [{ call: "namesByAge([{ name: 'Ая', age: 15 }, { name: 'Бо', age: 12 }, { name: 'Ви', age: 14 }])", expect: ['Бо', 'Ви', 'Ая'] }], explain: 'Сортируем копию по age, затем map вытаскивает имена.' },
            { type: 'jscode', q: 'Напиши <code>passed(list)</code> — массив имён тех, у кого score не меньше 60.', starter: `function passed(list) {

}`, solution: `function passed(list) {
  return list.filter(s => s.score >= 60).map(s => s.name);
}`, tests: [{ call: "passed([{ name: 'А', score: 60 }, { name: 'Б', score: 59 }, { name: 'В', score: 99 }])", expect: ['А', 'В'] }, { call: "passed([{ name: 'Г', score: 10 }])", expect: [] }], explain: 'filter отбирает, map превращает объекты в имена.' }
          ]
        },
        {
          id: 'javascript-u3-l2', title: 'Область видимости и замыкания', minutes: 18,
          theory: `<p><b>Область видимости</b> — где переменная «видна». Переменная, объявленная через <code>let</code>/<code>const</code> внутри <code>{ }</code>, живёт только внутри этих скобок.</p>
<pre><code>let x = 1;
if (true) {
  let x = 2;      // другая x, только внутри блока
  console.log(x); // 2
}
console.log(x);   // 1</code></pre>
<p>Функция видит переменные снаружи себя, а снаружи не видно то, что внутри функции.</p>
<p><b>Замыкание</b> — функция, которая «помнит» переменные места, где её создали, даже когда то место уже закончило работу:</p>
<pre><code>function makeCounter() {
  let n = 0;
  return function () {
    n++;
    return n;
  };
}
const c = makeCounter();
c(); // 1
c(); // 2   — n сохраняется между вызовами
const d = makeCounter();
d(); // 1   — у d своя отдельная n</code></pre>
<p>Замыкания используют для счётчиков, настроек, «приватных» данных.</p>`,
          exercises: [
            { type: 'choice', q: `Что выведет код?<pre><code>let a = 'снаружи';
function f() {
  let a = 'внутри';
}
f();
console.log(a);</code></pre>`, options: ['снаружи', 'undefined', 'ошибка', 'внутри'], answer: 0, explain: 'a внутри функции — отдельная переменная, внешнюю она не меняет.' },
            { type: 'choice', q: `Что выведет код?<pre><code>if (true) {
  const secret = 42;
}
console.log(secret);</code></pre>`, options: ['null', '42', 'undefined', 'Ошибка: secret не определена'], answer: 3, explain: 'const живёт только в своём блоке { }. Снаружи такой переменной нет.' },
            { type: 'choice', q: 'Что такое замыкание?', options: ['Функция без параметров', 'Ошибка в цикле', 'Функция, которая помнит переменные из места, где её создали', 'Закрытие вкладки браузера'], answer: 2, explain: 'Например, счётчик помнит своё n между вызовами.' },
            { type: 'jscode', q: 'Напиши <code>makeCounter()</code>, которая возвращает функцию-счётчик: первый вызов даёт 1, второй 2 и т.д.', starter: `function makeCounter() {
  let n = 0;
  // верни функцию
}`, solution: `function makeCounter() {
  let n = 0;
  return function () {
    n++;
    return n;
  };
}`, tests: [{ call: '(function () { const c = makeCounter(); c(); c(); return c(); })()', expect: 3 }, { call: '(function () { const a = makeCounter(); const b = makeCounter(); a(); a(); return b(); })()', expect: 1 }], explain: 'Внутренняя функция увеличивает n из внешней. У каждого счётчика своя n.' },
            { type: 'jscode', q: 'Напиши <code>makeAdder(n)</code>, которая возвращает функцию, прибавляющую n: <code>makeAdder(5)(3)</code> → 8.', starter: `function makeAdder(n) {

}`, solution: `function makeAdder(n) {
  return function (x) {
    return x + n;
  };
}`, tests: [{ call: 'makeAdder(5)(3)', expect: 8 }, { call: 'makeAdder(-1)(10)', expect: 9 }], explain: 'Возвращаем функцию от x, которая помнит n.' },
            { type: 'jscode', q: 'Напиши <code>makeMultiplier(k)</code> и с её помощью функцию <code>tripleAll(arr)</code>, которая утраивает все числа массива (используй <code>map(makeMultiplier(3))</code>).', starter: `function makeMultiplier(k) {

}

function tripleAll(arr) {

}`, solution: `function makeMultiplier(k) {
  return function (x) { return x * k; };
}

function tripleAll(arr) {
  return arr.map(makeMultiplier(3));
}`, tests: [{ call: 'makeMultiplier(2)(7)', expect: 14 }, { call: 'tripleAll([1, 2, 3])', expect: [3, 6, 9] }], explain: 'makeMultiplier(3) — это функция x => x * 3, её и передаём в map.' },
            { type: 'input', q: `Что вернёт последний вызов?<pre><code>const c1 = makeCounter();
const c2 = makeCounter();
c1(); c1(); c2();
c1();</code></pre>`, answer: ['3'], explain: 'У c1 и c2 разные n. c1 вызвали трижды: 1, 2, 3.' }
          ]
        },
        {
          id: 'javascript-u3-l3', title: 'DOM: как JS видит страницу', minutes: 17,
          theory: `<p>Браузер превращает HTML в дерево объектов — <b>DOM</b> (Document Object Model). Через него JS читает и меняет страницу.</p>
<pre><code>const title = document.querySelector('h1');      // первый h1
const items = document.querySelectorAll('.item'); // все с классом item
title.textContent = 'Новый заголовок';           // поменять текст
title.style.color = 'tomato';                    // поменять стиль
title.classList.add('big');                      // добавить класс
title.classList.toggle('hidden');                // включить/выключить класс

const li = document.createElement('li');  // создать элемент
li.textContent = 'Купить хлеб';
document.querySelector('ul').append(li);  // вставить в список</code></pre>
<p><code>querySelector</code> принимает CSS-селектор: <code>'#menu'</code> — по id, <code>'.card'</code> — по классу, <code>'nav a'</code> — ссылки внутри nav.</p>
<p><code>textContent</code> вставляет текст как есть, а <code>innerHTML</code> разбирает HTML-теги. С innerHTML осторожно: если вставить туда текст от пользователя, можно открыть дыру для взлома.</p>
<p>В заданиях ниже мы тренируем логику, которая потом пригодится для DOM: собираем HTML-строки и списки классов.</p>`,
          exercises: [
            { type: 'choice', q: 'Что вернёт <code>document.querySelector(\'.card\')</code>?', options: ['Все элементы с классом card', 'Первый элемент с классом card', 'Элемент с id="card"', 'Количество карточек'], answer: 1, explain: 'querySelector — первый подходящий; все сразу — querySelectorAll.' },
            { type: 'choice', q: 'Как поменять текст элемента <code>el</code> безопасно?', options: ['el.textContent = \'Привет\'', 'el = \'Привет\'', 'el.text(\'Привет\')', 'document.write(\'Привет\')'], answer: 0, explain: 'textContent вставляет текст без разбора тегов — это безопасно.' },
            { type: 'choice', q: 'Что делает <code>el.classList.toggle(\'dark\')</code>?', options: ['Меняет цвет на чёрный', 'Всегда добавляет класс', 'Всегда удаляет класс', 'Добавляет, если класса нет, и удаляет, если есть'], answer: 3, explain: 'toggle — переключатель, как выключатель света.' },
            { type: 'jscode', q: 'Напиши <code>makeList(items)</code>, которая из массива строк собирает HTML списка: <code>[\'чай\', \'хлеб\']</code> → <code>\'&lt;ul&gt;&lt;li&gt;чай&lt;/li&gt;&lt;li&gt;хлеб&lt;/li&gt;&lt;/ul&gt;\'</code>.', starter: `function makeList(items) {

}`, solution: `function makeList(items) {
  return '<ul>' + items.map(x => '<li>' + x + '</li>').join('') + '</ul>';
}`, tests: [{ call: "makeList(['чай', 'хлеб'])", expect: '<ul><li>чай</li><li>хлеб</li></ul>' }, { call: 'makeList([])', expect: '<ul></ul>' }], explain: 'map оборачивает каждый пункт в li, join(\'\') склеивает без разделителей.' },
            { type: 'jscode', q: 'Напиши <code>link(url, text)</code>, которая возвращает HTML ссылки: <code>link(\'https://kg\', \'Сайт\')</code> → <code>\'&lt;a href="https://kg"&gt;Сайт&lt;/a&gt;\'</code>.', starter: `function link(url, text) {

}`, solution: `function link(url, text) {
  return '<a href="' + url + '">' + text + '</a>';
}`, tests: [{ call: "link('https://kg', 'Сайт')", expect: '<a href="https://kg">Сайт</a>' }, { call: "link('/about', 'О нас')", expect: '<a href="/about">О нас</a>' }], explain: 'Внутри одинарных кавычек JS можно спокойно писать двойные кавычки для атрибута.' },
            { type: 'jscode', q: 'Повтори логику <code>classList.toggle</code> на массиве: <code>toggleClass(classes, name)</code> возвращает НОВЫЙ массив — без name, если он был, или с name в конце, если его не было.', starter: `function toggleClass(classes, name) {

}`, solution: `function toggleClass(classes, name) {
  if (classes.includes(name)) return classes.filter(c => c !== name);
  return classes.concat(name);
}`, tests: [{ call: "toggleClass(['card', 'dark'], 'dark')", expect: ['card'] }, { call: "toggleClass(['card'], 'dark')", expect: ['card', 'dark'] }], explain: 'includes проверяет наличие; filter убирает; concat добавляет, не меняя исходный массив.' },
            { type: 'order', q: 'Собери код: создать пункт списка с текстом «Купить молоко» и добавить его в ul.', words: ["const li = document.createElement('li');", "li.textContent = 'Купить молоко';", "document.querySelector('ul').append(li);"], explain: 'Создаём → наполняем → вставляем на страницу.' }
          ]
        },
        {
          id: 'javascript-u3-l4', title: 'События', minutes: 17,
          theory: `<p>Страница реагирует на действия пользователя через <b>события</b>: клик, нажатие клавиши, ввод текста, отправка формы.</p>
<pre><code>const btn = document.querySelector('#like');
let likes = 0;
btn.addEventListener('click', function (event) {
  likes++;
  btn.textContent = '❤ ' + likes;
});</code></pre>
<p>Функция-обработчик получает объект события <code>event</code>:</p>
<ul>
<li><code>event.target</code> — элемент, по которому кликнули;</li>
<li><code>event.key</code> — какая клавиша нажата (<code>'Enter'</code>, <code>'Escape'</code>, <code>'a'</code>…);</li>
<li><code>event.preventDefault()</code> — отменить действие по умолчанию (например, перезагрузку страницы при отправке формы).</li>
</ul>
<p>Частые события: <code>click</code>, <code>input</code>, <code>keydown</code>, <code>submit</code>, <code>mouseover</code>.</p>
<p><b>Делегирование</b>: вместо 100 обработчиков на 100 кнопок ставим один на общего родителя и по <code>event.target</code> понимаем, что нажали.</p>`,
          exercises: [
            { type: 'choice', q: 'Какое событие срабатывает при каждом изменении текста в поле ввода?', options: ['load', 'click', 'input', 'submit'], answer: 2, explain: 'input — на каждую букву; submit — при отправке всей формы.' },
            { type: 'choice', q: 'Зачем в обработчике submit пишут <code>event.preventDefault()</code>?', options: ['Чтобы форма отправилась быстрее', 'Чтобы страница не перезагрузилась и можно было обработать данные в JS', 'Чтобы удалить форму', 'Чтобы очистить поля'], answer: 1, explain: 'По умолчанию браузер отправляет форму и перезагружает страницу.' },
            { type: 'choice', q: 'Что такое <code>event.target</code>?', options: ['Элемент, на котором произошло событие', 'Время события', 'Название события', 'Цель сайта'], answer: 0, explain: 'Например, кнопка, по которой кликнули.' },
            { type: 'jscode', q: 'Напиши <code>handleKey(e)</code>: если <code>e.key</code> равно <code>\'Enter\'</code> — верни <code>\'отправить\'</code>, если <code>\'Escape\'</code> — <code>\'закрыть\'</code>, иначе пустую строку.', starter: `function handleKey(e) {

}`, solution: `function handleKey(e) {
  if (e.key === 'Enter') return 'отправить';
  if (e.key === 'Escape') return 'закрыть';
  return '';
}`, tests: [{ call: "handleKey({ key: 'Enter' })", expect: 'отправить' }, { call: "handleKey({ key: 'Escape' })", expect: 'закрыть' }, { call: "handleKey({ key: 'a' })", expect: '' }], explain: 'Объект события — обычный объект, читаем его поле key.' },
            { type: 'jscode', q: 'Проверка формы перед отправкой. Напиши <code>isFormValid(form)</code>: true, если <code>form.name</code> не пустое (после trim) и <code>form.email</code> содержит <code>\'@\'</code>.', starter: `function isFormValid(form) {

}`, solution: `function isFormValid(form) {
  return form.name.trim() !== '' && form.email.includes('@');
}`, tests: [{ call: "isFormValid({ name: 'Айжан', email: 'a@mail.kg' })", expect: true }, { call: "isFormValid({ name: '   ', email: 'a@mail.kg' })", expect: false }, { call: "isFormValid({ name: 'Айжан', email: 'mail.kg' })", expect: false }], explain: 'Оба условия через &&. trim() убирает пробелы, чтобы «   » не считалось именем.' },
            { type: 'jscode', q: 'Делегирование: <code>whichButton(e)</code> получает событие с <code>e.target.dataset.action</code> (например <code>\'like\'</code>). Верни это действие, а если его нет (undefined) — <code>\'none\'</code>.', starter: `function whichButton(e) {

}`, solution: `function whichButton(e) {
  return e.target.dataset.action || 'none';
}`, tests: [{ call: "whichButton({ target: { dataset: { action: 'like' } } })", expect: 'like' }, { call: 'whichButton({ target: { dataset: {} } })', expect: 'none' }], explain: '<code>значение || \'none\'</code> подставит запасное значение, если первого нет.' },
            { type: 'order', q: 'Собери код: по клику на кнопку увеличить счётчик.', words: ["btn.addEventListener('click',", '() => {', 'count++;', '});'], explain: 'addEventListener(название события, функция-обработчик).' }
          ]
        },
        {
          id: 'javascript-u3-l5', title: 'Асинхронность: таймеры, промисы, async/await', minutes: 20,
          theory: `<p>Некоторые действия занимают время: загрузка данных из интернета, таймер. JS не стоит и не ждёт — он продолжает выполнять код, а результат обрабатывает <b>потом</b>. Это и есть <b>асинхронность</b>.</p>
<pre><code>console.log('1');
setTimeout(() => console.log('2'), 1000); // через 1 секунду
console.log('3');
// 1, 3, 2</code></pre>
<p>Даже <code>setTimeout(..., 0)</code> выполнится только после всего обычного кода.</p>
<p><b>Promise</b> (промис, «обещание») — объект, который позже даст результат или ошибку. Современный способ ждать — <code>async/await</code>:</p>
<pre><code>async function loadWeather() {
  try {
    const res = await fetch('https://example.com/weather.json');
    const data = await res.json();   // разбираем JSON
    return data.temp;
  } catch (err) {
    return 'Ошибка сети';
  }
}</code></pre>
<p><code>await</code> можно писать только внутри <code>async</code>-функции. Ошибки ловим через <code>try/catch</code>.</p>
<p><b>JSON</b> — текстовый формат данных: <code>JSON.stringify(obj)</code> превращает объект в строку, <code>JSON.parse(str)</code> — строку обратно в объект.</p>`,
          exercises: [
            { type: 'choice', q: `В каком порядке выведутся числа?<pre><code>console.log(1);
setTimeout(() => console.log(2), 0);
console.log(3);</code></pre>`, options: ['1 2 3', '1 3 2', '2 1 3', '3 2 1'], answer: 1, explain: 'Колбэк таймера ставится в очередь и выполнится после всего синхронного кода.' },
            { type: 'choice', q: `В каком порядке выведутся буквы?<pre><code>setTimeout(() => console.log('A'), 300);
setTimeout(() => console.log('B'), 100);
console.log('C');</code></pre>`, options: ['B A C', 'A B C', 'C A B', 'C B A'], answer: 3, explain: 'Сначала обычный код (C), потом таймер на 100 мс (B), потом на 300 мс (A).' },
            { type: 'choice', q: 'Где можно использовать <code>await</code>?', options: ['Только с setTimeout', 'Где угодно', 'Только внутри async-функции (или модуля)', 'Только в циклах'], answer: 2, explain: 'await «приостанавливает» async-функцию до готовности промиса.' },
            { type: 'jscode', q: 'Таймеры запущены одновременно. Напиши <code>timerOrder(tasks)</code>: по массиву <code>[{ name, delay }]</code> верни имена в порядке срабатывания (по возрастанию delay).', starter: `function timerOrder(tasks) {

}`, solution: `function timerOrder(tasks) {
  return tasks.slice().sort((a, b) => a.delay - b.delay).map(t => t.name);
}`, tests: [{ call: "timerOrder([{ name: 'A', delay: 300 }, { name: 'B', delay: 100 }, { name: 'C', delay: 200 }])", expect: ['B', 'C', 'A'] }, { call: "timerOrder([{ name: 'X', delay: 0 }])", expect: ['X'] }], explain: 'Сортируем копию по delay и берём имена.' },
            { type: 'jscode', q: 'Сервер прислал строку JSON. Напиши <code>getCity(json)</code>, которая достаёт из неё поле city. <code>\'{"city":"Бишкек","temp":-5}\'</code> → <code>\'Бишкек\'</code>.', starter: `function getCity(json) {

}`, solution: `function getCity(json) {
  return JSON.parse(json).city;
}`, tests: [{ call: "getCity('{\"city\":\"Бишкек\",\"temp\":-5}')", expect: 'Бишкек' }, { call: "getCity('{\"city\":\"Ош\"}')", expect: 'Ош' }], explain: 'JSON.parse превращает строку в объект, дальше — обычное обращение через точку.' },
            { type: 'jscode', q: 'Напиши <code>safeParse(json)</code>: вернуть разобранный объект, а если строка — не JSON, вернуть <code>null</code>. Используй <code>try/catch</code>.', starter: `function safeParse(json) {

}`, solution: `function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}`, tests: [{ call: "safeParse('{\"a\":1}')", expect: { a: 1 } }, { call: "safeParse('это не json')", expect: null }], explain: 'JSON.parse бросает ошибку на неправильной строке, catch её ловит.' },
            { type: 'order', q: 'Собери async-функцию загрузки данных.', words: ['async function load() {', "const res = await fetch('/data.json');", 'const data = await res.json();', 'return data;', '}'], explain: 'Сначала ждём ответ сервера, потом ждём разбор JSON, потом возвращаем.' }
          ]
        }
      ]
    }
  ]
});

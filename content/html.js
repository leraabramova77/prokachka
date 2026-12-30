registerSubject({
  id: 'html',
  title: 'HTML и CSS',
  subtitle: 'строим и украшаем веб-страницы',
  icon: '🌐',
  color: '#e8590c',
  placement: [
    { level: 1, type: 'choice', q: 'Какой тег делает самый главный заголовок страницы?', options: ['<p>', '<head>', '<title>', '<h1>'], answer: 3, explain: 'h1 — заголовок первого уровня, его видно на странице. title — название во вкладке браузера.' },
    { level: 1, type: 'choice', q: 'Какой атрибут у тега &lt;a&gt; задаёт адрес ссылки?', options: ['url', 'src', 'href', 'link'], answer: 2, explain: 'href — «куда ведёт ссылка». src используется у картинок.' },
    { level: 2, type: 'choice', q: 'Какой CSS-селектор выберет все элементы с классом <code>card</code>?', options: ['card', '.card', '*card', '#card'], answer: 1, explain: 'Точка — класс, решётка — id, просто слово — тег.' },
    { level: 2, type: 'choice', q: 'Из чего состоит «коробка» элемента в CSS (от центра наружу)?', options: ['content → padding → border → margin', 'margin → border → padding → content', 'content → margin → border → padding', 'border → content → padding → margin'], answer: 0, explain: 'Содержимое, внутренний отступ, рамка, внешний отступ.' },
    { level: 3, type: 'choice', q: 'Какое свойство в flexbox выравнивает элементы по главной оси (по горизонтали в строке)?', options: ['flex-wrap', 'text-align', 'align-items', 'justify-content'], answer: 3, explain: 'justify-content — по главной оси, align-items — по поперечной.' },
    { level: 3, type: 'choice', q: 'Что делает <code>@media (max-width: 600px) { ... }</code>?', options: ['Запрещает телефоны', 'Задаёт ширину страницы 600px', 'Применяет стили только на экранах шириной до 600px', 'Включает видео'], answer: 2, explain: 'Медиазапрос — стили «по условию»; так делают адаптивные сайты.' }
  ],
  units: [
    {
      id: 'html-u1', level: 1, title: 'HTML: каркас страницы',
      lessons: [
        {
          id: 'html-u1-l1', title: 'Теги и структура страницы', minutes: 14,
          theory: `<p><b>HTML</b> — язык разметки: он говорит браузеру, где на странице заголовок, где абзац, где картинка. Разметка делается <b>тегами</b>:</p>
<pre><code>&lt;p&gt;Это абзац текста.&lt;/p&gt;</code></pre>
<p><code>&lt;p&gt;</code> — открывающий тег, <code>&lt;/p&gt;</code> — закрывающий (со слешем). Вместе с содержимым это <b>элемент</b>. Некоторые теги одиночные: <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code>.</p>
<p>Скелет любой страницы:</p>
<pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="ru"&gt;
  &lt;head&gt;
    &lt;meta charset="utf-8"&gt;
    &lt;title&gt;Моя страница&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Привет, мир!&lt;/h1&gt;
    &lt;p&gt;Я учу HTML.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
<p><code>head</code> — служебная часть (название вкладки, кодировка), её не видно. <code>body</code> — всё, что видно на странице.</p>
<p>Теги вкладываются друг в друга, как матрёшки, и закрываются в обратном порядке: <code>&lt;p&gt;&lt;b&gt;…&lt;/b&gt;&lt;/p&gt;</code>.</p>`,
          exercises: [
            { type: 'choice', q: 'Как выглядит закрывающий тег абзаца?', options: ['<p>', '</p>', '<p/>', '<\\p>'], answer: 1, explain: 'Закрывающий тег — с прямым слешем перед именем.' },
            { type: 'choice', q: 'Где пишут содержимое, которое видно на странице?', options: ['В <body>', 'В <meta>', 'В <head>', 'В <title>'], answer: 0, explain: 'Всё видимое — в body. head — служебная информация.' },
            { type: 'choice', q: 'Что задаёт тег &lt;title&gt;?', options: ['Подпись к картинке', 'Цвет страницы', 'Самый большой заголовок на странице', 'Название во вкладке браузера'], answer: 3, explain: 'title виден во вкладке и в закладках, на самой странице его нет.' },
            { type: 'order', q: 'Расставь строки скелета страницы.', words: ['<!DOCTYPE html>', '<html>', '<head>', '<title>Моя страница</title>', '</head>', '<body>', '</body>', '</html>'], explain: 'Сначала тип документа, затем html; внутри — сначала head, потом body.' },
            { type: 'htmlcode', q: 'Добавь в body заголовок <code>&lt;h1&gt;</code> с текстом <b>Привет, мир!</b> и под ним абзац <code>&lt;p&gt;</code> с любым текстом о себе.', starter: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>Моя первая страница</title>
</head>
<body>

</body>
</html>`, solution: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>Моя первая страница</title>
</head>
<body>
  <h1>Привет, мир!</h1>
  <p>Меня зовут Аня, я учусь в 8 классе.</p>
</body>
</html>`, checks: [{ selector: 'h1', text: 'Привет, мир!', count: 1, hint: 'Нужен ровно один h1 с текстом «Привет, мир!»' }, { selector: 'p', hint: 'Добавь абзац <p>…</p>' }], explain: 'Заголовок и абзац — внутри body, каждый тег закрыт.' },
            { type: 'htmlcode', q: 'Сделай страницу «Мой город»: заголовок h1 с текстом <b>Бишкек</b> и <b>два</b> абзаца p о городе.', starter: `<h1></h1>
`, solution: `<h1>Бишкек</h1>
<p>Бишкек — столица Кыргызстана.</p>
<p>С улиц города видно горы Ала-Тоо.</p>`, checks: [{ selector: 'h1', text: 'Бишкек', hint: 'Впиши «Бишкек» внутрь h1' }, { selector: 'p', count: 2, hint: 'Нужно ровно два абзаца p' }], explain: 'Каждый абзац — отдельный элемент p.' },
            { type: 'choice', q: 'Где ошибка вложенности?', options: ['<h1>текст</h1>', '<p><b>текст</b></p>', '<p><b>текст</p></b>', '<b><i>текст</i></b>'], answer: 2, explain: 'Теги закрываются в обратном порядке: сначала внутренний b, потом внешний p.' }
          ]
        },
        {
          id: 'html-u1-l2', title: 'Заголовки и оформление текста', minutes: 14,
          theory: `<p>Заголовков шесть уровней: от <code>&lt;h1&gt;</code> (главный) до <code>&lt;h6&gt;</code> (самый мелкий). На странице обычно один h1, а разделы — h2, подразделы — h3. Как оглавление в книге.</p>
<p>Текст:</p>
<ul>
<li><code>&lt;p&gt;</code> — абзац;</li>
<li><code>&lt;strong&gt;</code> — важный текст (жирный);</li>
<li><code>&lt;em&gt;</code> — смысловое ударение (курсив);</li>
<li><code>&lt;br&gt;</code> — перенос строки (одиночный тег);</li>
<li><code>&lt;hr&gt;</code> — горизонтальная линия-разделитель;</li>
<li><code>&lt;!-- комментарий --&gt;</code> — заметка для себя, на странице не видна.</li>
</ul>
<p>Браузер склеивает несколько пробелов и переносов строк в один пробел. Чтобы начать новую строку, нужен <code>&lt;br&gt;</code> или новый абзац.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой заголовок самый мелкий?', options: ['<h3>', '<h6>', '<h10>', '<h1>'], answer: 1, explain: 'Уровни от h1 до h6, тега h10 нет.' },
            { type: 'choice', q: 'Какой тег выделяет ВАЖНЫЙ текст?', options: ['<strong>', '<em>', '<br>', '<hr>'], answer: 0, explain: 'strong — важность (обычно жирный), em — ударение (курсив).' },
            { type: 'choice', q: 'Если в HTML написать слова через 10 пробелов, что покажет браузер?', options: ['Ошибку', 'Слова в столбик', '10 пробелов', 'Один пробел'], answer: 3, explain: 'Лишние пробелы и переносы схлопываются в один пробел.' },
            { type: 'htmlcode', q: 'Сделай мини-статью: <code>h1</code> «Мой день», два раздела с заголовками <code>h2</code> («Утро» и «Вечер»), под каждым абзац. В одном абзаце выдели важное слово тегом <code>strong</code>.', starter: `<h1>Мой день</h1>
`, solution: `<h1>Мой день</h1>
<h2>Утро</h2>
<p>Встаю в 7 и <strong>обязательно</strong> завтракаю.</p>
<h2>Вечер</h2>
<p>Делаю уроки и читаю.</p>`, checks: [{ selector: 'h1', count: 1, hint: 'Один h1' }, { selector: 'h2', count: 2, hint: 'Нужно два заголовка h2' }, { selector: 'p', count: 2, hint: 'Под каждым h2 — абзац' }, { selector: 'p strong', hint: 'Внутри абзаца нужен strong' }], explain: 'Иерархия: один h1, разделы — h2. strong стоит внутри p.' },
            { type: 'htmlcode', q: 'Напиши четверостишие (можно своё) в одном абзаце <code>p</code>, разделяя строки тегом <code>&lt;br&gt;</code> (нужно 3 переноса). Под стихом поставь линию <code>&lt;hr&gt;</code>.', starter: `<p>

</p>`, solution: `<p>
Горы в снегу,<br>
речка бежит,<br>
солнце над городом<br>
ярко блестит.
</p>
<hr>`, checks: [{ selector: 'p br', count: 3, hint: 'Нужно ровно 3 тега br внутри p' }, { selector: 'hr', count: 1, hint: 'Добавь hr после абзаца' }], explain: 'br делает перенос внутри одного абзаца, hr — разделитель.' },
            { type: 'order', q: 'Расставь заголовки как в оглавлении: от главного к мелкому.', words: ['<h1>Кыргызстан</h1>', '<h2>Природа</h2>', '<h3>Озёра</h3>', '<h4>Иссык-Куль</h4>'], explain: 'Каждый следующий уровень — подраздел предыдущего.' },
            { type: 'choice', q: 'Что увидит посетитель на месте <code>&lt;!-- TODO: фото --&gt;</code>?', options: ['Текст TODO: фото', 'Пустую картинку', 'Ничего', 'Ошибку'], answer: 2, explain: 'Комментарии видны только в коде.' }
          ]
        },
        {
          id: 'html-u1-l3', title: 'Ссылки и картинки', minutes: 15,
          theory: `<p><b>Ссылка</b>:</p>
<pre><code>&lt;a href="https://kg.wikipedia.org"&gt;Википедия&lt;/a&gt;
&lt;a href="about.html"&gt;Обо мне&lt;/a&gt;          &lt;!-- файл рядом --&gt;
&lt;a href="#contacts"&gt;К контактам&lt;/a&gt;      &lt;!-- к элементу с id="contacts" --&gt;
&lt;a href="https://example.com" target="_blank"&gt;В новой вкладке&lt;/a&gt;</code></pre>
<p><code>href</code> — адрес. Полный адрес начинается с <code>https://</code>, относительный — просто имя файла.</p>
<p><b>Картинка</b> — одиночный тег:</p>
<pre><code>&lt;img src="cat.jpg" alt="Рыжий кот спит на диване" width="300"&gt;</code></pre>
<p><code>src</code> — путь к файлу, <code>alt</code> — описание картинки. alt нужен незрячим людям (экранный диктор читает его вслух) и появляется, если картинка не загрузилась. Пиши в alt, <b>что изображено</b>.</p>
<p>Картинку можно сделать ссылкой: положи <code>&lt;img&gt;</code> внутрь <code>&lt;a&gt;</code>.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой атрибут задаёт путь к файлу картинки?', options: ['alt', 'src', 'link', 'href'], answer: 1, explain: 'src = source, «источник».' },
            { type: 'choice', q: 'Зачем нужен атрибут alt?', options: ['Описание картинки для незрячих и на случай, если она не загрузилась', 'Для цвета рамки', 'Чтобы картинка была ссылкой', 'Чтобы картинка была больше'], answer: 0, explain: 'alt делает сайт доступным для всех.' },
            { type: 'choice', q: 'Что делает <code>target="_blank"</code>?', options: ['Делает ссылку пустой', 'Скрывает ссылку', 'Делает текст жирным', 'Открывает ссылку в новой вкладке'], answer: 3, explain: 'blank — «пустая», то есть новая вкладка.' },
            { type: 'htmlcode', q: 'Сделай меню из <b>трёх</b> ссылок внутри <code>&lt;nav&gt;</code>: «Главная» (index.html), «Обо мне» (about.html), «Контакты» (#contacts).', starter: `<nav>

</nav>`, solution: `<nav>
  <a href="index.html">Главная</a>
  <a href="about.html">Обо мне</a>
  <a href="#contacts">Контакты</a>
</nav>`, checks: [{ selector: 'nav a', count: 3, hint: 'Внутри nav должно быть 3 ссылки' }, { selector: 'nav a[href="about.html"]', text: 'Обо мне', hint: 'Ссылка «Обо мне» ведёт на about.html' }, { selector: 'a[href="#contacts"]', hint: 'Ссылка на #contacts' }], explain: 'Каждая ссылка — тег a с атрибутом href.' },
            { type: 'htmlcode', q: 'Вставь картинку <code>mountains.jpg</code> с осмысленным описанием в alt и сделай её ссылкой на <code>gallery.html</code>.', starter: ``, solution: `<a href="gallery.html">
  <img src="mountains.jpg" alt="Снежные горы Ала-Тоо на закате">
</a>`, checks: [{ selector: 'a[href="gallery.html"] img', count: 1, hint: 'img должен лежать внутри a с href="gallery.html"' }, { selector: 'img[src="mountains.jpg"]', hint: 'src="mountains.jpg"' }, { selector: 'img[alt]:not([alt=""])', hint: 'Заполни alt' }], explain: 'Картинка внутри ссылки — кликабельная картинка.' },
            { type: 'choice', q: 'Какой alt лучше для фото кота на подоконнике?', options: ['alt="img_0042"', 'alt="картинка"', 'alt="Серый кот сидит на подоконнике"', 'alt=""'], answer: 2, explain: 'Хороший alt описывает, что изображено.' },
            { type: 'input', q: 'Ссылка <code>&lt;a href="#top"&gt;</code> ведёт к элементу с каким id? (только значение)', answer: ['top'], explain: 'Решётка в href означает «элемент на этой же странице с таким id».' }
          ]
        },
        {
          id: 'html-u1-l4', title: 'Списки', minutes: 13,
          theory: `<p><b>Маркированный</b> список (с точками) — <code>&lt;ul&gt;</code>, <b>нумерованный</b> — <code>&lt;ol&gt;</code>. Пункты — <code>&lt;li&gt;</code>.</p>
<pre><code>&lt;ul&gt;
  &lt;li&gt;Яблоки&lt;/li&gt;
  &lt;li&gt;Хлеб&lt;/li&gt;
&lt;/ul&gt;

&lt;ol&gt;
  &lt;li&gt;Вскипятить воду&lt;/li&gt;
  &lt;li&gt;Заварить чай&lt;/li&gt;
&lt;/ol&gt;</code></pre>
<p>Порядок важен (рецепт, рейтинг) — ol. Порядок не важен (покупки) — ul.</p>
<p>Списки можно вкладывать: внутри <code>&lt;li&gt;</code> новый <code>&lt;ul&gt;</code>.</p>
<pre><code>&lt;ul&gt;
  &lt;li&gt;Фрукты
    &lt;ul&gt;&lt;li&gt;Груша&lt;/li&gt;&lt;/ul&gt;
  &lt;/li&gt;
&lt;/ul&gt;</code></pre>
<p>Меню сайтов тоже часто делают списком ссылок.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой тег для нумерованного списка?', options: ['<ul>', '<ol>', '<li>', '<nl>'], answer: 1, explain: 'ol = ordered list, упорядоченный.' },
            { type: 'choice', q: 'Что подходит для шагов рецепта?', options: ['<ol>', '<p> с запятыми', '<table>', '<ul>'], answer: 0, explain: 'В рецепте порядок важен — нумерованный список.' },
            { type: 'choice', q: 'Что может быть ПРЯМЫМ потомком ul?', options: ['<ol>', 'любой текст', '<p>', '<li>'], answer: 3, explain: 'Прямо внутри ul и ol — только li. Всё остальное кладут уже в li.' },
            { type: 'htmlcode', q: 'Сделай список покупок <code>ul</code> из 4 пунктов.', starter: `<h2>Купить</h2>
`, solution: `<h2>Купить</h2>
<ul>
  <li>Молоко</li>
  <li>Лепёшки</li>
  <li>Яблоки</li>
  <li>Сыр</li>
</ul>`, checks: [{ selector: 'ul > li', count: 4, hint: 'Нужно 4 пункта li прямо внутри ul' }], explain: 'ul и четыре li.' },
            { type: 'htmlcode', q: 'Сделай нумерованный список «Мой топ-3 фильмов» (<code>ol</code>, 3 пункта), а у второго пункта сделай вложенный <code>ul</code> с двумя героями фильма.', starter: `<h2>Мой топ-3 фильмов</h2>
`, solution: `<h2>Мой топ-3 фильмов</h2>
<ol>
  <li>Фильм один</li>
  <li>Фильм два
    <ul>
      <li>Герой А</li>
      <li>Герой Б</li>
    </ul>
  </li>
  <li>Фильм три</li>
</ol>`, checks: [{ selector: 'ol > li', count: 3, hint: 'В ol должно быть 3 пункта' }, { selector: 'ol > li:nth-child(2) > ul > li', count: 2, hint: 'Во втором пункте — ul с двумя li' }], explain: 'Вложенный список кладём внутрь li, до его закрывающего тега.' },
            { type: 'order', q: 'Собери нумерованный список из двух шагов.', words: ['<ol>', '<li>Открыть редактор</li>', '<li>Написать код</li>', '</ol>'], explain: 'Пункты li находятся между открывающим и закрывающим ol.' }
          ]
        },
        {
          id: 'html-u1-l5', title: 'Таблицы', minutes: 15,
          theory: `<p>Таблица нужна для <b>табличных данных</b>: расписание, оценки, цены.</p>
<pre><code>&lt;table&gt;
  &lt;caption&gt;Расписание на понедельник&lt;/caption&gt;
  &lt;tr&gt;
    &lt;th&gt;Урок&lt;/th&gt;&lt;th&gt;Время&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Алгебра&lt;/td&gt;&lt;td&gt;8:00&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
<ul>
<li><code>&lt;tr&gt;</code> — строка (table row);</li>
<li><code>&lt;th&gt;</code> — ячейка-заголовок (жирная);</li>
<li><code>&lt;td&gt;</code> — обычная ячейка (table data);</li>
<li><code>&lt;caption&gt;</code> — подпись таблицы.</li>
</ul>
<p>Можно делить на части: <code>&lt;thead&gt;</code> (шапка), <code>&lt;tbody&gt;</code> (тело). Объединение ячеек: <code>colspan="2"</code> — на два столбца, <code>rowspan="2"</code> — на две строки.</p>
<p>Таблицы не используют для раскладки страницы — для этого есть CSS (flexbox, grid).</p>`,
          exercises: [
            { type: 'choice', q: 'Какой тег создаёт строку таблицы?', options: ['<td>', '<th>', '<tr>', '<row>'], answer: 2, explain: 'tr = table row.' },
            { type: 'choice', q: 'Чем th отличается от td?', options: ['th — только для чисел', 'th — ячейка-заголовок, td — обычная ячейка', 'Ничем', 'th — строка, td — столбец'], answer: 1, explain: 'th помечает заголовки столбцов или строк.' },
            { type: 'input', q: 'В таблице 3 строки tr, в каждой по 4 ячейки td. Сколько всего ячеек?', answer: ['12'], explain: '3 · 4 = 12.' },
            { type: 'htmlcode', q: 'Сделай таблицу оценок: строка-шапка с <code>th</code> «Предмет» и «Оценка» и ещё 3 строки с предметами (td).', starter: `<table>

</table>`, solution: `<table>
  <tr><th>Предмет</th><th>Оценка</th></tr>
  <tr><td>Алгебра</td><td>5</td></tr>
  <tr><td>Физика</td><td>4</td></tr>
  <tr><td>История</td><td>5</td></tr>
</table>`, checks: [{ selector: 'tr', count: 4, hint: 'Нужно 4 строки tr: шапка + 3' }, { selector: 'th', count: 2, hint: 'В шапке 2 ячейки th' }, { selector: 'td', count: 6, hint: 'В 3 строках по 2 ячейки td' }], explain: 'Шапка из th, данные из td.' },
            { type: 'htmlcode', q: 'Сделай таблицу с подписью <code>caption</code> «Каникулы» и двумя строками. В первой строке одна ячейка <code>th</code> занимает два столбца (<code>colspan="2"</code>), во второй — две ячейки td.', starter: `<table>

</table>`, solution: `<table>
  <caption>Каникулы</caption>
  <tr><th colspan="2">Зима</th></tr>
  <tr><td>Начало</td><td>Конец</td></tr>
</table>`, checks: [{ selector: 'caption', text: 'Каникулы', hint: 'Подпись caption с текстом «Каникулы»' }, { selector: 'th[colspan="2"]', count: 1, hint: 'Одна th с colspan="2"' }, { selector: 'td', count: 2, hint: 'Во второй строке 2 td' }], explain: 'colspan растягивает ячейку на несколько столбцов.' },
            { type: 'choice', q: 'Для чего НЕ стоит использовать таблицу?', options: ['Раскладка всей страницы на колонки', 'Результаты соревнований', 'Расписание уроков', 'Цены в меню кафе'], answer: 0, explain: 'Раскладку делают на CSS, таблица — только для данных.' }
          ]
        }
      ]
    },
    {
      id: 'html-u2', level: 2, title: 'Формы, семантика и основы CSS',
      lessons: [
        {
          id: 'html-u2-l1', title: 'Формы', minutes: 17,
          theory: `<p>Форма собирает данные от пользователя: регистрация, поиск, опрос.</p>
<pre><code>&lt;form&gt;
  &lt;label for="name"&gt;Имя&lt;/label&gt;
  &lt;input type="text" id="name" name="name" placeholder="Айпери" required&gt;

  &lt;label for="mail"&gt;Почта&lt;/label&gt;
  &lt;input type="email" id="mail" name="mail"&gt;

  &lt;label&gt;&lt;input type="checkbox" name="news"&gt; Хочу новости&lt;/label&gt;

  &lt;select name="grade"&gt;
    &lt;option&gt;7 класс&lt;/option&gt;
    &lt;option&gt;8 класс&lt;/option&gt;
  &lt;/select&gt;

  &lt;textarea name="about"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Отправить&lt;/button&gt;
&lt;/form&gt;</code></pre>
<p>Типы input: <code>text</code>, <code>email</code>, <code>password</code>, <code>number</code>, <code>date</code>, <code>checkbox</code> (галочки, можно несколько), <code>radio</code> (выбор одного из группы с одинаковым name).</p>
<p><code>&lt;label for="id"&gt;</code> связывает подпись с полем: клик по подписи ставит курсор в поле. Это удобно и нужно для доступности.</p>
<p><code>required</code> — поле обязательно, <code>placeholder</code> — серая подсказка внутри поля.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой тип input позволяет выбрать ОДИН вариант из нескольких?', options: ['text', 'select-many', 'checkbox', 'radio'], answer: 3, explain: 'radio-кнопки с одинаковым name образуют группу, где выбран только один.' },
            { type: 'choice', q: 'Что делает атрибут <code>required</code>?', options: ['Скрывает поле', 'Очищает поле', 'Делает поле обязательным', 'Делает поле серым'], answer: 2, explain: 'Форма не отправится, пока поле пустое.' },
            { type: 'choice', q: 'Как связать label с полем <code>&lt;input id="age"&gt;</code>?', options: ['<label name="age">', '<label for="age">', '<label href="age">', '<label id="age">'], answer: 1, explain: 'Атрибут for у label равен id поля.' },
            { type: 'htmlcode', q: 'Сделай форму входа: поле <code>email</code>, поле <code>password</code> (у каждого свой label, связанный через for/id) и кнопку <code>button</code> «Войти».', starter: `<form>

</form>`, solution: `<form>
  <label for="email">Почта</label>
  <input type="email" id="email" name="email">
  <label for="pass">Пароль</label>
  <input type="password" id="pass" name="pass">
  <button type="submit">Войти</button>
</form>`, checks: [{ selector: 'form input[type="email"]', count: 1, hint: 'Поле type="email"' }, { selector: 'form input[type="password"]', count: 1, hint: 'Поле type="password"' }, { selector: 'label[for]', count: 2, hint: 'Два label с атрибутом for' }, { selector: 'form button', text: 'Войти', hint: 'Кнопка с текстом «Войти»' }], explain: 'Тип password прячет символы точками.' },
            { type: 'htmlcode', q: 'Сделай опрос «Любимое время года»: 4 радиокнопки <code>type="radio"</code> с одинаковым <code>name="season"</code>, каждая внутри своего label, и кнопку отправки.', starter: `<form>
  <p>Любимое время года:</p>

</form>`, solution: `<form>
  <p>Любимое время года:</p>
  <label><input type="radio" name="season" value="winter"> Зима</label>
  <label><input type="radio" name="season" value="spring"> Весна</label>
  <label><input type="radio" name="season" value="summer"> Лето</label>
  <label><input type="radio" name="season" value="autumn"> Осень</label>
  <button type="submit">Ответить</button>
</form>`, checks: [{ selector: 'input[type="radio"][name="season"]', count: 4, hint: '4 радиокнопки с name="season"' }, { selector: 'label input[type="radio"]', count: 4, hint: 'Каждая радиокнопка внутри label' }, { selector: 'form button', hint: 'Добавь кнопку' }], explain: 'Одинаковый name объединяет радиокнопки в группу.' },
            { type: 'htmlcode', q: 'Добавь выпадающий список <code>select</code> с выбором класса (3 варианта <code>option</code>) и многострочное поле <code>textarea</code> для отзыва.', starter: `<form>

</form>`, solution: `<form>
  <select name="grade">
    <option>7 класс</option>
    <option>8 класс</option>
    <option>9 класс</option>
  </select>
  <textarea name="review"></textarea>
</form>`, checks: [{ selector: 'select option', count: 3, hint: 'В select нужно 3 option' }, { selector: 'textarea', count: 1, hint: 'Добавь textarea' }], explain: 'select + option — выпадающий список; textarea — поле для длинного текста.' },
            { type: 'choice', q: 'Какой тип поля лучше для даты рождения?', options: ['date', 'checkbox', 'text', 'number'], answer: 0, explain: 'type="date" показывает удобный календарь.' }
          ]
        },
        {
          id: 'html-u2-l2', title: 'Семантика', minutes: 15,
          theory: `<p><b>Семантические</b> теги говорят не как выглядит часть страницы, а <b>что это такое</b>:</p>
<ul>
<li><code>&lt;header&gt;</code> — шапка (логотип, название);</li>
<li><code>&lt;nav&gt;</code> — навигация, меню;</li>
<li><code>&lt;main&gt;</code> — главное содержимое (один на странице);</li>
<li><code>&lt;article&gt;</code> — самостоятельная запись: пост, новость, карточка товара;</li>
<li><code>&lt;section&gt;</code> — раздел с заголовком;</li>
<li><code>&lt;aside&gt;</code> — боковая колонка, дополнительное;</li>
<li><code>&lt;footer&gt;</code> — подвал (контакты, копирайт).</li>
</ul>
<p><code>&lt;div&gt;</code> и <code>&lt;span&gt;</code> — «пустые» контейнеры без смысла (div — блок, span — кусочек внутри строки). Их используют, когда подходящего семантического тега нет.</p>
<p>Зачем семантика: поисковики лучше понимают сайт, экранные дикторы позволяют незрячим прыгать между разделами, а код легче читать.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой тег для меню сайта?', options: ['<header>', '<div class="nav">', '<menu-bar>', '<nav>'], answer: 3, explain: 'nav — специальный тег для навигации. div тоже сработает, но без смысла.' },
            { type: 'choice', q: 'Сколько тегов &lt;main&gt; должно быть на странице?', options: ['Сколько угодно', 'Ни одного', 'Один', 'Два'], answer: 2, explain: 'main — главное содержимое, оно одно.' },
            { type: 'choice', q: 'Какой тег подходит для отдельного поста в блоге?', options: ['<span>', '<article>', '<aside>', '<footer>'], answer: 1, explain: 'article — самостоятельная запись, которую можно показать отдельно.' },
            { type: 'htmlcode', q: 'Собери каркас страницы из семантических тегов: <code>header</code> (с h1), <code>nav</code> (3 ссылки), <code>main</code>, <code>footer</code>.', starter: ``, solution: `<header>
  <h1>Мой блог</h1>
</header>
<nav>
  <a href="#">Главная</a>
  <a href="#">Статьи</a>
  <a href="#">Обо мне</a>
</nav>
<main>
  <p>Здесь будут статьи.</p>
</main>
<footer>© 2026</footer>`, checks: [{ selector: 'header h1', count: 1, hint: 'h1 внутри header' }, { selector: 'nav a', count: 3, hint: '3 ссылки в nav' }, { selector: 'main', count: 1, hint: 'Один main' }, { selector: 'footer', count: 1, hint: 'Добавь footer' }], explain: 'Шапка → меню → главное → подвал.' },
            { type: 'htmlcode', q: 'Внутри <code>main</code> сделай две статьи <code>article</code>, у каждой заголовок <code>h2</code> и абзац. Рядом с main добавь <code>aside</code> с подсказкой дня.', starter: `<main>

</main>`, solution: `<main>
  <article>
    <h2>Как я учу JS</h2>
    <p>Каждый день по 20 минут.</p>
  </article>
  <article>
    <h2>Поход в горы</h2>
    <p>Ала-Арча летом прекрасна.</p>
  </article>
</main>
<aside>Подсказка дня: делай перерывы.</aside>`, checks: [{ selector: 'main > article', count: 2, hint: 'Две article прямо внутри main' }, { selector: 'article h2', count: 2, hint: 'В каждой article свой h2' }, { selector: 'article p', count: 2, hint: 'В каждой article абзац' }, { selector: 'aside', count: 1, hint: 'Добавь aside' }], explain: 'Каждая статья — отдельный article.' },
            { type: 'choice', q: 'Чем отличается span от div?', options: ['span — кусочек внутри строки, div — блок на всю ширину', 'Ничем', 'span только для картинок', 'div нельзя стилизовать'], answer: 0, explain: 'span строчный, div блочный; оба без смысла.' },
            { type: 'order', q: 'Расставь части страницы сверху вниз.', words: ['<header>', '<nav>', '<main>', '<footer>'], explain: 'Типичная структура сайта.' }
          ]
        },
        {
          id: 'html-u2-l3', title: 'CSS: подключение и селекторы', minutes: 17,
          theory: `<p><b>CSS</b> отвечает за внешний вид: цвета, шрифты, отступы, расположение. Стили можно писать в теге <code>&lt;style&gt;</code>:</p>
<pre><code>&lt;style&gt;
  h1 { color: teal; }              /* все h1 */
  .note { background: lightyellow; }  /* все с class="note" */
  #logo { font-size: 32px; }       /* элемент с id="logo" */
  nav a { color: white; }          /* ссылки ВНУТРИ nav */
  ul &gt; li { margin: 4px; }         /* li — прямые дети ul */
  h1, h2 { font-family: sans-serif; } /* и h1, и h2 */
  a:hover { text-decoration: underline; } /* при наведении */
&lt;/style&gt;
&lt;h1 id="logo"&gt;Сайт&lt;/h1&gt;
&lt;p class="note"&gt;Заметка&lt;/p&gt;</code></pre>
<p>Правило: <b>селектор { свойство: значение; }</b>.</p>
<p>Класс можно дать многим элементам, у одного элемента может быть несколько классов: <code>class="card big"</code>. id — уникален на странице.</p>
<p>Если правила спорят, побеждает более <b>конкретное</b> (id сильнее класса, класс сильнее тега), а при равенстве — то, что написано ниже.</p>`,
          exercises: [
            { type: 'choice', q: 'Что выберет селектор <code>nav a</code>?', options: ['Элемент с классом nav', 'Только первую ссылку', 'Все nav и все a', 'Ссылки a, которые находятся внутри nav'], answer: 3, explain: 'Пробел между селекторами — «внутри».' },
            { type: 'choice', q: 'Какой селектор выбирает элемент с id="menu"?', options: ['.menu', 'menu', '#menu', '@menu'], answer: 2, explain: '# — id, точка — класс.' },
            { type: 'choice', q: 'Для &lt;p class="note" id="x"&gt; заданы <code>p {color: red}</code>, <code>.note {color: green}</code>, <code>#x {color: blue}</code>. Какой цвет?', options: ['green', 'blue', 'чёрный', 'red'], answer: 1, explain: 'id — самый конкретный селектор из трёх.' },
            { type: 'htmlcode', q: 'Дай двум абзацам класс <code>note</code> (третьему — нет) и в <code>&lt;style&gt;</code> задай для <code>.note</code> жёлтый фон.', starter: `<style>

</style>
<p>Первый</p>
<p>Второй</p>
<p>Третий</p>`, solution: `<style>
  .note { background: lightyellow; }
</style>
<p class="note">Первый</p>
<p class="note">Второй</p>
<p>Третий</p>`, checks: [{ selector: 'style', count: 1, hint: 'Нужен один тег style' }, { selector: 'p.note', count: 2, hint: 'Ровно два абзаца с классом note' }, { selector: 'p:not(.note)', count: 1, hint: 'Один абзац без класса' }], explain: 'class="note" в HTML и .note в CSS.' },
            { type: 'htmlcode', q: 'Сделай меню <code>nav</code> из 3 ссылок и в style сделай ссылки внутри nav белыми на тёмном фоне nav. Последней ссылке дай класс <code>active</code>.', starter: `<style>

</style>
<nav>

</nav>`, solution: `<style>
  nav { background: #222; padding: 8px; }
  nav a { color: white; }
  nav a.active { font-weight: bold; }
</style>
<nav>
  <a href="#">Главная</a>
  <a href="#">Блог</a>
  <a href="#" class="active">Контакты</a>
</nav>`, checks: [{ selector: 'nav a', count: 3, hint: '3 ссылки в nav' }, { selector: 'nav a.active', count: 1, hint: 'Одна ссылка с классом active' }, { selector: 'nav a:last-child.active', hint: 'Класс active — у последней ссылки' }, { selector: 'style', hint: 'Добавь стили в style' }], explain: 'Селектор nav a задаёт стиль всем ссылкам меню.' },
            { type: 'choice', q: 'Что выберет <code>ul &gt; li</code>?', options: ['Только li, которые прямые дети ul', 'ul после li', 'Первый li', 'Все li на странице'], answer: 0, explain: 'Знак > — «прямой ребёнок», без промежуточных уровней.' },
            { type: 'order', q: 'Собери CSS-правило: заголовки h2 синего цвета.', words: ['h2', '{', 'color:', 'blue;', '}'], explain: 'селектор { свойство: значение; }' }
          ]
        },
        {
          id: 'html-u2-l4', title: 'Цвета, шрифты и единицы', minutes: 15,
          theory: `<p><b>Цвета</b> записывают по-разному:</p>
<ul>
<li>названием: <code>red</code>, <code>teal</code>, <code>tomato</code>;</li>
<li>HEX: <code>#ff0000</code> — красный (пары цифр: красный, зелёный, синий от 00 до ff); <code>#fff</code> — белый, <code>#000</code> — чёрный;</li>
<li>rgb: <code>rgb(255, 0, 0)</code>; с прозрачностью <code>rgba(0, 0, 0, 0.5)</code>.</li>
</ul>
<p><code>color</code> — цвет текста, <code>background</code> (или <code>background-color</code>) — фон.</p>
<p><b>Шрифты</b>: <code>font-family: Arial, sans-serif;</code> (запасной шрифт после запятой), <code>font-size: 18px;</code>, <code>font-weight: bold;</code>, <code>text-align: center;</code>, <code>line-height: 1.5;</code>.</p>
<p><b>Единицы</b>: <code>px</code> — пиксели; <code>%</code> — от родителя; <code>em</code>/<code>rem</code> — от размера шрифта (1rem — размер шрифта страницы, обычно 16px); <code>vw</code>/<code>vh</code> — проценты от ширины/высоты окна.</p>
<p>Текст должен хорошо читаться: тёмный на светлом или светлый на тёмном, достаточный контраст.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой цвет записан как <code>#000000</code>?', options: ['Красный', 'Прозрачный', 'Белый', 'Чёрный'], answer: 3, explain: 'Все каналы на нуле — нет света, чёрный.' },
            { type: 'choice', q: 'Какое свойство меняет цвет ТЕКСТА?', options: ['background', 'font-color', 'color', 'text-color'], answer: 2, explain: 'Цвет текста — color. Свойств font-color и text-color в CSS нет.' },
            { type: 'input', q: 'Если размер шрифта страницы 16px, сколько пикселей будет 2rem?', answer: ['32', '32px'], explain: '2 · 16 = 32.' },
            { type: 'choice', q: 'Что значит <code>rgba(0, 0, 0, 0.5)</code>?', options: ['Белый', 'Полупрозрачный чёрный', 'Серый без прозрачности', 'Ошибка'], answer: 1, explain: 'Четвёртое число — прозрачность от 0 до 1.' },
            { type: 'htmlcode', q: 'Сделай карточку <code>div.card</code> с заголовком <code>h2</code> и абзацем. В style задай карточке фон, цвет текста и шрифт, а заголовок выровняй по центру.', starter: `<style>

</style>
`, solution: `<style>
  .card { background: #1e293b; color: #f8fafc; font-family: Arial, sans-serif; padding: 16px; }
  .card h2 { text-align: center; }
</style>
<div class="card">
  <h2>Чай с мятой</h2>
  <p>Лучший напиток после прогулки.</p>
</div>`, checks: [{ selector: 'style', hint: 'Стили — в теге style' }, { selector: 'div.card', count: 1, hint: 'Один div с классом card' }, { selector: '.card h2', count: 1, hint: 'h2 внутри карточки' }, { selector: '.card p', hint: 'Абзац внутри карточки' }], explain: 'Стили карточки задаём через .card, заголовка — через .card h2.' },
            { type: 'htmlcode', q: 'Сделай три кнопки <code>button</code> с классами <code>ok</code>, <code>warn</code>, <code>danger</code> и в style задай им фон: зелёный, жёлтый (HEX), красный (rgb).', starter: `<style>

</style>
`, solution: `<style>
  .ok { background: green; color: white; }
  .warn { background: #facc15; }
  .danger { background: rgb(220, 38, 38); color: white; }
</style>
<button class="ok">Готово</button>
<button class="warn">Внимание</button>
<button class="danger">Удалить</button>`, checks: [{ selector: 'button', count: 3, hint: 'Три кнопки' }, { selector: 'button.ok', count: 1, hint: 'Кнопка с классом ok' }, { selector: 'button.warn', count: 1, hint: 'Кнопка с классом warn' }, { selector: 'button.danger', count: 1, hint: 'Кнопка с классом danger' }], explain: 'Три способа записи цвета дают одинаковый результат — выбирай удобный.' },
            { type: 'choice', q: 'Зачем в <code>font-family: "Roboto", sans-serif</code> второй шрифт?', options: ['Он запасной, если первого нет', 'Для жирного текста', 'Для заголовков', 'Он ничего не делает'], answer: 0, explain: 'Если Roboto не загрузится, браузер возьмёт любой шрифт без засечек.' }
          ]
        },
        {
          id: 'html-u2-l5', title: 'Блочная модель (box model)', minutes: 17,
          theory: `<p>Каждый элемент в CSS — прямоугольная <b>коробка</b> из слоёв (от центра наружу):</p>
<ol>
<li><b>content</b> — содержимое (width, height);</li>
<li><b>padding</b> — внутренний отступ (между содержимым и рамкой, фон его закрашивает);</li>
<li><b>border</b> — рамка;</li>
<li><b>margin</b> — внешний отступ (расстояние до соседей, всегда прозрачный).</li>
</ol>
<pre><code>.box {
  width: 200px;
  padding: 20px;
  border: 2px solid black;
  margin: 10px;
}</code></pre>
<p>По умолчанию ширина на экране = width + padding слева и справа + border слева и справа: 200 + 40 + 4 = <b>244px</b>. Чтобы width включал padding и border, пишут <code>box-sizing: border-box;</code> — тогда коробка будет ровно 200px.</p>
<p>Запись отступов: <code>margin: 10px</code> — со всех сторон; <code>margin: 10px 20px</code> — сверху/снизу 10, слева/справа 20; <code>margin: 1px 2px 3px 4px</code> — по часовой стрелке от верха. <code>margin: 0 auto</code> центрирует блок с заданной шириной.</p>
<p><code>border-radius</code> скругляет углы: <code>50%</code> у квадрата делает круг.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой слой находится между содержимым и рамкой?', options: ['outline', 'content', 'margin', 'padding'], answer: 3, explain: 'padding — внутренний отступ.' },
            { type: 'input', q: 'width: 100px; padding: 10px; border: 5px. box-sizing обычный (content-box). Какая полная ширина коробки в px (без margin)?', answer: ['130', '130px'], explain: '100 + 10·2 + 5·2 = 130.' },
            { type: 'input', q: 'Та же коробка, но с <code>box-sizing: border-box</code>. Какая полная ширина (без margin)?', answer: ['100', '100px'], explain: 'При border-box width уже включает padding и border.' },
            { type: 'choice', q: 'Что значит <code>margin: 10px 20px</code>?', options: ['Везде 30', 'Сверху 10, снизу 20', 'Сверху и снизу 10, слева и справа 20', 'Слева 10, справа 20'], answer: 2, explain: 'Два значения: первое — по вертикали, второе — по горизонтали.' },
            { type: 'htmlcode', q: 'Сделай два блока <code>div.box</code>. В style задай им width, padding, border и margin, чтобы они не слипались.', starter: `<style>

</style>
`, solution: `<style>
  .box { width: 200px; padding: 16px; border: 2px solid #333; margin: 12px; }
</style>
<div class="box">Первый</div>
<div class="box">Второй</div>`, checks: [{ selector: 'div.box', count: 2, hint: 'Два div с классом box' }, { selector: 'style', count: 1, hint: 'Стили в style' }], explain: 'margin отодвигает блоки друг от друга, padding — текст от рамки.' },
            { type: 'htmlcode', q: 'Сделай круглую аватарку: <code>div.avatar</code> внутри <code>div.profile</code>, рядом <code>p.name</code> с именем. В style задай .avatar одинаковые width и height и <code>border-radius: 50%</code>.', starter: `<style>

</style>
<div class="profile">

</div>`, solution: `<style>
  .avatar { width: 80px; height: 80px; border-radius: 50%; background: #f59e0b; }
  .profile { padding: 12px; border: 1px solid #ccc; }
</style>
<div class="profile">
  <div class="avatar"></div>
  <p class="name">Айсулуу</p>
</div>`, checks: [{ selector: '.profile .avatar', count: 1, hint: 'div.avatar внутри .profile' }, { selector: '.profile p.name', count: 1, hint: 'p.name внутри .profile' }, { selector: 'style', hint: 'Стили в style' }], explain: 'Квадрат со скруглением 50% превращается в круг.' },
            { type: 'order', q: 'Расставь слои коробки от центра наружу.', words: ['content', 'padding', 'border', 'margin'], explain: 'Содержимое → внутренний отступ → рамка → внешний отступ.' }
          ]
        }
      ]
    },
    {
      id: 'html-u3', level: 3, title: 'Раскладка и адаптивность',
      lessons: [
        {
          id: 'html-u3-l1', title: 'Flexbox: основы', minutes: 18,
          theory: `<p><b>Flexbox</b> — способ выстроить элементы в ряд или колонку. Свойство ставим <b>родителю</b>:</p>
<pre><code>.row {
  display: flex;
  flex-direction: row;          /* row — в строку (по умолчанию), column — в столбик */
  justify-content: space-between; /* выравнивание по главной оси */
  align-items: center;          /* по поперечной оси */
  gap: 12px;                    /* расстояние между детьми */
}</code></pre>
<p><b>justify-content</b>: <code>flex-start</code> (в начало), <code>center</code>, <code>flex-end</code>, <code>space-between</code> (крайние к краям, промежутки равные), <code>space-around</code>, <code>space-evenly</code>.</p>
<p><b>align-items</b>: <code>stretch</code> (растянуть, по умолчанию), <code>flex-start</code>, <code>center</code>, <code>flex-end</code>.</p>
<p>Главная ось при <code>row</code> — горизонталь, при <code>column</code> — вертикаль. Поэтому в колонке justify-content выравнивает по вертикали.</p>
<p>Центрировать что угодно: <code>display: flex; justify-content: center; align-items: center;</code></p>`,
          exercises: [
            { type: 'choice', q: 'Кому пишут <code>display: flex</code>?', options: ['Каждому ребёнку', 'Родителю-контейнеру', 'Только body', 'Только картинкам'], answer: 1, explain: 'flex-контейнер раскладывает своих прямых детей.' },
            { type: 'choice', q: 'Что сделает <code>justify-content: space-between</code> с тремя кнопками в строке?', options: ['Прижмёт крайние к краям, а среднюю поставит посередине с равными промежутками', 'Поставит в столбик', 'Растянет по высоте', 'Соберёт их по центру'], answer: 0, explain: 'Всё свободное место делится между элементами поровну.' },
            { type: 'choice', q: 'При <code>flex-direction: column</code> какое свойство выравнивает по вертикали?', options: ['vertical-align', 'text-align', 'align-items', 'justify-content'], answer: 3, explain: 'В колонке главная ось вертикальная, а по главной оси работает justify-content.' },
            { type: 'htmlcode', q: 'Сделай шапку <code>header</code> с логотипом <code>div.logo</code> и <code>nav</code> из 3 ссылок. В style: header — flex, логотип слева, меню справа (space-between), всё по центру по вертикали.', starter: `<style>

</style>
<header>

</header>`, solution: `<style>
  header { display: flex; justify-content: space-between; align-items: center; padding: 10px; }
  nav { display: flex; gap: 12px; }
</style>
<header>
  <div class="logo">Прокачка</div>
  <nav>
    <a href="#">Курсы</a>
    <a href="#">Профиль</a>
    <a href="#">Помощь</a>
  </nav>
</header>`, checks: [{ selector: 'header > .logo', count: 1, hint: 'div.logo — прямо внутри header' }, { selector: 'header > nav', count: 1, hint: 'nav — прямо внутри header' }, { selector: 'nav a', count: 3, hint: '3 ссылки в nav' }, { selector: 'style', hint: 'Стили в style' }], explain: 'Два ребёнка + space-between = один слева, другой справа.' },
            { type: 'htmlcode', q: 'Сделай ряд из 3 карточек: <code>div.cards</code> (flex, gap) и внутри три <code>div.card</code> с заголовком h3.', starter: `<style>

</style>
`, solution: `<style>
  .cards { display: flex; gap: 16px; }
  .card { border: 1px solid #ccc; padding: 12px; flex: 1; }
</style>
<div class="cards">
  <div class="card"><h3>HTML</h3></div>
  <div class="card"><h3>CSS</h3></div>
  <div class="card"><h3>JS</h3></div>
</div>`, checks: [{ selector: '.cards > .card', count: 3, hint: 'Три .card прямо внутри .cards' }, { selector: '.card h3', count: 3, hint: 'У каждой карточки h3' }], explain: '<code>flex: 1</code> у карточек делит ширину поровну.' },
            { type: 'order', q: 'Собери CSS, который ставит содержимое .box ровно по центру.', words: ['.box {', 'display: flex;', 'justify-content: center;', 'align-items: center;', '}'], explain: 'Центр по главной и по поперечной оси.' },
            { type: 'choice', q: 'Что делает <code>gap: 20px</code> во flex-контейнере?', options: ['Рамку 20px', 'Отступ снаружи контейнера', 'Расстояние 20px между детьми', 'Ширину детей 20px'], answer: 2, explain: 'gap — промежуток между элементами, без отступов по краям.' }
          ]
        },
        {
          id: 'html-u3-l2', title: 'Flexbox: перенос и размеры', minutes: 17,
          theory: `<p>Если детей много, они по умолчанию сжимаются в одну строку. <code>flex-wrap: wrap</code> разрешает перенос на новую строку — так делают галереи и сетки карточек.</p>
<p>Свойства для <b>детей</b>:</p>
<ul>
<li><code>flex-grow: 1</code> — забирать свободное место (1 — доля);</li>
<li><code>flex-shrink: 0</code> — не сжиматься;</li>
<li><code>flex-basis: 200px</code> — начальный размер;</li>
<li>коротко: <code>flex: 1 1 200px</code> (grow, shrink, basis);</li>
<li><code>order: -1</code> — поменять порядок показа (не меняя HTML);</li>
<li><code>align-self</code> — своё выравнивание для одного ребёнка.</li>
</ul>
<pre><code>.gallery { display: flex; flex-wrap: wrap; gap: 10px; }
.gallery img { flex: 1 1 150px; } /* минимум ~150px, остальное поровну */</code></pre>
<p>Если у одного ребёнка <code>flex-grow: 2</code>, а у другого <code>1</code>, первый получит вдвое больше <b>свободного</b> места.</p>
<p>Приём «прижать к низу»: колонка <code>flex-direction: column</code> + у основной части <code>flex-grow: 1</code> — подвал окажется внизу.</p>`,
          exercises: [
            { type: 'choice', q: 'Что делает <code>flex-wrap: wrap</code>?', options: ['Обёртывает элементы рамкой', 'Разрешает перенос элементов на новую строку', 'Прячет лишние элементы', 'Меняет порядок'], answer: 1, explain: 'Без wrap все элементы втиснутся в одну строку.' },
            { type: 'choice', q: 'У двух детей <code>flex-grow</code> 1 и 3. Свободно 400px. Сколько получит второй?', options: ['100px', '200px', '300px', '400px'], answer: 2, explain: 'Всего долей 4, одна доля = 100px, второй получает 3 доли = 300px.' },
            { type: 'choice', q: 'Как показать элемент первым, не меняя HTML?', options: ['order: -1', 'position: first', 'flex-first: true', 'z-index: 1'], answer: 0, explain: 'По умолчанию order = 0; меньшее значение идёт раньше.' },
            { type: 'htmlcode', q: 'Сделай галерею: <code>div.gallery</code> с переносом строк (flex-wrap) и 6 элементов <code>div.photo</code>.', starter: `<style>

</style>
<div class="gallery">

</div>`, solution: `<style>
  .gallery { display: flex; flex-wrap: wrap; gap: 8px; }
  .photo { flex: 1 1 120px; height: 90px; background: #94a3b8; }
</style>
<div class="gallery">
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
  <div class="photo"></div><div class="photo"></div><div class="photo"></div>
</div>`, checks: [{ selector: '.gallery > .photo', count: 6, hint: 'Шесть .photo внутри .gallery' }, { selector: 'style', hint: 'Стили в style' }], explain: 'flex-wrap + flex-basis дают сетку, которая сама перестраивается.' },
            { type: 'htmlcode', q: 'Сделай раскладку «боковое меню + контент»: <code>div.layout</code> (flex), внутри <code>aside</code> фиксированной ширины и <code>main</code> с <code>flex-grow: 1</code>. В aside — <code>ul</code> из 3 пунктов.', starter: `<style>

</style>
<div class="layout">

</div>`, solution: `<style>
  .layout { display: flex; gap: 16px; }
  aside { flex: 0 0 180px; }
  main { flex-grow: 1; }
</style>
<div class="layout">
  <aside>
    <ul><li>Уроки</li><li>Задачи</li><li>Профиль</li></ul>
  </aside>
  <main><p>Контент</p></main>
</div>`, checks: [{ selector: '.layout > aside', count: 1, hint: 'aside внутри .layout' }, { selector: '.layout > main', count: 1, hint: 'main внутри .layout' }, { selector: 'aside ul li', count: 3, hint: 'В aside — список из 3 пунктов' }], explain: 'aside не растёт и не сжимается, main забирает всё остальное.' },
            { type: 'order', q: 'Расшифруй <code>flex: 1 0 200px</code> по порядку.', words: ['flex-grow: 1', 'flex-shrink: 0', 'flex-basis: 200px'], explain: 'Сокращение flex: рост, сжатие, базовый размер.' }
          ]
        },
        {
          id: 'html-u3-l3', title: 'Адаптивность', minutes: 18,
          theory: `<p><b>Адаптивный</b> сайт удобен и на телефоне, и на компьютере. Три кита:</p>
<p><b>1. Метатег viewport</b> в head — без него телефон покажет страницу уменьшенной:</p>
<pre><code>&lt;meta name="viewport" content="width=device-width, initial-scale=1"&gt;</code></pre>
<p><b>2. Гибкие размеры</b>: <code>%</code>, <code>max-width</code>, flexbox вместо жёстких пикселей. Картинки: <code>img { max-width: 100%; height: auto; }</code>.</p>
<p><b>3. Медиазапросы</b> — стили по условию:</p>
<pre><code>.cards { display: flex; }
@media (max-width: 600px) {
  .cards { flex-direction: column; }  /* на узких экранах — столбиком */
}</code></pre>
<p>Подход <b>mobile first</b>: сначала пишем стили для телефона, потом через <code>@media (min-width: 768px)</code> добавляем для больших экранов.</p>
<p>Кнопки на телефоне делают крупными (не меньше ~44px), чтобы попадать пальцем.</p>`,
          exercises: [
            { type: 'choice', q: 'Зачем метатег viewport?', options: ['Чтобы появилась прокрутка', 'Для поисковиков', 'Чтобы сайт загружался быстрее', 'Чтобы телефон показывал страницу в реальную ширину экрана, а не уменьшенной'], answer: 3, explain: 'Без него мобильный браузер «притворяется» широким экраном и всё мельчит.' },
            { type: 'choice', q: 'Когда сработают стили внутри <code>@media (min-width: 768px)</code>?', options: ['Всегда', 'На экранах уже 768px', 'На экранах шириной от 768px', 'Только на телефонах'], answer: 2, explain: 'min-width — «минимум 768», то есть 768 и шире.' },
            { type: 'choice', q: 'Какое правило не даст картинке вылезти за экран?', options: ['img { width: 2000px; }', 'img { max-width: 100%; height: auto; }', 'img { display: none; }', 'img { overflow: scroll; }'], answer: 1, explain: 'Картинка не шире родителя, пропорции сохраняются.' },
            { type: 'htmlcode', q: 'Сделай адаптивный блок: <code>div.cards</code> с тремя <code>div.card</code>. В style: на широких экранах карточки в ряд (flex), а в <code>@media (max-width: 600px)</code> — столбиком.', starter: `<style>

</style>
`, solution: `<style>
  .cards { display: flex; gap: 12px; }
  .card { flex: 1; padding: 12px; border: 1px solid #ddd; }
  @media (max-width: 600px) {
    .cards { flex-direction: column; }
  }
</style>
<div class="cards">
  <div class="card">Один</div>
  <div class="card">Два</div>
  <div class="card">Три</div>
</div>`, checks: [{ selector: '.cards > .card', count: 3, hint: 'Три .card в .cards' }, { selector: 'style', count: 1, hint: 'Стили с медиазапросом в style' }], explain: 'Медиазапрос переключает направление на узких экранах.' },
            { type: 'htmlcode', q: 'Сделай заготовку адаптивной страницы: в <code>head</code> метатег viewport, в body картинка <code>img</code> с alt и класс <code>responsive</code>, а в style для <code>.responsive</code> — <code>max-width: 100%</code>.', starter: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <title>Адаптив</title>
</head>
<body>

</body>
</html>`, solution: `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Адаптив</title>
  <style>
    .responsive { max-width: 100%; height: auto; }
  </style>
</head>
<body>
  <img class="responsive" src="lake.jpg" alt="Озеро Сон-Куль летом">
</body>
</html>`, checks: [{ selector: 'meta[name="viewport"]', count: 1, hint: 'Добавь meta name="viewport"' }, { selector: 'img.responsive[alt]', count: 1, hint: 'img с классом responsive и alt' }, { selector: 'style', hint: 'Добавь style' }], explain: 'viewport + гибкая картинка — минимум адаптивности.' },
            { type: 'order', q: 'Собери медиазапрос: на экранах до 500px скрыть боковую колонку aside.', words: ['@media (max-width: 500px) {', 'aside {', 'display: none;', '}', '}'], explain: 'Внутри медиазапроса — обычные CSS-правила.' },
            { type: 'choice', q: 'Что значит подход mobile first?', options: ['Сначала стили для телефона, потом расширять для больших экранов через min-width', 'Сначала покупать телефон', 'Запретить компьютеры', 'Делать только мобильную версию'], answer: 0, explain: 'Базовые стили — для маленького экрана, дополнения — для больших.' }
          ]
        },
        {
          id: 'html-u3-l4', title: 'Псевдоклассы, позиционирование и переходы', minutes: 18,
          theory: `<p><b>Псевдоклассы</b> — состояния элементов:</p>
<pre><code>a:hover { color: tomato; }            /* мышь наведена */
input:focus { outline: 2px solid teal; } /* поле в фокусе */
li:first-child { font-weight: bold; } /* первый ребёнок */
li:nth-child(2n) { background: #eee; } /* чётные — «зебра» */
button:disabled { opacity: 0.5; }</code></pre>
<p><b>Позиционирование</b> (<code>position</code>):</p>
<ul>
<li><code>relative</code> — сдвиг от обычного места; ещё служит «опорой» для absolute-детей;</li>
<li><code>absolute</code> — от ближайшего предка с position (например, значок в углу карточки);</li>
<li><code>fixed</code> — прилипает к окну (кнопка «наверх»);</li>
<li><code>sticky</code> — едет вместе с прокруткой, пока не упрётся (липкая шапка).</li>
</ul>
<p>Координаты: <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code>. Кто выше по слоям — <code>z-index</code>.</p>
<p><b>Плавность</b>: <code>transition: background 0.3s;</code> — изменение будет плавным. <code>transform: scale(1.1)</code> — увеличить, <code>rotate(10deg)</code> — повернуть.</p>`,
          exercises: [
            { type: 'choice', q: 'Какой псевдокласс срабатывает при наведении мыши?', options: [':active', ':checked', ':focus', ':hover'], answer: 3, explain: 'hover — «зависнуть над».' },
            { type: 'choice', q: 'Как сделать значок «NEW» в правом верхнем углу карточки?', options: ['Карточке display: flex', 'Значку margin: auto', 'Карточке position: relative, значку position: absolute; top: 0; right: 0', 'Значку float: top'], answer: 2, explain: 'absolute отсчитывается от ближайшего предка с position: relative.' },
            { type: 'choice', q: 'Что выберет <code>li:nth-child(2n)</code>?', options: ['Второй li', 'Каждый чётный li (2, 4, 6…)', 'Каждый нечётный li', 'Первые два'], answer: 1, explain: '2n = 2, 4, 6…' },
            { type: 'htmlcode', q: 'Сделай карточку товара <code>div.product</code> (position: relative) со значком <code>span.badge</code> «NEW» в углу (position: absolute), заголовком h3 и кнопкой <code>button</code>, которая меняет цвет при <code>:hover</code>.', starter: `<style>

</style>
<div class="product">

</div>`, solution: `<style>
  .product { position: relative; width: 220px; padding: 16px; border: 1px solid #ddd; }
  .badge { position: absolute; top: 8px; right: 8px; background: crimson; color: white; }
  button { transition: background 0.3s; }
  button:hover { background: gold; }
</style>
<div class="product">
  <span class="badge">NEW</span>
  <h3>Рюкзак</h3>
  <button>В корзину</button>
</div>`, checks: [{ selector: '.product .badge', text: 'NEW', count: 1, hint: 'span.badge с текстом NEW внутри .product' }, { selector: '.product h3', hint: 'Заголовок h3' }, { selector: '.product button', count: 1, hint: 'Кнопка внутри карточки' }], explain: 'relative у родителя + absolute у значка.' },
            { type: 'htmlcode', q: 'Сделай «зебру»: таблицу или список <code>ul.zebra</code> из 6 пунктов, где в style чётные пункты <code>li:nth-child(even)</code> имеют серый фон, а первый пункт жирный.', starter: `<style>

</style>
`, solution: `<style>
  .zebra li:nth-child(even) { background: #eee; }
  .zebra li:first-child { font-weight: bold; }
</style>
<ul class="zebra">
  <li>Имя</li><li>Аян</li><li>Бегимай</li><li>Данияр</li><li>Элина</li><li>Жанар</li>
</ul>`, checks: [{ selector: 'ul.zebra > li', count: 6, hint: '6 пунктов в ul.zebra' }, { selector: 'style', hint: 'Стили в style' }], explain: 'even — чётные, odd — нечётные.' },
            { type: 'choice', q: 'Какое значение position подойдёт для шапки, которая «прилипает» к верху при прокрутке?', options: ['sticky', 'absolute', 'static', 'relative'], answer: 0, explain: 'sticky + top: 0 — шапка едет до верха окна и там остаётся.' },
            { type: 'choice', q: 'Что делает <code>transition: transform 0.3s</code>?', options: ['Скрывает элемент через 0.3 с', 'Переводит текст', 'Поворачивает элемент', 'Делает изменение transform плавным за 0.3 секунды'], answer: 3, explain: 'transition только задаёт плавность, само изменение делаем, например, в :hover.' }
          ]
        },
        {
          id: 'html-u3-l5', title: 'Проект: страница-визитка', minutes: 20,
          theory: `<p>Соберём всё вместе. Хорошая страница-визитка:</p>
<ol>
<li><b>Структура</b> — семантика: <code>header</code> (имя, меню), <code>main</code> с разделами <code>section</code>, <code>footer</code> с контактами.</li>
<li><b>Содержание</b> — один h1, разделы с h2, картинки с alt, ссылки с понятным текстом (не «нажми тут», а «мои проекты»).</li>
<li><b>Оформление</b> — 2–3 цвета, один-два шрифта, достаточный контраст, отступы.</li>
<li><b>Раскладка</b> — flexbox для меню и карточек.</li>
<li><b>Адаптивность</b> — viewport, гибкие картинки, медиазапрос для телефона.</li>
<li><b>Доступность</b> — label у полей, alt у картинок, порядок заголовков, видимый фокус.</li>
</ol>
<p>Порядок работы: сначала HTML-каркас и текст, потом CSS. Проверяй в браузере после каждого шага и смотри страницу в узком окне.</p>
<p>Проверить код можно бесплатным валидатором W3C — он покажет незакрытые теги и ошибки.</p>`,
          exercises: [
            { type: 'order', q: 'Расставь шаги создания страницы.', words: ['Придумать разделы и текст', 'Написать HTML-каркас с семантическими тегами', 'Добавить CSS: цвета и шрифты', 'Сделать раскладку на flexbox', 'Добавить медиазапрос для телефона', 'Проверить в браузере и валидаторе'], explain: 'Сначала содержание и структура, потом внешний вид, в конце проверка.' },
            { type: 'choice', q: 'Какой текст ссылки лучше?', options: ['Нажмите здесь', 'Ссылка', 'Посмотреть мои проекты', '>>>'], answer: 2, explain: 'Текст ссылки должен говорить, куда она ведёт.' },
            { type: 'htmlcode', q: 'Собери визитку: <code>header</code> с <code>h1</code> (твоё имя) и <code>nav</code> из 3 ссылок на разделы (<code>#about</code>, <code>#projects</code>, <code>#contacts</code>); <code>main</code> с тремя <code>section</code> с такими id, в каждой h2; <code>footer</code>.', starter: `<style>

</style>
`, solution: `<style>
  header { display: flex; justify-content: space-between; align-items: center; }
  nav { display: flex; gap: 12px; }
</style>
<header>
  <h1>Айдана</h1>
  <nav>
    <a href="#about">Обо мне</a>
    <a href="#projects">Проекты</a>
    <a href="#contacts">Контакты</a>
  </nav>
</header>
<main>
  <section id="about"><h2>Обо мне</h2><p>Учусь в 8 классе, люблю код.</p></section>
  <section id="projects"><h2>Проекты</h2><p>Игра «Угадай число».</p></section>
  <section id="contacts"><h2>Контакты</h2><p>Пишите в школе :)</p></section>
</main>
<footer>2026</footer>`, checks: [{ selector: 'header h1', count: 1, hint: 'h1 в header' }, { selector: 'nav a[href^="#"]', count: 3, hint: '3 ссылки на разделы (#...)' }, { selector: 'main > section[id]', count: 3, hint: '3 section с id внутри main' }, { selector: 'section#projects h2', hint: 'В section#projects есть h2' }, { selector: 'footer', count: 1, hint: 'Добавь footer' }], explain: 'Ссылки с # прокручивают к разделу с таким id.' },
            { type: 'htmlcode', q: 'Добавь раздел проектов: <code>section.projects</code> с flex-раскладкой и переносом, внутри 3 <code>article.project</code>, у каждого картинка с alt, h3 и ссылка «Подробнее о …».', starter: `<style>

</style>
<section class="projects">

</section>`, solution: `<style>
  .projects { display: flex; flex-wrap: wrap; gap: 16px; }
  .project { flex: 1 1 200px; border: 1px solid #ddd; padding: 12px; }
  .project img { max-width: 100%; height: auto; }
</style>
<section class="projects">
  <article class="project"><img src="p1.png" alt="Скриншот игры"><h3>Игра</h3><a href="game.html">Подробнее об игре</a></article>
  <article class="project"><img src="p2.png" alt="Страница рецептов"><h3>Рецепты</h3><a href="recipes.html">Подробнее о рецептах</a></article>
  <article class="project"><img src="p3.png" alt="Фото робота"><h3>Робот</h3><a href="robot.html">Подробнее о роботе</a></article>
</section>`, checks: [{ selector: '.projects > article.project', count: 3, hint: '3 article.project внутри section.projects' }, { selector: '.project img[alt]', count: 3, hint: 'У каждой картинки alt' }, { selector: '.project h3', count: 3, hint: 'У каждого проекта h3' }, { selector: '.project a', count: 3, hint: 'У каждого проекта ссылка' }], explain: 'Карточки-статьи + flex-wrap — классический блок портфолио.' },
            { type: 'htmlcode', q: 'Добавь форму обратной связи в <code>footer</code>: поле имени и textarea для сообщения, у каждого <code>label</code> с for, и кнопка «Отправить».', starter: `<footer>

</footer>`, solution: `<footer>
  <form>
    <label for="n">Имя</label>
    <input id="n" type="text" required>
    <label for="m">Сообщение</label>
    <textarea id="m"></textarea>
    <button type="submit">Отправить</button>
  </form>
</footer>`, checks: [{ selector: 'footer form input', count: 1, hint: 'Одно поле input' }, { selector: 'footer form textarea', count: 1, hint: 'textarea для сообщения' }, { selector: 'footer label[for]', count: 2, hint: 'Два label с for' }, { selector: 'footer button', text: 'Отправить', hint: 'Кнопка «Отправить»' }], explain: 'label с for делают форму удобной и доступной.' },
            { type: 'choice', q: 'Что из этого НЕ улучшает доступность?', options: ['label у полей формы', 'Светло-серый текст на белом фоне', 'Правильный порядок заголовков', 'alt у картинок'], answer: 1, explain: 'Слабый контраст мешает читать, особенно людям с плохим зрением.' }
          ]
        }
      ]
    }
  ]
});

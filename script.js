const board = document.querySelector('.board');
const levelMenu = document.querySelector('.menu');
const levelBtn = document.querySelector('.btn-level');
const links = document.querySelectorAll('.list a');

const timerH1 = document.querySelector('.timer h1');
const skill1 = document.querySelector('.skill1');
const skill2 = document.querySelector('.skill2');
const recordTds = document.querySelectorAll('.records td:last-child');

const infoPanel = document.getElementById('infoPanel');
const closePanel = document.getElementById('closePanel');
const panelImg = document.getElementById('panelImg');
const panelTitle = document.getElementById('panelTitle');
const panelDesc = document.getElementById('panelDesc');

const loreData = {
  'assets/html (1).png': {
    title: 'HTML (HyperText Markup Language)',
    desc: 'Корневой тег веб-страницы. Определяет структуру всего документа и служит контейнером для остального кода сайта.'
  },
  'assets/head (1).png': {
    title: 'HEAD (Заголовок документа)',
    desc: 'Технический раздел страницы. Хранит метаданные, заголовок вкладки браузера, шрифты и ссылки на файлы стилей.'
  },
  'assets/body (1).png': {
    title: 'BODY (Тело документа)',
    desc: 'Видимая область веб-страницы. Содержит весь контент, который видит пользователь: текст, картинки, кнопки и блоки.'
  },
  'assets/div (1).png': {
    title: 'DIV (Блочный контейнер)',
    desc: 'Универсальный строительный блок в верстке. Используется для группировки элементов и создания сетки страницы.'
  },
  'assets/section (1).png': {
    title: 'SECTION (Секция)',
    desc: 'Семантический тег для выделения самостоятельного смыслового раздела страницы, например блока с услугами или отзывами.'
  },
  'assets/header (1).png': {
    title: 'HEADER (Шапка сайта)',
    desc: 'Верхняя вводная часть страницы или отдельного блока. Обычно содержит логотип, заголовок и главное меню навигации.'
  },
  'assets/footer (1).png': {
    title: 'FOOTER (Подвал сайта)',
    desc: 'Нижняя часть страницы. Используется для размещения контактов, копирайта, ссылок на соцсети и дополнительной информации.'
  },
  'assets/nav (1).png': {
    title: 'NAV (Навигация)',
    desc: 'Специальный контейнер для основных навигационных ссылок и меню сайта, помогающий браузерам и поисковикам.'
  },
  'assets/main (1).png': {
    title: 'MAIN (Основной контент)',
    desc: 'Тег для главного уникального содержимого страницы. На одной странице используется только один раз без учета шапки и подвала.'
  },
  'assets/article (1).png': {
    title: 'ARTICLE (Статья)',
    desc: 'Независимый фрагмент контента, который можно переиспользовать отдельно: новость, пост в блоге или карточка товара.'
  },
  'assets/span (1).png': {
    title: 'SPAN (Строчный контейнер)',
    desc: 'Универсальный строчный элемент. Позволяет выделить часть текста или слова внутри абзаца для отдельной стилизации.'
  },
  'assets/img (1).png': {
    title: 'IMG (Изображение)',
    desc: 'Одиночный тег для вставки картинок на страницу. Обязательно требует путь к файлу в атрибуте src и описание в alt.'
  },
  'assets/button (1).png': {
    title: 'BUTTON (Кнопка)',
    desc: 'Интерактивный элемент управления. Используется для отправки форм, открытия окон и запуска действий в JavaScript.'
  },
  'assets/input (1).png': {
    title: 'INPUT (Поле ввода)',
    desc: 'Универсальный элемент форм для получения данных от пользователя: текста, паролей, чекбоксов или радиокнопок.'
  },
  'assets/form (1).png': {
    title: 'FORM (Форма)',
    desc: 'Контейнер для интерактивных элементов ввода, объединяющий поля и кнопки для отправки данных на сервер или в скрипт.'
  },
  'assets/table (1).png': {
    title: 'TABLE (Таблица)',
    desc: 'Тег для создания структурированных таблиц со строками и столбцами, например для вывода таблицы рекордов.'
  },
  'assets/link (1).png': {
    title: 'LINK (Связь с ресурсом)',
    desc: 'Одиночный тег внутри head, который чаще всего подключает внешние таблицы стилей CSS или иконку сайта (favicon).'
  },
  'assets/script (1).png': {
    title: 'SCRIPT (Скрипт)',
    desc: 'Тег для подключения внешнего файла JavaScript или написания исполняемого кода прямо внутри HTML-документа.'
  },
  'assets/display (1).png': {
    title: 'DISPLAY (Отображение)',
    desc: 'Ключевое CSS-свойство, определяющее тип элемента и способ его поведения в потоке: блочный, строчный, flex или grid.'
  },
  'assets/flex (1).png': {
    title: 'FLEX (Гибкий контейнер)',
    desc: 'Значение свойства display. Позволяет легко выравнивать элементы в одну линию или колонку и распределять пространство.'
  },
  'assets/grid (1).png': {
    title: 'GRID (Сетка)',
    desc: 'Мощная двумерная система раскладки в CSS. Позволяет создавать сложные сетки из строк и столбцов одновременно.'
  },
  'assets/gap (1).png': {
    title: 'GAP (Отступ в сетке)',
    desc: 'CSS-свойство, задающее аккуратные промежутки между строками и столбцами внутри flex- и grid-контейнеров.'
  },
  'assets/margin (1).png': {
    title: 'MARGIN (Внешний отступ)',
    desc: 'Создает прозрачное пространство вокруг элемента за пределами его рамки, отодвигая соседние блоки.'
  },
  'assets/padding (1).png': {
    title: 'PADDING (Внутренний отступ)',
    desc: 'Создает пространство между содержимым элемента и его внутренней границей, увеличивая «воздух» внутри блока.'
  },
  'assets/width (1).png': {
    title: 'WIDTH (Ширина)',
    desc: 'CSS-свойство, устанавливающее ширину элемента в пикселях, процентах или других единицах измерения.'
  },
  'assets/height (1).png': {
    title: 'HEIGHT (Высота)',
    desc: 'CSS-свойство, определяющее высоту блока или изображения на странице.'
  },
  'assets/color (1).png': {
    title: 'COLOR (Цвет текста)',
    desc: 'Задает цвет шрифта и текстового содержимого внутри выбранного HTML-элемента.'
  },
  'assets/background (1).png': {
    title: 'BACKGROUND (Фон)',
    desc: 'Универсальное CSS-свойство для настройки фона элемента: сплошной заливки цветом, градиента или фоновой картинки.'
  },
  'assets/border (1).png': {
    title: 'BORDER (Граница)',
    desc: 'Рисует рамку вокруг элемента, позволяя одновременно указать ее толщину, стиль линии и цвет.'
  },
  'assets/position (1).png': {
    title: 'POSITION (Позиционирование)',
    desc: 'Определяет метод расчета координат элемента на странице: стандартный, относительный, абсолютный или фиксированный.'
  },
  'assets/relative (1).png': {
    title: 'RELATIVE (Относительная позиция)',
    desc: 'Сдвигает элемент относительно его исходного места и служит точкой отсчета для вложенных абсолютных блоков.'
  },
  'assets/absolute (1).png': {
    title: 'ABSOLUTE (Абсолютная позиция)',
    desc: 'Вырывает элемент из обычного потока и размещает его по точным координатам относительно ближайшего родителя.'
  },
  'assets/cursor (1).png': {
    title: 'CURSOR (Вид курсора)',
    desc: 'Управляет внешним видом указателя мыши при наведении на элемент, подсказывая пользователю доступное действие.'
  },
  'assets/pointer (1).png': {
    title: 'POINTER (Указатель-рука)',
    desc: 'Значение свойства cursor, превращающее стрелку мыши в руку и показывающее, что на элемент можно нажать.'
  },
  'assets/const (1).png': {
    title: 'CONST (Константа)',
    desc: 'Ключевое слово JavaScript для создания переменной, ссылку на которую нельзя перезаписать после объявления.'
  },
  'assets/let (1).png': {
    title: 'LET (Изменяемая переменная)',
    desc: 'Современный способ объявления переменной в JavaScript, значение которой можно менять в ходе работы программы.'
  },
  'assets/var (1).png': {
    title: 'VAR (Устаревшая переменная)',
    desc: 'Классический способ объявления переменных в старом JavaScript с функциональной областью видимости.'
  },
  'assets/function (1).png': {
    title: 'FUNCTION (Функция)',
    desc: 'Именованный блок кода в JavaScript, который выполняет определенную задачу и может вызываться многократно.'
  },
  'assets/return (1).png': {
    title: 'RETURN (Возврат значения)',
    desc: 'Оператор, который завершает выполнение функции и возвращает итоговый результат обратно в место ее вызова.'
  },
  'assets/document (1).png': {
    title: 'DOCUMENT (DOM-документ)',
    desc: 'Главный объект браузера, представляющий всю загруженную веб-страницу и позволяющий менять ее через JavaScript.'
  },
  'assets/window (1).png': {
    title: 'WINDOW (Окно браузера)',
    desc: 'Глобальный объект, описывающий текущую вкладку браузера, ее размеры, историю переходов и таймеры.'
  },
  'assets/console (1).png': {
    title: 'CONSOLE (Консоль разработчика)',
    desc: 'Встроенный инструмент браузера для отладки кода, просмотра ошибок и тестирования скриптов.'
  },
  'assets/log (1).png': {
    title: 'LOG (Вывод в консоль)',
    desc: 'Метод объекта console, печатающий значения переменных и сообщения в панель разработчика для проверки логики.'
  },
  'assets/querySelector (1).png': {
    title: 'QUERYSELECTOR (Поиск элемента)',
    desc: 'Метод JavaScript, который находит первый элемент на странице, подходящий под указанный CSS-селектор.'
  },
  'assets/addEventListener (1).png': {
    title: 'ADDEVENTLISTENER (Слушатель событий)',
    desc: 'Главный метод для создания интерактивности. Отслеживает клики, нажатия клавиш или наведение мыши и запускает реакцию.'
  },
  'assets/classList (1).png': {
    title: 'CLASSLIST (Список классов)',
    desc: 'Удобное свойство элемента для добавления, удаления и переключения CSS-классов прямо из JavaScript.'
},
    'assets/innerHTML (1).png': {
    title: 'INNERHTML (HTML-содержимое)',
    desc: 'Свойство, позволяющее прочитать или полностью заменить внутреннюю HTML-разметку внутри выбранного тега.'
},
    'assets/textContent (1).png': {
    title: 'TEXTCONTENT (Текстовое содержимое)',
    desc: 'Свойство для безопасного чтения и изменения чистого текста внутри элемента без обработки HTML-тегов.'
},
    'assets/setInterval (1).png': {
    title: 'SETINTERVAL (Интервальный таймер)',
    desc: 'Функция JavaScript, которая циклически запускает код через заданное количество миллисекунд, например для обратного отсчета.'
},
    'assets/localStorage (1).png': {
    title: 'LOCALSTORAGE (Локальное хранилище)',
    desc: 'Память браузера, сохраняющая данные (например, рекорды или настройки) даже после закрытия вкладки.'
}
};
const icons = [
  'assets/html (1).png', 'assets/head (1).png', 'assets/body (1).png', 'assets/div (1).png', 'assets/section (1).png',
  'assets/header (1).png', 'assets/footer (1).png', 'assets/nav (1).png', 'assets/main (1).png', 'assets/article (1).png',
  'assets/span (1).png', 'assets/img (1).png', 'assets/button (1).png', 'assets/input (1).png', 'assets/form (1).png',
  'assets/table (1).png', 'assets/link (1).png', 'assets/script (1).png', 'assets/display (1).png', 'assets/flex (1).png',
  'assets/grid (1).png', 'assets/gap (1).png', 'assets/margin (1).png', 'assets/padding (1).png', 'assets/width (1).png',
  'assets/height (1).png', 'assets/color (1).png', 'assets/background (1).png', 'assets/border (1).png', 'assets/position (1).png',
  'assets/relative (1).png', 'assets/absolute (1).png', 'assets/cursor (1).png', 'assets/pointer (1).png', 'assets/const (1).png',
  'assets/let (1).png', 'assets/var (1).png', 'assets/function (1).png', 'assets/return (1).png', 'assets/document (1).png',
  'assets/window (1).png', 'assets/console (1).png', 'assets/log (1).png', 'assets/querySelector (1).png', 'assets/addEventListener (1).png',
  'assets/classList (1).png', 'assets/innerHTML (1).png', 'assets/textContent (1).png', 'assets/setInterval (1).png', 'assets/localStorage (1).png'
];

const times = { 6: 120, 8: 300, 10: 540 };
let timeLeft = 120;
let totalTime = 120;
let timer = null;
let started = false;
let frozen = false;
let paused = false; 
let lock = false;
let opened = new Array();
let matched = 0;

let savedSkills = JSON.parse(localStorage.getItem('skills'));
let skills = (savedSkills && (savedSkills.freeze > 0 || savedSkills.hint > 0))
  ? savedSkills
  : { freeze: 3, hint: 1 };

let records = JSON.parse(localStorage.getItem('records')) || { 6: null, 8: null, 10: null };

function formatTime(s) {
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

// Открытие правой панели и пауза игры
function openLorePanel(iconPath) {
  const info = loreData[iconPath];
  if (!info || !infoPanel) return;

  paused = true;
  panelImg.src = iconPath;
  panelTitle.textContent = info.title;
  panelDesc.textContent = info.desc;
  infoPanel.classList.add('active');
}

if (closePanel) {
  closePanel.addEventListener('click', () => {
    infoPanel.classList.remove('active');
    paused = false;
  });
}

function showCard(card, bgColor) {
  const val = card.dataset.icon;
  if (val.indexOf('.') !== -1) {
    card.innerHTML = '<img src="' + val + '" style="width:80%; height:80%; object-fit:contain; pointer-events:none;">';
  } else {
    card.textContent = val;
  }
  card.style.background = bgColor;
}

function hideCard(card) {
  card.innerHTML = '';
  card.textContent = '';
  card.style.background = '';
}

function updateUI() {
  skill1.title = 'Подсказка пары (осталось: ' + skills.hint + ')';
  skill2.title = 'Заморозка таймера (осталось: ' + skills.freeze + ')';
  skill1.style.opacity = skills.hint > 0 ? '1' : '0.4';
  skill2.style.opacity = skills.freeze > 0 ? '1' : '0.4';

  const lvls = new Array(6, 8, 10);
  recordTds.forEach((td, i) => {
    const val = records[lvls[i]];
    td.textContent = val ? formatTime(val) : '—';
  });

  localStorage.setItem('skills', JSON.stringify(skills));
  localStorage.setItem('records', JSON.stringify(records));
}

function startTimer() {
  started = true;
  timer = setInterval(() => {
    // Таймер стоит на месте, если активна заморозка ИЛИ открыта панель описания
    if (frozen || paused) return;

    timeLeft--;
    timerH1.textContent = 'Таймер: ' + formatTime(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timer);
      lock = true;
      timerH1.style.color = '#e53935';
      alert('Время вышло!');
    }
  }, 1000);
}

function changeCards(size, text) {
  clearInterval(timer);
  timeLeft = times[size];
  totalTime = times[size];
  started = false;
  frozen = false;
  paused = false;
  lock = false;
  opened = new Array();
  matched = 0;

  if (infoPanel) infoPanel.classList.remove('active');
  timerH1.style.color = '';
  timerH1.textContent = 'Таймер: ' + formatTime(timeLeft);

  board.className = 'board x' + size;
  board.innerHTML = '';

  const pairs = (size * size) / 2;
  const half = icons.slice(0, pairs);
  const deck = half.concat(half).sort(() => Math.random() - 0.5);

  for (let i = 0; i < size * size; i++) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.icon = deck[i];
    card.style.display = 'flex';
    card.style.alignItems = 'center';
    card.style.justifyContent = 'center';
    card.style.fontSize = size === 6 ? '28px' : size === 8 ? '22px' : '16px';
    card.style.userSelect = 'none';

    card.addEventListener('click', () => {
      // Если пара уже собрана и для неё есть описание — открываем панель повторно по клику
      if (card.dataset.done && loreData[card.dataset.icon]) {
        openLorePanel(card.dataset.icon);
        return;
      }

      if (lock || paused || card.dataset.open || card.dataset.done) return;
      if (!started) startTimer();

      card.dataset.open = '1';
      showCard(card, '#fff');
      opened.push(card);

      if (opened.length === 2) {
        lock = true;
        const c1 = opened[0];
        const c2 = opened[1];

        if (c1.dataset.icon === c2.dataset.icon) {
          c1.dataset.done = '1';
          c2.dataset.done = '1';
          c1.style.background = '#dff7e6';
          c2.style.background = '#dff7e6';
          opened = new Array();
          matched++;
          lock = false;

          // Если для этой карточки есть описание в loreData — открываем панель справа
          if (loreData[c1.dataset.icon]) {
            openLorePanel(c1.dataset.icon);
          }

          if (matched === pairs) {
            clearInterval(timer);
            const spent = totalTime - timeLeft;
            if (!records[size] || spent < records[size]) records[size] = spent;

            skills.hint++;
            skills.freeze++;
            updateUI();

            setTimeout(() => {
              alert('Победа! Время: ' + formatTime(spent) + '\nНаграда: +1 подсказка и +1 заморозка!');
            }, 200);
          }
        } else {
          setTimeout(() => {
            c1.dataset.open = '';
            c2.dataset.open = '';
            hideCard(c1);
            hideCard(c2);
            opened = new Array();
            lock = false;
          }, 700);
        }
      }
    });

    board.appendChild(card);
  }

  levelBtn.textContent = text + ' >';
  levelMenu.open = false;
  updateUI();
}

skill1.addEventListener('click', () => {
  if (skills.hint <= 0 || lock || paused) return;
  const allCards = Array.from(document.querySelectorAll('.card'));
  const closed = allCards.filter(c => !c.dataset.open && !c.dataset.done);
  if (closed.length < 2) return;

  skills.hint--;
  updateUI();

  const pair = closed.filter(c => c.dataset.icon === closed[0].dataset.icon);
  pair.forEach(c => showCard(c, '#fff9db'));

  setTimeout(() => {
    pair.forEach(c => {
      if (!c.dataset.open && !c.dataset.done) {
        hideCard(c);
      }
    });
  }, 1200);
});

skill2.addEventListener('click', () => {
  if (skills.freeze <= 0 || frozen || paused) return;
  if (!started) startTimer();

  skills.freeze--;
  frozen = true;
  timerH1.style.color = '#1e88e5';
  updateUI();

  setTimeout(() => {
    frozen = false;
    timerH1.style.color = '';
  }, 10000);
});

links.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href === '#easy') changeCards(6, 'Лёгкий');
    if (href === '#medium') changeCards(8, 'Средний');
    if (href === '#hard') changeCards(10, 'Сложный');
  });
});

changeCards(6, 'Лёгкий');
function showCard(card, bgColor) {
  const val = card.dataset.icon;
  if (val.indexOf('.') !== -1) {
    card.innerHTML = '<img src="' + val + '" style="width:80%; height:80%; object-fit:contain; pointer-events:none;">';
  } else {
    card.innerHTML = '<span style="pointer-events:none;">' + val + '</span>';
  }
  card.style.background = bgColor;
}

function hideCard(card) {
  card.classList.remove('shake-anim');
  card.innerHTML = '';
  card.style.background = '';
}


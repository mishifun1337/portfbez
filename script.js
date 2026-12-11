








/* =====================================================
   1. ДАНІ САЙТУ
   Тут зберігається весь контент розділів і питань.
   Номери (1., 1.1, 1.2 ...) та id (q1-1, a1-1 ...) генеруються
   автоматично з порядку в цьому масиві, тому їх вказувати не потрібно.

   Поля розділу:
     id        — якір для швидкого посилання (#focus)
     link      — короткий напис у блоці швидких посилань
     title     — заголовок розділу (без номера)
     questions — масив питань

   Поля питання:
     question   — текст питання
     tag        — коротка мітка відповіді («Так», «Частково» ...)
     lead       — перший (виділений) абзац відповіді
     paragraphs — решта абзаців відповіді
===================================================== */
const topics = [
  {
    id: "focus",
    link: "Фокус та концентрація",
    title: "Фокус та концентрація",
    questions: [
      {
        question: "Чи можу я добре концентруватися на одній і тій самій задачі?",
        tag: "Так",
        lead: "Так, я володію високим рівнем фокусу. Коли я занурююся у процес виконання конкретного завдання, для мене перестають існувати зовнішні подразники. Я здатен тривалий час утримувати увагу на одній цілі, ретельно опрацьовуючи кожну деталь, поки не досягну бажаного результату.",
        paragraphs: [
          "Шум навколо, сторонні розмови чи повідомлення на екрані відходять на другий план, коли я по-справжньому зайнятий справою. Я вважаю, що така якість — це не просто зручна риса характеру, а справжній робочий інструмент. Коли людина не розпорошується, вона помічає дрібниці, які інші пропускають, і краще розуміє, чому щось працює саме так, а не інакше. Саме тому складні задачі, які потребують часу й уважності, я намагаюся доводити до кінця, а не залишаю на півдорозі."
        ]
      },
      {
        question: "Чи легко я відволікаюся під час роботи?",
        tag: "Залежить від ситуації",
        lead: "Моя здатність переключати увагу залежить від ситуації та доцільності. Якщо виникає термінова потреба або важлива паралельна задача, я можу швидко та гнучко відволіктися від поточного процесу. Проте, якщо такої потреби немає, я залишаюся максимально зануреним у роботу і не розпорошую свій ресурс на другорядні речі.",
        paragraphs: [
          "Тому чесна відповідь така: я не відволікаюся «просто так», але й не є людиною, яку неможливо зупинити. Мені важливо самому вирішувати, коли саме варто переключитися. Я розумію, що увага — це обмежений ресурс, схожий на заряд акумулятора, і намагаюся витрачати його на те, що дійсно має значення в цей момент, а не на випадкові дрібниці."
        ]
      }
    ]
  },

  {
    id: "tech",
    link: "Технічні засоби",
    title: "Дослідження технічних засобів",
    questions: [
      {
        question: "Чи можу я навчити інших користуватися різними електронними приладами?",
        tag: "Так",
        lead: "Так, абсолютно. Завдяки тому, що я сам легко розбираюся в логіці роботи сучасних пристроїв, мені вдається пояснювати складні технічні речі іншим людям простою та зрозумілою мовою, виступаючи в ролі терплячого наставника.",
        paragraphs: [
          "Я розумію, що для когось налаштування телефона, комп'ютера чи іншого гаджета може здаватися справжнім лабіринтом. Тому я не поспішаю: розбиваю процес на невеликі зрозумілі кроки, пояснюю, навіщо потрібна кожна дія, і даю людині можливість спробувати самій. На мою думку, добре пояснення — це коли людина не просто повторила за мною натискання кнопок, а зрозуміла сам принцип і наступного разу впорається без допомоги."
        ]
      },
      {
        question: "Чи впевнено я користуюся електронними приладами?",
        tag: "Так",
        lead: "Так, я почуваюся вкрай впевнено у світі цифрових та електронних технологій. Швидко освоюю новий функціонал, інтуїтивно розумію інтерфейси та логіку функціонування найрізноманітніших гаджетів і систем.",
        paragraphs: [
          "Коли мені потрапляє до рук незнайомий пристрій, я не гублюся перед новим інтерфейсом: уважно вивчаю меню, налаштування та можливості й поступово складаю в голові цілісну картину. Така впевненість з'являється з досвіду та цікавості. Чим більше різних приладів бачиш, тим більше спільних закономірностей помічаєш між ними, і кожен наступний пристрій опановувати стає легше, ніж попередній."
        ]
      },
      {
        question: "Чи цікавлюся я електронними приладами та їхнім влаштуванням?",
        tag: "Так, з обережністю",
        lead: "Мені справді цікаво вивчати принцип роботи техніки, стежити за новинками та розуміти, як усе влаштовано зсередини. Що стосується практичного ремонту, я підходжу до цього виважено: беруся за це лише тоді, коли це абсолютно безпечно та не несе за собою серйозних фінансових чи фізичних ризиків.",
        paragraphs: [
          "Для мене цікавість і обережність не суперечать одна одній. Електроніка може бути небезпечною — від ураження струмом до втрати дорогого пристрою через одну необережну дію, — тому я вважаю розумним спершу оцінити ризики, а вже потім братися до справи. Якщо ж ситуація складна чи небезпечна, я краще залишу її фахівцям, а сам із інтересом дізнаюся, як це працює і що саме вони роблять."
        ]
      }
    ]
  },

  {
    id: "hard",
    link: "Складні завдання",
    title: "Ставлення до складних завдань та аналітики",
    questions: [
      {
        question: "Чи люблю я складні завдання?",
        tag: "Так",
        lead: "Так, прості задачі швидко викликають скуку, тоді як виклики з підвищеною складністю стимулюють мислення та викликають справжній азарт. Мені подобається шукати виходи з нестандартних ситуацій.",
        paragraphs: [
          "Коли рішення лежить на поверхні, у процесі немає нічого цікавого — його просто виконуєш за звичкою. А ось коли доводиться думати, пробувати різні підходи, помилятися й починати спочатку, тоді й з'являється відчуття, що ти справді розвиваєшся. Саме нестандартні задачі змушують дивитися на проблему під іншим кутом і знаходити рішення, яких на перший погляд не видно."
        ]
      },
      {
        question: "Чи проявляю я терпіння, коли завдання ускладнюється?",
        tag: "Так",
        lead: "Так, труднощі мене не лякають, а навпаки — мотивують. Якщо процес стає складнішим, мій інтерес до справи лише зростає, і я з ще більшим азартом намагаюся докопатися до істини та вирішити проблему.",
        paragraphs: [
          "Я не сприймаю перешкоди як привід здатися — скоріше, як сигнал, що попереду є щось варте уваги. Терпіння для мене означає готовність спокійно перевіряти одну версію за іншою, аналізувати, чому не вийшло, і пробувати знову, не втрачаючи самовладання. Я переконаний, що майже кожну проблему можна розв'язати, якщо не зупинятися на першій невдачі."
        ]
      },
      {
        question: "Чи подобається мені працювати з цифрами, формулами та рівняннями?",
        tag: "Частково",
        lead: "Частково. Залежно від контексту та конкретної задачі, я можу працювати з математичними обчисленнями та формулами, особливо коли це необхідно для розв'язання практичної технічної проблеми.",
        paragraphs: [
          "Не можу сказати, що цифри й рівняння — моє головне захоплення саме по собі. Але коли за формулою стоїть зрозуміла мета, наприклад розрахунок чи перевірка технічного рішення, вона одразу набуває сенсу, і працювати з нею стає цікаво. Для мене математика — це насамперед інструмент, який допомагає отримати результат, а не самоціль."
        ]
      },
      {
        question: "Чи подобається мені вести облік і рутинну документацію?",
        tag: "Ні",
        lead: "Ні, монотонне ведення обліку та систематична паперова чи таблична рутина — це не те, що приносить мені задоволення. Я більше схильний до динамічної та творчої технічної діяльності.",
        paragraphs: [
          "Одноманітне заповнення таблиць, журналів чи звітів швидко втомлює мене, бо в такій роботі мало простору для пошуку та експерименту. Я розумію, що облік і документація важливі й без них неможливо організувати серйозну справу, тому за потреби виконую це відповідально. Проте справжній інтерес виникає в мене там, де є задача, яка потребує думки, змін і живого результату."
        ]
      }
    ]
  },

  {
    id: "org",
    link: "Організація",
    title: "Організація та самовираження",
    questions: [
      {
        question: "Чи легко мені координувати свій та чужий час?",
        tag: "Так",
        lead: "Так, тайм-менеджмент та правильний розподіл часу для виконання завдань дисциплінують мене. Я можу ефективно розпланувати графік для досягнення поставленої мети.",
        paragraphs: [
          "Мені неважко визначити, що потрібно зробити першочергово, скільки часу піде на кожен етап і де варто залишити запас на непередбачені обставини. Це стосується не лише моїх особистих справ: коли йдеться про спільну роботу, я можу допомогти розподілити обов'язки та терміни так, щоб усі встигли. Планування для мене — це спосіб не витрачати сили на хаос і рухатися до мети спокійно та послідовно."
        ]
      },
      {
        question: "Чи можу я висловлювати свої емоції через мистецтво?",
        tag: "Частково",
        lead: "Частково. Інколи я використовую творчі підходи або елементи мистецтва для самовираження, проте частіше віддаю перевагу точним і логічним шляхам комунікації.",
        paragraphs: [
          "Я не належу до людей, які постійно шукають у мистецтві спосіб розповісти про свої почуття. Мені ближче чітко сформулювати думку словами або показати її через конкретну справу. Проте творчість я не відкидаю повністю: іноді саме творчий підхід допомагає виразити те, що складно передати сухою логікою, і такі моменти я щиро ціную."
        ]
      },
      {
        question: "Чи відчуваю я задоволення, коли щось вдається зробити?",
        tag: "Інколи",
        lead: "Інколи. Для мене успішне вирішення задачі частіше сприймається як належний результат і виконаний обов'язок, ніж як привід для бурхливих емоцій, хоча вдалі складні проєкти, безперечно, приносять внутрішнє заспокоєння.",
        paragraphs: [
          "Я не з тих, хто стрибає від радості після кожного досягнення. Коли все вийшло, я скоріше спокійно відзначаю, що роботу виконано як слід, і переходжу до наступної цілі. Але після особливо складного проєкту, над яким довго думав і який доводилося неодноразово переробляти, з'являється тихе, глибоке відчуття задоволення. Воно не гучне, зате щире, і саме воно підказує мені, що зусилля були не марними."
        ]
      }
    ]
  },

  {
    id: "talk",
    link: "Комунікація",
    title: "Комунікація та спілкування",
    questions: [
      {
        question: "Чи подобається мені спілкуватися з людьми?",
        tag: "Вибірково",
        lead: "Загалом я віддаю перевагу вузькому колу спілкування і не дуже люблю пусті розмови з більшістю людей. Проте є винятки — це однодумці та цікаві особистості, з якими розмова має цінність і зміст.",
        paragraphs: [
          "Для мене якість спілкування важливіша за кількість знайомих. Розмова, у якій нічого не відбувається, швидко втомлює, а от діалог, з якого можна дізнатися щось нове, обмінятися ідеями чи разом знайти рішення, навпаки, надихає. Тому я ціную людей, з якими можна говорити відверто й по суті, і намагаюся підтримувати саме такі стосунки."
        ]
      },
      {
        question: "Чи легко мені починати розмову з незнайомими людьми?",
        tag: "Так",
        lead: "Так, попри вибірковість у спілкуванні, я без жодних бар'єрів чи проблем можу першим вступити в діалог із незнайомою людиною, якщо цього вимагає ситуація або робочий процес.",
        paragraphs: [
          "Вибірковість не означає замкненість. Якщо потрібно щось уточнити, домовитися про спільну справу чи попросити допомоги, я спокійно підходжу й починаю розмову: для мене це просто ще одна практична задача, а не привід хвилюватися. Я розумію, що вміння вчасно зробити перший крок — важлива навичка, яка стане в пригоді і в школі, і в подальшому житті."
        ]
      }
    ]
  }
];

/* =====================================================
   ДАНІ: СФЕРИ ДІЯЛЬНОСТІ
   Поля сфери:  title — назва, description — короткий опис (необов'язково),
                types — масив видів діяльності
   Поля виду:   num — номер діяльності, title — назва, text — опис (необов'язково)
   Номери сфер (1, 2, 3) і id генеруються автоматично.
===================================================== */
const spheres = [
  {
    title: "Мистецтво та дизайн",
    description: "",
    types: [
      { num: "1",  title: "Створювати дизайн", text: "" },
      { num: "2",  title: "Створювати щось своє", text: "" },
      { num: "3",  title: "Висловлювати думки й ідеї мистецькими шляхами", text: "" },
      { num: "4",  title: "Презентувати власну роботу", text: "" },
      { num: "12", title: "Генерувати нові ідеї", text: "" }
    ]
  },
  {
    title: "Технічне майстрування, експериментування",
    description: "",
    types: [
      { num: "5",  title: "Майструвати, ремонтувати", text: "" },
      { num: "6",  title: "Ремонтувати техніку", text: "" },
      { num: "7",  title: "Створювати нові пристрої", text: "" },
      { num: "8",  title: "Розглядати можливості нових технологій", text: "" },
      { num: "9",  title: "Програмувати", text: "" },
      { num: "12", title: "Генерувати нові ідеї", text: "" }
    ]
  },
  {
    title: "Читання, отримання інформації",
    description: "",
    types: [
      { num: "10", title: "Аналізувати, досліджувати", text: "" },
      { num: "11", title: "Знаходити інформацію", text: "" }
    ]
  }
];

/* =====================================================
   ДАНІ: РЕЗЮМЕ ТА ОКРЕМИЙ ФАКТ
===================================================== */
const resume = {
  name: "Горун Павло",
  city: "Львів",
  phone: "", // <-- ВПИШИ НОМЕР ТЕЛЕФОНУ СЮДИ, напр. "+380 XX XXX XX XX"
  position: "Junior DevOps Engineer / Junior Developer",
  about: "Студент IT STEP Academy, напрям програмування. Маю дуже розвинену логіку та аналітичне мислення, швидко вчуся і розбираюся в складних системах. Хочу розвиватися у DevOps та розробці: автоматизувати процеси й створювати надійні продукти.",
  education: [
    "IT STEP Academy, програмування (навчаюся)",
    "Додаткові курси: логічне мислення, алгоритмічне мислення, продуктове мислення"
  ],
  experience: "Небагато, але є: кілька власних проєктів на GitHub, частина з яких завершена, а частина в розробці. Практикую написання чистого коду, роботу з Git і вивчення нових технологій на реальних задачах.",
  skills: [
    "Мови програмування: C#, Python, JavaScript, Rust",
    "Web core: HTML, CSS",
    "DevOps: Git, Linux, Docker",
    "Логічне й алгоритмічне мислення",
    "Продуктовий підхід до задач",
    "Англійська: B1"
  ],
  interests: [
    "Інженерія: машинобудування та суднобудування (окремі теми)",
    "Фізика: від основ до базових понять квантової фізики",
    "Соціологія та психологія: окремі теми, що допомагають розуміти користувачів і працювати в команді"
  ],
  qualities: [
    "Уважність до деталей і швидке навчання",
    "Емоційна стабільність",
    "Вміння знаходити спільну мову з людьми, спільні інтереси та зближуватися з учасниками команди",
    "Цікавість до різних галузей, здатність бачити задачу цілісно"
  ],
  facts: [
    "Цікавлюся одночасно технікою, фізикою та психологією, люблю знаходити зв'язки між різними галузями",
    "Люблю розбиратися, як працюють складні речі, від кораблів до квантових ефектів"
    // , "СВІЙ ФАКТ: хобі, спорт, музика тощо"
  ]
};

// Окремий блок — НЕ входить до резюме
const iqFact = {
  title: "Цікавий факт",
  text: "За неофіційними тестами IQ близько 131, що відповідає приблизно топ-2% населення."
};

/* =====================================================
   2. ГЕНЕРАЦІЯ РОЗМІТКИ
   Будує швидкі посилання, розділи та елементи аккордеона
   за даними з масиву `topics` (див. вище).
   Розмітка, класи, id та aria-атрибути ті самі, що були у статичному HTML.
===================================================== */
(function () {
  var nav = document.getElementById('topics');
  if (!nav || typeof topics === 'undefined') return;

  // Допоміжна функція: створює елемент з класом і текстом
  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // Один елемент аккордеона (питання + відповідь)
  function buildQuestion(topicNo, questionNo, data) {
    var number = topicNo + '.' + questionNo;       // «1.1»
    var suffix = topicNo + '-' + questionNo;       // «1-1»
    var qId = 'q' + suffix;
    var aId = 'a' + suffix;

    var item = createEl('div', 'faq-item');

    // --- Питання (кнопка всередині заголовка) ---
    var heading = createEl('h4', 'faq-heading');
    var button = createEl('button', 'faq-question');
    button.type = 'button';
    button.id = qId;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', aId);

    var icon = createEl('span', 'faq-icon');
    icon.setAttribute('aria-hidden', 'true');

    button.appendChild(createEl('span', 'faq-num', number));
    button.appendChild(createEl('span', 'faq-text', data.question));
    button.appendChild(icon);
    heading.appendChild(button);

    // --- Відповідь ---
    var answer = createEl('div', 'faq-answer');
    answer.id = aId;
    answer.setAttribute('role', 'region');
    answer.setAttribute('aria-labelledby', qId);

    var inner = createEl('div', 'faq-answer-inner');
    inner.appendChild(createEl('span', 'answer-tag', data.tag));
    inner.appendChild(createEl('p', 'lead', data.lead));
    (data.paragraphs || []).forEach(function (text) {
      inner.appendChild(createEl('p', null, text));
    });
    answer.appendChild(inner);

    item.appendChild(heading);
    item.appendChild(answer);
    return item;
  }

  // Один розділ (заголовок + список питань)
  function buildTopic(topicNo, data) {
    var section = createEl('section', 'topic');
    section.id = data.id;

    section.appendChild(createEl('h3', 'gradient-text', topicNo + '. ' + data.title));

    var list = createEl('div', 'faq-list');
    data.questions.forEach(function (q, i) {
      list.appendChild(buildQuestion(topicNo, i + 1, q));
    });
    section.appendChild(list);
    return section;
  }

   // Одна сфера діяльності: аккордеон, всередині якого список видів
  function buildSphere(no, data) {
    var qId = 'qs' + no;
    var aId = 'as' + no;

    var item = createEl('div', 'faq-item');

    var heading = createEl('h4', 'faq-heading');
    var button = createEl('button', 'faq-question');
    button.type = 'button';
    button.id = qId;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', aId);

    var icon = createEl('span', 'faq-icon');
    icon.setAttribute('aria-hidden', 'true');

    button.appendChild(createEl('span', 'faq-num', String(no)));
    button.appendChild(createEl('span', 'faq-text', data.title));
    button.appendChild(icon);
    heading.appendChild(button);

    var answer = createEl('div', 'faq-answer');
    answer.id = aId;
    answer.setAttribute('role', 'region');
    answer.setAttribute('aria-labelledby', qId);

    var inner = createEl('div', 'faq-answer-inner');
    if (data.description) {
      inner.appendChild(createEl('p', 'lead', data.description));
    }

    var list = createEl('ul', 'sphere-types');
    data.types.forEach(function (type, i) {
      var li = createEl('li');
      li.appendChild(createEl('span', 'sphere-type__num', type.num || (no + '.' + (i + 1))));
      li.appendChild(createEl('strong', 'sphere-type__title', type.title));
      if (type.text) li.appendChild(createEl('p', null, type.text));
      list.appendChild(li);
    });
    inner.appendChild(list);

    answer.appendChild(inner);
    item.appendChild(heading);
    item.appendChild(answer);
    return item;
  }

  // Розділ «Сфери діяльності» + кнопка повернення до навігації
  function buildSpheresSection() {
    var section = createEl('section', 'topic');
    section.id = 'spheres';

    section.appendChild(createEl('h3', 'gradient-text', 'Сфери діяльності'));

    var list = createEl('div', 'faq-list');
    spheres.forEach(function (sphere, i) {
      list.appendChild(buildSphere(i + 1, sphere));
    });
        section.appendChild(list);

    // Підсумковий текст після сфер
    var summary = createEl('p', 'spheres-summary',
      'Мої інтереси гармонійно поєднують творчість, технології та прагнення до нових знань. ' +
      'Найбільше дивує те, наскільки тісно ці сфери можуть перетинатися між собою. ' +
      'Далі я планую розвиватися в напрямках розробки, цифрових технологій, дизайну, ' +
      'майстрування та багатьох інших. Думаю, що в майбутньому ці інтереси допоможуть мені ' +
      'обрати цікаву та перспективну професію.');
    section.appendChild(summary);

    var back = createEl('a', 'btn-ghost btn-ghost--link', '↑ До розділів');
    back.href = '#topics';
    var nav = createEl('div', 'sphere-nav');
    nav.appendChild(back);
    section.appendChild(nav);

    return section;
  }

    // Допоміжний блок: заголовок + список
  function resumeList(title, items) {
    var box = createEl('div', 'resume-group');
    box.appendChild(createEl('h4', 'resume-group__title', title));
    var ul = createEl('ul', 'resume-list');
    items.forEach(function (t) { ul.appendChild(createEl('li', null, t)); });
    box.appendChild(ul);
    return box;
  }

  // Розділ «Резюме» (окремий компонент)
  function buildResumeSection() {
    var section = createEl('section', 'topic');
    section.id = 'resume';
    section.appendChild(createEl('h3', 'gradient-text', 'Резюме'));

    var card = createEl('article', 'resume-card');

    var head = createEl('header', 'resume-head');
    head.appendChild(createEl('h4', 'resume-name', resume.name));
    head.appendChild(createEl('p', 'resume-position', resume.position));
    var meta = createEl('p', 'resume-meta',
      'Місто: ' + resume.city + ' · Телефон: ' + (resume.phone || '+380 98 100 72 59'));
    head.appendChild(meta);
    card.appendChild(head);

    var about = createEl('div', 'resume-group');
    about.appendChild(createEl('h4', 'resume-group__title', 'Про себе'));
    about.appendChild(createEl('p', null, resume.about));
    card.appendChild(about);

    card.appendChild(resumeList('Освіта', resume.education));

    var exp = createEl('div', 'resume-group');
    exp.appendChild(createEl('h4', 'resume-group__title', 'Досвід'));
    exp.appendChild(createEl('p', null, resume.experience));
    card.appendChild(exp);

    card.appendChild(resumeList('Навички', resume.skills));
    card.appendChild(resumeList('Інтереси та додаткові знання', resume.interests));
    card.appendChild(resumeList('Особисті якості', resume.qualities));
    card.appendChild(resumeList('Цікаві факти про мене', resume.facts));

    section.appendChild(card);
    return section;
  }

  // Окремий компонент з фактом про IQ (поза резюме)
  function buildFactSection() {
    var section = createEl('section', 'topic');
    section.id = 'fact';
    var card = createEl('aside', 'fact-card');
    card.appendChild(createEl('h3', 'gradient-text', iqFact.title));
    card.appendChild(createEl('p', null, iqFact.text));
    section.appendChild(card);
    return section;
  }

  var navFragment = document.createDocumentFragment();
  var topicsFragment = document.createDocumentFragment();

  topics.forEach(function (topic, i) {
    // Швидке посилання
    var li = createEl('li');
    var a = createEl('a', null, topic.link || topic.title);
    a.href = '#' + topic.id;
    li.appendChild(a);
    navFragment.appendChild(li);

    // Розділ
    topicsFragment.appendChild(buildTopic(i + 1, topic));
  });

   // Кнопка швидкої навігації до «Сфер діяльності»
  if (typeof spheres !== 'undefined' && spheres.length) {
    var sphereLi = createEl('li');
    var sphereLink = createEl('a', null, 'Сфери діяльності');
    sphereLink.href = '#spheres';
    sphereLi.appendChild(sphereLink);
    navFragment.appendChild(sphereLi);

    // Розділ сфер додаємо після 5 груп компетентностей
    topicsFragment.appendChild(buildSpheresSection());
  }

    // Резюме
  var resumeLi = createEl('li');
  var resumeLink = createEl('a', null, 'Резюме');
  resumeLink.href = '#resume';
  resumeLi.appendChild(resumeLink);
  navFragment.appendChild(resumeLi);
  topicsFragment.appendChild(buildResumeSection());

  // Окремий факт
  var factLi = createEl('li');
  var factLink = createEl('a', null, 'Цікавий факт');
  factLink.href = '#fact';
  factLi.appendChild(factLink);
  navFragment.appendChild(factLi);
  topicsFragment.appendChild(buildFactSection());

  nav.appendChild(navFragment);
  nav.after(topicsFragment);   // розділи йдуть одразу після блоку посилань
})();

/* =====================================================
   3. АККОРДЕОН
   Виконується ПІСЛЯ генерації розмітки, тому всі .faq-item вже існують у DOM.
===================================================== */
(function () {
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  var toggleAllBtn = document.getElementById('toggleAll');

  // Відкриває або закриває одну панель з плавною зміною висоти
  function setOpen(item, open) {
    if (item.classList.contains('is-open') === open) return;

    var button = item.querySelector('.faq-question');
    var panel = item.querySelector('.faq-answer');

    button.setAttribute('aria-expanded', String(open));
    item.classList.toggle('is-open', open);

    // Без анімації (якщо користувач просив зменшити рух)
    if (reduceMotion) {
      panel.style.height = open ? 'auto' : '0px';
      return;
    }

    if (open) {
      // від поточної висоти до повної висоти вмісту
      panel.style.height = panel.scrollHeight + 'px';
    } else {
      // спочатку фіксуємо поточну висоту (auto не анімується), потім згортаємо до 0
      panel.style.height = panel.getBoundingClientRect().height + 'px';
      void panel.offsetHeight; // примусове перерахування стилів
      panel.style.height = '0px';
    }
  }

  function updateToggleAllLabel() {
    var allOpen = items.every(function (item) {
      return item.classList.contains('is-open');
    });
    toggleAllBtn.textContent = allOpen ? 'Згорнути все' : 'Розгорнути все';
  }

  items.forEach(function (item) {
    var button = item.querySelector('.faq-question');
    var panel = item.querySelector('.faq-answer');

    button.addEventListener('click', function () {
      setOpen(item, !item.classList.contains('is-open'));
      updateToggleAllLabel();
    });

    // Після завершення відкриття повертаємо height: auto,
    // щоб вміст коректно підлаштовувався під розмір вікна
    panel.addEventListener('transitionend', function (e) {
      if (e.target !== panel || e.propertyName !== 'height') return;
      if (item.classList.contains('is-open')) {
        panel.style.height = 'auto';
      }
    });
  });

  toggleAllBtn.addEventListener('click', function () {
    var shouldOpen = !items.every(function (item) {
      return item.classList.contains('is-open');
    });
    items.forEach(function (item) { setOpen(item, shouldOpen); });
    updateToggleAllLabel();
  });

  // Якщо змінюється розмір вікна — відкриті панелі підлаштовуються автоматично
  window.addEventListener('resize', function () {
    items.forEach(function (item) {
      if (item.classList.contains('is-open')) {
        item.querySelector('.faq-answer').style.height = 'auto';
      }
    });
  });
})();




const STUDIO_DATA = {
  name: "Naimanka",
  waNumber: "77000000000", // Впиши свой или рабочий номер в формате 77...
  address: "11-ші көше, 23/1, Туркестан",
  gisUrl: "https://go.2gis.com/MLCk5"
};

const CATEGORIES = ["Все", "Ногтевой сервис", "Брови и ресницы", "Уход и образ"];

const SERVICES = [
  {
    id: "manicure",
    category: "Ногтевой сервис",
    title: "Маникюр + гель-лак",
    duration: 90,
    price: 6500,
    desc: "Комбинированный маникюр, выравнивание базой и стойкое покрытие."
  },
  {
    id: "pedicure",
    category: "Ногтевой сервис",
    title: "Смарт-педикюр + покрытие",
    duration: 90,
    price: 8500,
    desc: "Деликатная обработка стоп, пальчиков и глянцевое или нюд-покрытие."
  },
  {
    id: "extension",
    category: "Ногтевой сервис",
    title: "Наращивание ногтей",
    duration: 120,
    price: 9500,
    desc: "Моделирование формы и длины с естественной архитектурой."
  },
  {
    id: "brows",
    category: "Брови и ресницы",
    title: "Архитектура и окрашивание бровей",
    duration: 45,
    price: 4500,
    desc: "Подбор формы по чертам лица, коррекция и стойкий краситель."
  },
  {
    id: "lashes",
    category: "Брови и ресницы",
    title: "Ламинирование ресниц + ботокс",
    duration: 60,
    price: 7000,
    desc: "Красивый завиток, глубокий оттенок и питание ресниц."
  },
  {
    id: "styling",
    category: "Уход и образ",
    title: "Вечерний макияж и укладка",
    duration: 90,
    price: 12000,
    desc: "Стойкий образ на мероприятие, фотосессию или торжество."
  }
];

const SPECIALISTS = [
  {
    id: "aiym",
    initial: "А",
    name: "Айым Серикбаева",
    role: "Топ-мастер ногтевого сервиса",
    bio: "Опыт 4 года. Специализируется на чистом комбинированном маникюре, тонком укреплении и аккуратном нюде.",
    currentClients: 2,
    schedule: [
      { day: "Сегодня (Сб)", arrival: "09:30 – 20:00", clientsNow: "2 чел. (1 в кресле, 1 ждёт)", active: true },
      { day: "Воскресенье", arrival: "10:00 – 19:00", clientsNow: "Запись открыта", active: false },
      { day: "Понедельник", arrival: "09:30 – 20:00", clientsNow: "Запись открыта", active: false }
    ]
  },
  {
    id: "madina",
    initial: "М",
    name: "Мадина Касымова",
    role: "Бровист и ламимейкер",
    bio: "Опыт 3 года. Делает естественную архитектуру бровей, долговременную укладку и бережное ламинирование ресниц.",
    currentClients: 1,
    schedule: [
      { day: "Сегодня (Сб)", arrival: "10:00 – 20:30", clientsNow: "1 чел. (в работе)", active: true },
      { day: "Воскресенье", arrival: "Выходной", clientsNow: "—", active: false },
      { day: "Понедельник", arrival: "10:00 – 20:00", clientsNow: "Запись открыта", active: false }
    ]
  },
  {
    id: "zarina",
    initial: "З",
    name: "Зарина Нурланова",
    role: "Визажист-стилист и мастер педикюра",
    bio: "Опыт 5 лет. Собирает стойкие образы на выход и выполняет деликатный смарт-педикюр любой сложности.",
    currentClients: 1,
    schedule: [
      { day: "Сегодня (Сб)", arrival: "11:00 – 21:00", clientsNow: "1 чел. (ожидает в 15:30)", active: true },
      { day: "Воскресенье", arrival: "10:30 – 20:00", clientsNow: "Запись открыта", active: false },
      { day: "Понедельник", arrival: "11:00 – 21:00", clientsNow: "Запись открыта", active: false }
    ]
  }
];

const INITIAL_QUEUE = [
  { ticket: "№ 104", client: "Аружан К.", master: "Айым Серикбаева", service: "Маникюр + гель-лак", status: "В кресле", type: "active" },
  { ticket: "№ 105", client: "Диана Т.", master: "Мадина Касымова", service: "Ламинирование ресниц", status: "В работе", type: "active" },
  { ticket: "№ 106", client: "Сабина М.", master: "Айым Серикбаева", service: "Наращивание ногтей", status: "Ожидает (~25 мин)", type: "wait" },
  { ticket: "№ 107", client: "Камила Р.", master: "Зарина Нурланова", service: "Смарт-педикюр", status: "Ожидает (~35 мин)", type: "wait" }
];
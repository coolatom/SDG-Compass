import { useState, createContext, useContext, useEffect, useRef } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from "recharts";
import {
  Globe, Target, BarChart3, TrendingUp, TrendingDown, Minus,
  Users, Leaf, Heart, Sun, Moon, Menu, X, ChevronRight, ChevronLeft,
  Bell, Search, Settings, LogOut, BookOpen, Newspaper,
  Zap, GraduationCap, Briefcase, Building2, Shield, Scale, Wind,
  Check, ChevronDown, User, Lock, Mail, Eye, EyeOff,
  RefreshCw, Filter, Download, Star, Clock, ExternalLink, Database,
  Activity, Award, Flag, Droplets, TreePine, Fish, CheckCircle,
  AlertCircle, MapPin, Calendar, LayoutDashboard, Languages
} from "lucide-react";

// ─────────────────────────────────────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Outfit', sans-serif; overflow-x: hidden; }
  h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes slideRight { from { opacity:0; transform:translateX(-16px); } to { opacity:1; transform:translateX(0); } }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
  @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes scaleIn { from{opacity:0;transform:scale(.95)} to{opacity:1;transform:scale(1)} }
  .anim-fade-up { animation: fadeUp .45s cubic-bezier(.22,.68,0,1.2) both; }
  .anim-fade-in { animation: fadeIn .3s ease both; }
  .anim-slide-right { animation: slideRight .35s ease both; }
  .anim-scale-in { animation: scaleIn .3s ease both; }
  ::-webkit-scrollbar { width:5px; height:5px; }
  ::-webkit-scrollbar-track { background:transparent; }
  ::-webkit-scrollbar-thumb { background:#1e3a5a; border-radius:3px; }
  .sdg-btn { transition: all .2s cubic-bezier(.22,.68,0,1.2); }
  .sdg-btn:hover { transform:translateY(-2px); filter:brightness(1.12); }
  .sdg-btn:active { transform:translateY(0); }
  .card-hover { transition: all .2s ease; cursor:pointer; }
  .card-hover:hover { transform:translateY(-3px); }
  .sidebar-item { transition: all .18s ease; }
  .progress-fill { transition: width 1.2s cubic-bezier(.22,.68,0,1); }
  .nav-link { transition: all .18s ease; }
  input:focus, select:focus, textarea:focus { outline:none; }
  .dot-pulse { animation: pulse 1.6s ease-in-out infinite; }
  .spin-icon { animation: spin .8s linear infinite; }
  .theme-transition { transition: background-color .25s ease, color .25s ease, border-color .25s ease; }
`;

// ─────────────────────────────────────────────────────────────────────────────
// THEME TOKENS
// ─────────────────────────────────────────────────────────────────────────────
const TH = {
  dark: {
    bg: '#05101e', bgSecondary: '#07141f', bgCard: '#0c1c30', bgCardHover: '#102240',
    bgInput: '#0a1828', bgSidebar: '#040d1a', bgOverlay: 'rgba(4,13,26,.97)',
    text: '#c4d4ec', textBright: '#e8f2ff', textMuted: '#4e6a8a', textSidebar: '#7a9ab8',
    accent: '#06d6a0', accentDim: 'rgba(6,214,160,.12)', accentBlue: '#4da6ff',
    accentBlueDim: 'rgba(77,166,255,.12)', accentOrange: '#ffb347',
    border: '#132540', borderMid: '#1b3550',
    shadow: '0 4px 32px rgba(0,0,0,.5)', shadowSm: '0 2px 12px rgba(0,0,0,.35)',
    chartGrid: '#152840', chartText: '#4e6a8a',
    positive: '#06d6a0', negative: '#ff6b6b', neutral: '#ffb347',
    gradHero: 'linear-gradient(135deg,#050f1d 0%,#091a35 60%,#060e1f 100%)',
  },
  light: {
    bg: '#eef3fd', bgSecondary: '#e6edf9', bgCard: '#ffffff', bgCardHover: '#f5f9ff',
    bgInput: '#f8faff', bgSidebar: '#1b4850', bgOverlay: 'rgba(5,16,42,.95)',
    text: '#1c2e45', textBright: '#05102a', textMuted: '#6b84a3', textSidebar: '#ccffff',
    accent: '#06d6a0', accentDim: 'rgba(5,150,105,.1)', accentBlue: '#2563eb',
    accentBlueDim: 'rgba(37,99,235,.1)', accentOrange: '#d97706',
    border: '#059669', borderMid: '#c0d0e0',
    shadow: '0 4px 24px rgba(0,0,0,.1)', shadowSm: '0 2px 10px rgba(0,0,0,.08)',
    chartGrid: '#e8eef8', chartText: '#8ba3bf',
    positive: '#059669', negative: '#dc2626', neutral: '#d97706',
    gradHero: 'linear-gradient(135deg,#05102a 0%,#0e2050 60%,#081640 100%)',
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// TRANSLATIONS
// ─────────────────────────────────────────────────────────────────────────────
const TR = {
  en: {
    appName:"SDG Compass", tagline:"Navigating the World's Most Important Goals",
    mission:"Track real-time progress across all 17 Sustainable Development Goals — powered by data from 195 countries.",
    getStarted:"Get Started", learnMore:"Explore Goals", login:"Log In", register:"Register",
    email:"Email address", password:"Password", name:"Full name",
    welcomeBack:"Welcome back", createAccount:"Create account",
    noAccount:"Don't have an account?", hasAccount:"Already have an account?",
    dashboard:"Dashboard", reports:"Reports", news:"News Feed", settings:"Settings", logout:"Log Out",
    globalProgress:"Global SDG Progress", sdgsMonitored:"SDGs Monitored",
    countriesCovered:"Countries", dataPoints:"Data Points", indicators:"Indicators",
    selectSdg:"Select a Goal", clickCard:"Click any SDG card to explore detailed indicators and trends",
    trendAnalysis:"Trend Analysis", keyIndicators:"Key Indicators",
    allGoals:"All 17 Goals", progressLabel:"Progress", on_track:"On Track",
    theme:"Theme", language:"Language", profile:"Profile", preferences:"Preferences",
    save:"Save Changes", darkMode:"Dark Mode", lightMode:"Light Mode",
    searchNews:"Search news…", filterBy:"Filter", allTopics:"All Topics",
    readMore:"Read More", publishedOn:"Published",
    target2030:"2030 Target", currentValue:"Current Value", change:"Change",
    topCountries:"Top Performing Countries", accountSettings:"Account Settings",
    notificationsLabel:"Notifications", notifDesc:"Receive alerts on key SDG developments",
    apiStatus:"API Status", connected:"Connected", lastUpdated:"Last updated",
    emailLabel:"Email Address", nameLabel:"Display Name",
    langPref:"Language", themePref:"Theme", saveSuccess:"✓ Settings saved",
    unit:"Unit", indicator:"Indicator", value:"Value", globalAvg:"Global Average",
    hero_countries:"Countries", hero_sdgs:"SDGs", hero_indicators:"Indicators", hero_data:"Data Points",
    latestNews:"Latest News", source:"Source", minRead:"min read",
    regional:"Regional View", world:"Global",
    sdgProgress:"SDG Progress Overview", topGoals:"Leading Goals", bottomGoals:"Needs Attention",
    dataSource:"Data Sources", apiConnectors:"API Connectors", status:"Status",
    signIn:"Sign in to your account", joinUs:"Join the global SDG community",
    passwordConfirm:"Confirm password", passwordMismatch:"Passwords do not match",
    loginSuccess:"Welcome back!", registerSuccess:"Account created!",
    demoHint:"Demo: any email & password",
    overview:"Overview", detailView:"Detail View",
  },
  uk: {
    appName:"SDG Compass", tagline:"Навігація по Найважливіших Цілях Світу",
    mission:"Відстежуйте прогрес по всіх 17 Цілях Сталого Розвитку — дані з 195 країн у реальному часі.",
    getStarted:"Почати", learnMore:"Переглянути цілі", login:"Увійти", register:"Зареєструватись",
    email:"Електронна пошта", password:"Пароль", name:"Повне ім'я",
    welcomeBack:"З поверненням", createAccount:"Створити акаунт",
    noAccount:"Ще немає акаунту?", hasAccount:"Вже є акаунт?",
    dashboard:"Панель", reports:"Звіти", news:"Новини", settings:"Налаштування", logout:"Вийти",
    globalProgress:"Глобальний прогрес ЦСР", sdgsMonitored:"ЦСР під наглядом",
    countriesCovered:"Країни", dataPoints:"Точки даних", indicators:"Показники",
    selectSdg:"Оберіть ціль", clickCard:"Натисніть на карту ЦСР для перегляду показників",
    trendAnalysis:"Аналіз тенденцій", keyIndicators:"Ключові показники",
    allGoals:"Всі 17 Цілей", progressLabel:"Прогрес", on_track:"На шляху",
    theme:"Тема", language:"Мова", profile:"Профіль", preferences:"Налаштування",
    save:"Зберегти", darkMode:"Темна тема", lightMode:"Світла тема",
    searchNews:"Пошук новин…", filterBy:"Фільтр", allTopics:"Всі теми",
    readMore:"Читати далі", publishedOn:"Опубліковано",
    target2030:"Ціль 2030", currentValue:"Поточне значення", change:"Зміна",
    topCountries:"Країни-лідери", accountSettings:"Налаштування акаунту",
    notificationsLabel:"Сповіщення", notifDesc:"Отримувати сповіщення про оновлення ЦСР",
    apiStatus:"Статус API", connected:"Підключено", lastUpdated:"Останнє оновлення",
    emailLabel:"Електронна адреса", nameLabel:"Ім'я", langPref:"Мова", themePref:"Тема",
    saveSuccess:"✓ Збережено", unit:"Одиниця", indicator:"Показник", value:"Значення", globalAvg:"Глобальне середнє",
    hero_countries:"Країни", hero_sdgs:"ЦСР", hero_indicators:"Показники", hero_data:"Точки даних",
    latestNews:"Останні новини", source:"Джерело", minRead:"хв читання",
    regional:"Регіональний вигляд", world:"Глобально",
    sdgProgress:"Огляд прогресу ЦСР", topGoals:"Цілі-лідери", bottomGoals:"Потребує уваги",
    dataSource:"Джерела даних", apiConnectors:"API конектори", status:"Статус",
    signIn:"Увійдіть до акаунту", joinUs:"Приєднайтесь до спільноти ЦСР",
    passwordConfirm:"Підтвердіть пароль", passwordMismatch:"Паролі не збігаються",
    loginSuccess:"Ласкаво просимо!", registerSuccess:"Акаунт створено!",
    demoHint:"Демо: будь-який email і пароль",
    overview:"Огляд", detailView:"Деталі",
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// SDG DATA
// ─────────────────────────────────────────────────────────────────────────────
const SDG_GOALS = [
  { id:1, color:"#E5243B", icon:Users, progress:62, trend:"up",
    title:{en:"No Poverty",uk:"Подолання бідності"},
    target:{en:"End poverty in all its forms everywhere",uk:"Покінчити з бідністю в усіх її формах скрізь"},
    indicators:[
      {name:{en:"Poverty Rate",uk:"Рівень бідності"},value:9.2,unit:"%",trend:"down",change:-1.3,target2030:0},
      {name:{en:"Extreme Poverty",uk:"Крайня бідність"},value:670,unit:"M",trend:"down",change:-28,target2030:0},
      {name:{en:"Social Protection",uk:"Соціальний захист"},value:46.9,unit:"%",trend:"up",change:2.1,target2030:100},
    ],
    trendData:[{y:"19",v:10.8},{y:"20",v:11.3},{y:"21",v:10.1},{y:"22",v:9.5},{y:"23",v:9.2},{y:"24",v:8.8}],
  },
  { id:2, color:"#DDA63A", icon:Leaf, progress:38, trend:"down",
    title:{en:"Zero Hunger",uk:"Нульовий голод"},
    target:{en:"End hunger, achieve food security and improved nutrition",uk:"Подолати голод, забезпечити продовольчу безпеку"},
    indicators:[
      {name:{en:"Undernourishment",uk:"Недоїдання"},value:9.2,unit:"%",trend:"up",change:+0.3,target2030:0},
      {name:{en:"Child Stunting",uk:"Затримка росту дітей"},value:22.3,unit:"%",trend:"down",change:-1.8,target2030:0},
      {name:{en:"Food Loss Index",uk:"Індекс втрат їжі"},value:13.8,unit:"%",trend:"stable",change:0,target2030:0},
    ],
    trendData:[{y:"19",v:8.0},{y:"20",v:9.3},{y:"21",v:9.8},{y:"22",v:9.5},{y:"23",v:9.2},{y:"24",v:9.2}],
  },
  { id:3, color:"#4C9F38", icon:Heart, progress:71, trend:"up",
    title:{en:"Good Health & Well-being",uk:"Міцне здоров'я"},
    target:{en:"Ensure healthy lives and promote well-being for all",uk:"Забезпечити здорове життя та добробут для всіх"},
    indicators:[
      {name:{en:"Life Expectancy",uk:"Очікувана тривалість життя"},value:72.8,unit:"yrs",trend:"up",change:+0.4,target2030:80},
      {name:{en:"Under-5 Mortality",uk:"Смертність до 5 років"},value:37.1,unit:"‰",trend:"down",change:-2.1,target2030:25},
      {name:{en:"UHC Index",uk:"Індекс УОЗ"},value:68,unit:"/100",trend:"up",change:+1.5,target2030:100},
    ],
    trendData:[{y:"19",v:70.6},{y:"20",v:70.1},{y:"21",v:71.4},{y:"22",v:72.1},{y:"23",v:72.8},{y:"24",v:73.2}],
  },
  { id:4, color:"#C5192D", icon:GraduationCap, progress:67, trend:"up",
    title:{en:"Quality Education",uk:"Якісна освіта"},
    target:{en:"Ensure inclusive and equitable quality education for all",uk:"Забезпечити якісну освіту для всіх"},
    indicators:[
      {name:{en:"Literacy Rate",uk:"Грамотність"},value:86.3,unit:"%",trend:"up",change:+1.2,target2030:100},
      {name:{en:"Primary Completion",uk:"Завершення початкової школи"},value:84.7,unit:"%",trend:"up",change:+2.3,target2030:100},
      {name:{en:"Out-of-School",uk:"Поза школою"},value:244,unit:"M",trend:"down",change:-12.7,target2030:0},
    ],
    trendData:[{y:"19",v:83.0},{y:"20",v:80.1},{y:"21",v:82.4},{y:"22",v:84.0},{y:"23",v:84.7},{y:"24",v:85.3}],
  },
  { id:5, color:"#FF3A21", icon:Scale, progress:55, trend:"up",
    title:{en:"Gender Equality",uk:"Гендерна рівність"},
    target:{en:"Achieve gender equality and empower all women and girls",uk:"Досягти гендерної рівності та розширення прав жінок"},
    indicators:[
      {name:{en:"Women in Parliament",uk:"Жінки в парламенті"},value:26.5,unit:"%",trend:"up",change:+1.3,target2030:50},
      {name:{en:"Gender Pay Gap",uk:"Гендерний розрив в оплаті"},value:18.4,unit:"%",trend:"down",change:-0.8,target2030:0},
      {name:{en:"Female Education",uk:"Освіта жінок"},value:89.2,unit:"%",trend:"up",change:+1.5,target2030:100},
    ],
    trendData:[{y:"19",v:24.0},{y:"20",v:24.9},{y:"21",v:25.6},{y:"22",v:26.1},{y:"23",v:26.5},{y:"24",v:27.1}],
  },
  { id:6, color:"#26BDE2", icon:Droplets, progress:72, trend:"up",
    title:{en:"Clean Water & Sanitation",uk:"Чиста вода та санітарія"},
    target:{en:"Ensure availability and sustainable management of water",uk:"Забезпечити доступ до чистої води та санітарних умов"},
    indicators:[
      {name:{en:"Water Access",uk:"Доступ до води"},value:74.1,unit:"%",trend:"up",change:+1.8,target2030:100},
      {name:{en:"Sanitation Access",uk:"Санітарія"},value:57.2,unit:"%",trend:"up",change:+2.1,target2030:100},
      {name:{en:"Water Stress",uk:"Водний стрес"},value:18.4,unit:"%",trend:"stable",change:0,target2030:0},
    ],
    trendData:[{y:"19",v:71.0},{y:"20",v:71.5},{y:"21",v:72.3},{y:"22",v:73.1},{y:"23",v:74.1},{y:"24",v:75.0}],
  },
  { id:7, color:"#FCC30B", icon:Zap, progress:68, trend:"up",
    title:{en:"Affordable & Clean Energy",uk:"Доступна та чиста енергія"},
    target:{en:"Ensure access to affordable, reliable, sustainable modern energy",uk:"Забезпечити доступ до надійної сталої сучасної енергії"},
    indicators:[
      {name:{en:"Electricity Access",uk:"Доступ до електрики"},value:89.2,unit:"%",trend:"up",change:+3.2,target2030:100},
      {name:{en:"Renewables Share",uk:"Частка ВДЕ"},value:28.4,unit:"%",trend:"up",change:+2.1,target2030:65},
      {name:{en:"Energy Intensity",uk:"Енергоємність"},value:4.8,unit:"MJ/$",trend:"down",change:-0.7,target2030:2.5},
    ],
    trendData:[{y:"19",v:63.0},{y:"20",v:64.5},{y:"21",v:65.8},{y:"22",v:67.0},{y:"23",v:68.2},{y:"24",v:69.5}],
  },
  { id:8, color:"#A21942", icon:Briefcase, progress:60, trend:"stable",
    title:{en:"Decent Work & Economic Growth",uk:"Гідна праця та економічне зростання"},
    target:{en:"Promote sustained, inclusive and sustainable economic growth",uk:"Сприяти сталому економічному зростанню"},
    indicators:[
      {name:{en:"GDP Growth",uk:"Зростання ВВП"},value:3.2,unit:"%",trend:"up",change:+0.8,target2030:7},
      {name:{en:"Unemployment",uk:"Безробіття"},value:5.7,unit:"%",trend:"down",change:-0.4,target2030:3},
      {name:{en:"Labor Productivity",uk:"Продуктивність праці"},value:2.1,unit:"%",trend:"up",change:+0.6,target2030:4},
    ],
    trendData:[{y:"19",v:62.0},{y:"20",v:55.0},{y:"21",v:58.0},{y:"22",v:60.0},{y:"23",v:60.5},{y:"24",v:61.2}],
  },
  { id:9, color:"#FD6925", icon:Building2, progress:56, trend:"up",
    title:{en:"Industry, Innovation & Infrastructure",uk:"Промисловість, інновації та інфраструктура"},
    target:{en:"Build resilient infrastructure and foster sustainable industrialization",uk:"Будувати надійну інфраструктуру та сприяти індустріалізації"},
    indicators:[
      {name:{en:"R&D Spending",uk:"Витрати на НДДКР"},value:2.4,unit:"% GDP",trend:"up",change:+0.1,target2030:3},
      {name:{en:"Internet Access",uk:"Доступ до Інтернету"},value:63.1,unit:"%",trend:"up",change:+3.5,target2030:100},
      {name:{en:"CO2 Intensity",uk:"Інтенсивність CO₂"},value:0.28,unit:"kg/$",trend:"down",change:-0.02,target2030:0.1},
    ],
    trendData:[{y:"19",v:52.0},{y:"20",v:53.5},{y:"21",v:54.0},{y:"22",v:55.2},{y:"23",v:56.0},{y:"24",v:57.1}],
  },
  { id:10, color:"#DD1367", icon:Users, progress:41, trend:"down",
    title:{en:"Reduced Inequalities",uk:"Скорочення нерівності"},
    target:{en:"Reduce inequality within and among countries",uk:"Скоротити нерівність всередині та між країнами"},
    indicators:[
      {name:{en:"Gini Coefficient",uk:"Коефіцієнт Джині"},value:38.7,unit:"",trend:"up",change:+0.3,target2030:30},
      {name:{en:"Income Share (Bottom 40%)",uk:"Частка доходу (40%)"},value:14.2,unit:"%",trend:"down",change:-0.2,target2030:20},
      {name:{en:"Remittances",uk:"Грошові перекази"},value:794,unit:"$B",trend:"up",change:+45,target2030:1000},
    ],
    trendData:[{y:"19",v:43.0},{y:"20",v:42.0},{y:"21",v:41.5},{y:"22",v:41.0},{y:"23",v:41.0},{y:"24",v:40.8}],
  },
  { id:11, color:"#FD9D24", icon:Building2, progress:63, trend:"up",
    title:{en:"Sustainable Cities & Communities",uk:"Сталі міста та спільноти"},
    target:{en:"Make cities and settlements inclusive, safe and sustainable",uk:"Зробити міста безпечними та сталими"},
    indicators:[
      {name:{en:"Urban Population",uk:"Міське населення"},value:56.9,unit:"%",trend:"up",change:+1.1,target2030:70},
      {name:{en:"Slum Dwellers",uk:"Мешканці нетрів"},value:24.1,unit:"%",trend:"down",change:-0.5,target2030:0},
      {name:{en:"Air Quality Index",uk:"Якість повітря"},value:52.1,unit:"AQI",trend:"up",change:-2.4,target2030:25},
    ],
    trendData:[{y:"19",v:60.0},{y:"20",v:61.0},{y:"21",v:61.8},{y:"22",v:62.5},{y:"23",v:63.0},{y:"24",v:64.1}],
  },
  { id:12, color:"#BF8B2E", icon:RefreshCw, progress:39, trend:"down",
    title:{en:"Responsible Consumption & Production",uk:"Відповідальне споживання та виробництво"},
    target:{en:"Ensure sustainable consumption and production patterns",uk:"Забезпечити сталі моделі споживання та виробництва"},
    indicators:[
      {name:{en:"Material Footprint",uk:"Матеріальний слід"},value:12.2,unit:"t/cap",trend:"up",change:+0.3,target2030:8},
      {name:{en:"Food Waste",uk:"Харчові відходи"},value:931,unit:"Mt",trend:"stable",change:0,target2030:0},
      {name:{en:"Fossil Fuel Subsidies",uk:"Субсидії викопному паливу"},value:5.9,unit:"$T",trend:"up",change:+1.2,target2030:0},
    ],
    trendData:[{y:"19",v:42.0},{y:"20",v:41.0},{y:"21",v:40.5},{y:"22",v:39.8},{y:"23",v:39.0},{y:"24",v:38.5}],
  },
  { id:13, color:"#3F7E44", icon:Wind, progress:35, trend:"down",
    title:{en:"Climate Action",uk:"Боротьба зі зміною клімату"},
    target:{en:"Take urgent action to combat climate change and its impacts",uk:"Вжити термінових заходів щодо зміни клімату"},
    indicators:[
      {name:{en:"CO₂ per Capita",uk:"CO₂ на душу населення"},value:4.6,unit:"t",trend:"down",change:-0.3,target2030:2},
      {name:{en:"Temperature Anomaly",uk:"Аномалія температури"},value:1.2,unit:"°C",trend:"up",change:+0.05,target2030:1.5},
      {name:{en:"Climate Finance",uk:"Кліматичне фінансування"},value:632,unit:"$B",trend:"up",change:+82,target2030:1000},
    ],
    trendData:[{y:"19",v:38.0},{y:"20",v:39.0},{y:"21",v:37.5},{y:"22",v:36.0},{y:"23",v:35.0},{y:"24",v:34.2}],
  },
  { id:14, color:"#0A97D9", icon:Fish, progress:43, trend:"down",
    title:{en:"Life Below Water",uk:"Збереження водних ресурсів"},
    target:{en:"Conserve and sustainably use the oceans and marine resources",uk:"Зберегти та раціонально використовувати моря та ресурси"},
    indicators:[
      {name:{en:"Marine Protected Areas",uk:"Морські охоронні зони"},value:8.1,unit:"%",trend:"up",change:+0.9,target2030:30},
      {name:{en:"Ocean Acidification",uk:"Закислення океану"},value:8.08,unit:"pH",trend:"down",change:-0.002,target2030:8.2},
      {name:{en:"Overfished Stocks",uk:"Виснажені запаси риби"},value:35.4,unit:"%",trend:"up",change:+1.2,target2030:0},
    ],
    trendData:[{y:"19",v:45.0},{y:"20",v:44.5},{y:"21",v:44.0},{y:"22",v:43.5},{y:"23",v:43.0},{y:"24",v:42.8}],
  },
  { id:15, color:"#56C02B", icon:TreePine, progress:47, trend:"down",
    title:{en:"Life on Land",uk:"Збереження наземних екосистем"},
    target:{en:"Protect, restore and promote sustainable use of terrestrial ecosystems",uk:"Захищати та відновлювати наземні екосистеми"},
    indicators:[
      {name:{en:"Forest Coverage",uk:"Лісистість"},value:31.2,unit:"%",trend:"stable",change:0.1,target2030:35},
      {name:{en:"Species Red List",uk:"Червоний список видів"},value:28,unit:"%",trend:"up",change:+1.5,target2030:0},
      {name:{en:"Protected Land",uk:"Охоронювані землі"},value:15.3,unit:"%",trend:"up",change:+0.8,target2030:30},
    ],
    trendData:[{y:"19",v:49.0},{y:"20",v:48.5},{y:"21",v:48.0},{y:"22",v:47.5},{y:"23",v:47.0},{y:"24",v:46.8}],
  },
  { id:16, color:"#00689D", icon:Shield, progress:52, trend:"stable",
    title:{en:"Peace, Justice & Strong Institutions",uk:"Мир, справедливість та сильні інституції"},
    target:{en:"Promote peaceful and inclusive societies and effective institutions",uk:"Сприяти мирним та інклюзивним суспільствам"},
    indicators:[
      {name:{en:"Homicide Rate",uk:"Рівень вбивств"},value:5.8,unit:"/100k",trend:"down",change:-0.2,target2030:1},
      {name:{en:"Rule of Law Index",uk:"Верховенство права"},value:0.55,unit:"/1",trend:"stable",change:0,target2030:0.8},
      {name:{en:"Corruption Index",uk:"Індекс корупції"},value:43,unit:"/100",trend:"up",change:+0.5,target2030:80},
    ],
    trendData:[{y:"19",v:52.0},{y:"20",v:51.5},{y:"21",v:51.8},{y:"22",v:52.0},{y:"23",v:52.2},{y:"24",v:52.5}],
  },
  { id:17, color:"#19486A", icon:Globe, progress:58, trend:"up",
    title:{en:"Partnerships for the Goals",uk:"Партнерство заради цілей"},
    target:{en:"Strengthen the means of implementation and global partnership",uk:"Зміцнити засоби реалізації та глобальне партнерство"},
    indicators:[
      {name:{en:"ODA (% GNI)",uk:"ОДР (% ВНД)"},value:0.32,unit:"%",trend:"up",change:+0.02,target2030:0.7},
      {name:{en:"Debt Sustainability",uk:"Борговий тягар"},value:38.1,unit:"% GDP",trend:"stable",change:+0.5,target2030:30},
      {name:{en:"Internet Users",uk:"Інтернет-користувачі"},value:63.1,unit:"%",trend:"up",change:+3.5,target2030:100},
    ],
    trendData:[{y:"19",v:55.0},{y:"20",v:54.0},{y:"21",v:55.5},{y:"22",v:57.0},{y:"23",v:58.0},{y:"24",v:59.0}],
  },
];

const NEWS_DATA = [
  { id:1, sdgs:[7,13], title:"Record Renewable Energy Investment Hits $1.8T in 2025",
    summary:"Global clean energy investment reached a historic high last year, led by solar and wind expansion across Asia and Europe. The surge reflects growing government commitments to net-zero targets.",
    date:"Mar 22, 2026", source:"IEA Report", readTime:4, tag:"Energy" },
  { id:2, sdgs:[3], title:"WHO Reports 2.5 Billion More People with Health Coverage Since 2015",
    summary:"Universal Health Coverage has expanded dramatically, with the Asia-Pacific region showing the strongest gains. However, sub-Saharan Africa still faces significant challenges in primary care access.",
    date:"Mar 20, 2026", source:"WHO", readTime:3, tag:"Health" },
  { id:3, sdgs:[13,14,15], title:"IPCC: Immediate Action Required to Limit 1.5°C Warming",
    summary:"The latest Intergovernmental Panel on Climate Change synthesis report warns that current national pledges remain insufficient to meet Paris Agreement targets, calling for accelerated emissions cuts by 2030.",
    date:"Mar 18, 2026", source:"IPCC", readTime:6, tag:"Climate" },
  { id:4, sdgs:[1,10], title:"World Bank: Extreme Poverty Rises Slightly Due to Conflict Zones",
    summary:"For the second year, extreme poverty increased marginally in conflict-affected regions despite overall global progress. The bank calls for targeted humanitarian investment in fragile states.",
    date:"Mar 15, 2026", source:"World Bank", readTime:4, tag:"Poverty" },
  { id:5, sdgs:[4], title:"UNESCO: 244 Million Children Still Out of School Globally",
    summary:"Despite decade-long progress, a new UNESCO report highlights persistent barriers including gender discrimination, poverty and conflict preventing children — especially girls — from accessing education.",
    date:"Mar 12, 2026", source:"UNESCO", readTime:5, tag:"Education" },
  { id:6, sdgs:[6,11], title:"UN-Water: Half of World's Population to Face Water Stress by 2030",
    summary:"A new UN-Water analysis projects that climate change combined with population growth will push water scarcity to crisis levels in over 40 countries without urgent conservation and infrastructure investments.",
    date:"Mar 10, 2026", source:"UN-Water", readTime:4, tag:"Water" },
  { id:7, sdgs:[8,9], title:"Digital Economy Adds $15T to Global GDP Since 2015",
    summary:"The OECD's latest report shows that digital transformation has been the biggest driver of economic growth this decade, though disparities between developed and developing nations remain stark.",
    date:"Mar 8, 2026", source:"OECD", readTime:3, tag:"Economy" },
  { id:8, sdgs:[16,17], title:"G20 Summit Pledges $100B Annual Fund for SDG Implementation",
    summary:"World leaders at the Nairobi G20 summit agreed to a new multilateral financing mechanism specifically targeting developing nations' SDG implementation, marking the largest such commitment since 2015.",
    date:"Mar 5, 2026", source:"G20 Secretariat", readTime:5, tag:"Partnership" },
];

const COUNTRIES = [
  { name:"Finland", score:86.8, flag:"🇫🇮", trend:"up", region:"Europe" },
  { name:"Sweden", score:86.0, flag:"🇸🇪", trend:"stable", region:"Europe" },
  { name:"Denmark", score:85.6, flag:"🇩🇰", trend:"up", region:"Europe" },
  { name:"Germany", score:83.2, flag:"🇩🇪", trend:"up", region:"Europe" },
  { name:"Japan", score:82.1, flag:"🇯🇵", trend:"up", region:"Asia" },
  { name:"Ukraine", score:74.3, flag:"🇺🇦", trend:"stable", region:"Europe" },
  { name:"Brazil", score:68.4, flag:"🇧🇷", trend:"up", region:"Americas" },
  { name:"India", score:63.5, flag:"🇮🇳", trend:"up", region:"Asia" },
];

const API_CONNECTORS = [
  { name:"World Bank API", status:"connected", coverage:"All 195 countries", updated:"2 hrs ago" },
  { name:"UN SDG Indicators API", status:"connected", coverage:"17 Goals / 232 indicators", updated:"1 hr ago" },
  { name:"IEA Energy Data API", status:"connected", coverage:"SDG 7 specialist", updated:"6 hrs ago" },
  { name:"FAO Food Security API", status:"connected", coverage:"SDG 2 specialist", updated:"3 hrs ago" },
  { name:"WHO Health Data API", status:"connected", coverage:"SDG 3 specialist", updated:"4 hrs ago" },
  { name:"OECD Statistics API", status:"connecting", coverage:"OECD member states", updated:"Syncing..." },
];

// ─────────────────────────────────────────────────────────────────────────────
// CONTEXT
// ─────────────────────────────────────────────────────────────────────────────
const AppCtx = createContext(null);
const useApp = () => useContext(AppCtx);

// ─────────────────────────────────────────────────────────────────────────────
// UTILITY COMPONENTS
// ─────────────────────────────────────────────────────────────────────────────
const TrendIcon = ({ trend, size=14 }) => {
  if (trend === "up") return <TrendingUp size={size} style={{ color:"#06d6a0" }} />;
  if (trend === "down") return <TrendingDown size={size} style={{ color:"#ff6b6b" }} />;
  return <Minus size={size} style={{ color:"#ffb347" }} />;
};

const Badge = ({ children, color }) => (
  <span style={{
    background: color + "22", color, border: `1px solid ${color}44`,
    borderRadius:4, fontSize:11, fontWeight:600, padding:"2px 7px",
    fontFamily:"'Outfit',sans-serif", letterSpacing:".3px"
  }}>{children}</span>
);

const ProgressBar = ({ value, color="#06d6a0", height=6, animated=true }) => (
  <div style={{ background:"rgba(255,255,255,.08)", borderRadius:height, overflow:"hidden", height }}>
    <div className={animated ? "progress-fill" : ""} style={{
      width:`${Math.min(value,100)}%`, height, background:color,
      borderRadius:height, boxShadow:`0 0 8px ${color}66`
    }} />
  </div>
);

const StatCard = ({ icon:Icon, label, value, accent }) => {
  const { th } = useApp();
  return (
    <div className="theme-transition" style={{
      background:th.bgCard, border:`1px solid ${th.border}`,
      borderRadius:12, padding:"20px 22px", display:"flex",
      alignItems:"center", gap:16, boxShadow:th.shadowSm
    }}>
      <div style={{ background:accent+"18", borderRadius:10, padding:12 }}>
        <Icon size={22} style={{ color:accent }} />
      </div>
      <div>
        <div style={{ fontSize:24, fontWeight:600, fontFamily:"'Syne',sans-serif",
          color:th.textBright, lineHeight:1.1 }}>{value}</div>
        <div style={{ fontSize:12.5, color:th.textMuted, marginTop:3 }}>{label}</div>
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  const { th } = useApp();
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background:th.bgCard, border:`1px solid ${th.border}`,
      borderRadius:8, padding:"10px 14px", boxShadow:th.shadow }}>
      <div style={{ color:th.textMuted, fontSize:12, marginBottom:4 }}>{label}</div>
      {payload.map((p,i) => (
        <div key={i} style={{ color:p.color || th.accent, fontWeight:600, fontSize:14 }}>
          {p.value}{p.unit || ""}
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// WELCOME PAGE
// ─────────────────────────────────────────────────────────────────────────────
function WelcomePage() {
  const { t, th, setPage, lang } = useApp();
  const stats = [
    { n:"195+", l:t.hero_countries }, { n:"17", l:t.hero_sdgs },
    { n:"230+", l:t.hero_indicators }, { n:"2.4M+", l:t.hero_data }
  ];

  return (
    <div style={{ minHeight:"100vh", background:th.bg, fontFamily:"'Outfit',sans-serif" }}>
      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100,
        background: "rgba(5,16,30,.85)", backdropFilter:"blur(16px)",
        borderBottom:`1px solid ${th.border}`, padding:"0 40px" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex",
          alignItems:"center", justifyContent:"space-between", height:64 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:32, height:32, borderRadius:8, background:th.accent,
              display:"flex", alignItems:"center", justifyContent:"center" }}>
              <Globe size={18} color="#fff" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:600,
              fontSize:18, color:th.textBright }}>{t.appName}</span>
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button onClick={() => setPage("auth-login")} className="sdg-btn"
              style={{ background:"transparent", border:`1px solid ${th.border}`,
                color:th.text, borderRadius:8, padding:"8px 20px",
                cursor:"pointer", fontSize:14, fontFamily:"'Outfit',sans-serif" }}>
              {t.login}
            </button>
            <button onClick={() => setPage("auth-register")} className="sdg-btn"
              style={{ background:th.accent, border:"none", color:"#fff",
                borderRadius:8, padding:"8px 20px", cursor:"pointer",
                fontSize:14, fontWeight:600, fontFamily:"'Outfit',sans-serif" }}>
              {t.register}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div style={{ background:th.gradHero, paddingTop:140, paddingBottom:100,
        position:"relative", overflow:"hidden" }}>
        {/* decorative grid lines */}
        <div style={{ position:"absolute", inset:0, opacity:.04,
          backgroundImage:"linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize:"60px 60px", pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:"20%", right:"10%", width:400, height:400,
          borderRadius:"50%", background:`radial-gradient(circle,${th.accent}18 0%,transparent 70%)`,
          pointerEvents:"none" }} />
        <div style={{ maxWidth:900, margin:"0 auto", padding:"0 40px", textAlign:"center" }}>
          <div className="anim-fade-up" style={{ display:"inline-flex", alignItems:"center",
            gap:8, background:"rgba(6,214,160,.12)", border:"1px solid rgba(6,214,160,.3)",
            borderRadius:20, padding:"6px 16px", marginBottom:28 }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:th.accent }} />
            <span style={{ color:th.accent, fontSize:13, fontWeight:600 }}>
              {lang === "uk" ? "Глобальний моніторинг даних ЦСР" : "Global SDG Data Monitor"}
            </span>
          </div>
          <h1 className="anim-fade-up" style={{ fontFamily:"'Syne',sans-serif",
            fontSize:"clamp(36px,6vw,72px)", fontWeight:600, color:"#e8f2ff",
            lineHeight:1.1, marginBottom:24, animationDelay:".05s" }}>
            {t.tagline}
          </h1>
          <p className="anim-fade-up" style={{ fontSize:18, color:"#7a9ab8",
            maxWidth:600, margin:"0 auto 40px", lineHeight:1.7, animationDelay:".1s" }}>
            {t.mission}
          </p>
          <div className="anim-fade-up" style={{ display:"flex", gap:14,
            justifyContent:"center", flexWrap:"wrap", animationDelay:".15s" }}>
            <button onClick={() => setPage("auth-register")} className="sdg-btn"
              style={{ background:th.accent, color:"#fff", border:"none",
                borderRadius:10, padding:"14px 32px", fontSize:16, fontWeight:600,
                cursor:"pointer", fontFamily:"'Outfit',sans-serif",
                boxShadow:`0 0 24px ${th.accent}44`, display:"flex", alignItems:"center", gap:8 }}>
              {t.getStarted} <Globe size={16} />
            </button>
            <button onClick={() => document.getElementById("sdg-grid").scrollIntoView({behavior:"smooth"})}
              className="sdg-btn"
              style={{ background:"rgba(255,255,255,.06)", color:"#c4d4ec",
                border:"1px solid rgba(255,255,255,.12)", borderRadius:10,
                padding:"14px 32px", fontSize:16, cursor:"pointer", fontFamily:"'Outfit',sans-serif" }}>
              {t.learnMore}
            </button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background:th.bgSecondary, padding:"40px 0",
        borderTop:`1px solid ${th.border}`, borderBottom:`1px solid ${th.border}` }}>
        <div style={{ maxWidth:1000, margin:"0 auto", padding:"0 40px",
          display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:0 }}>
          {stats.map((s,i) => (
            <div key={i} style={{ textAlign:"center", padding:"20px 16px",
              borderRight: i < stats.length-1 ? `1px solid ${th.border}` : "none" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:36, fontWeight:600,
                color:th.accent, lineHeight:1 }}>{s.n}</div>
              <div style={{ color:th.textMuted, fontSize:13, marginTop:6 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SDG GRID */}
      <div id="sdg-grid" style={{ maxWidth:1200, margin:"0 auto", padding:"80px 40px" }}>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:32, fontWeight:600,
          color:th.textBright, marginBottom:12, textAlign:"center" }}>{t.allGoals}</h2>
        <p style={{ color:th.textMuted, textAlign:"center", marginBottom:48, fontSize:15 }}>
          {lang === "uk" ? "Відстежуйте прогрес по всіх 17 Цілях Сталого Розвитку ООН" : "Track progress across all 17 United Nations Sustainable Development Goals"}
        </p>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(140px,1fr))", gap:12 }}>
          {SDG_GOALS.map((g, idx) => (
            <div key={g.id} className="card-hover anim-fade-up"
              style={{ background:th.bgCard, border:`1px solid ${th.border}`,
                borderRadius:12, padding:"16px 12px", textAlign:"center",
                animationDelay:`${idx * 0.03}s`, borderTop:`3px solid ${g.color}` }}>
              <div style={{ width:36, height:36, borderRadius:8, background:g.color,
                display:"flex", alignItems:"center", justifyContent:"center",
                margin:"0 auto 10px" }}>
                <g.icon size={18} color="#fff" />
              </div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:600,
                color:th.textMuted, marginBottom:4 }}>SDG {g.id}</div>
              <div style={{ fontSize:12, color:th.text, fontWeight:500, lineHeight:1.3,
                marginBottom:10, minHeight:30 }}>{g.title[lang]}</div>
              <ProgressBar value={g.progress} color={g.color} height={4} animated={false} />
              <div style={{ fontSize:11, color:g.color, fontWeight:600, marginTop:5 }}>
                {g.progress}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background:th.gradHero, padding:"80px 40px", textAlign:"center",
        borderTop:`1px solid ${th.border}` }}>
        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:36, fontWeight:600,
          color:"#e8f2ff", marginBottom:16 }}>
          {lang === "uk" ? "Готові розпочати?" : "Ready to explore the data?"}
        </h2>
        <p style={{ color:"#7a9ab8", marginBottom:32, fontSize:16 }}>
          {lang === "uk" ? "Отримайте повний доступ до показників ЦСР та аналітики" : "Get full access to SDG indicators, trends, and regional analytics"}
        </p>
        <button onClick={() => setPage("auth-register")} className="sdg-btn"
          style={{ background:th.accent, color:"#fff", border:"none",
            borderRadius:10, padding:"14px 40px", fontSize:16, fontWeight:600,
            cursor:"pointer", fontFamily:"'Outfit',sans-serif",
            boxShadow:`0 0 28px ${th.accent}44` }}>
          {t.createAccount} →
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// AUTH PAGE
// ─────────────────────────────────────────────────────────────────────────────
function AuthPage() {
  const { t, th, setPage, setUser, lang, toggleLang } = useApp();
  const isLogin = !window._sdgRegMode;
  const [mode, setMode] = useState(isLogin ? "login" : "register");
  const [form, setForm] = useState({ name:"", email:"", password:"", confirm:"" });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async () => {
    setError(""); setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    if (mode === "register" && form.password !== form.confirm) {
      setError(t.passwordMismatch); setLoading(false); return;
    }
    if (!form.email || !form.password) { setError("Please fill all fields"); setLoading(false); return; }
    setSuccess(mode === "login" ? t.loginSuccess : t.registerSuccess);
    setTimeout(() => {
      setUser({ name: form.name || form.email.split("@")[0], email: form.email });
      setPage("dashboard");
    }, 700);
    setLoading(false);
  };

  const inputStyle = {
    width:"100%", background:th.bgInput, border:`1px solid ${th.border}`,
    borderRadius:9, padding:"12px 16px", color:th.textBright, fontSize:14,
    fontFamily:"'Outfit',sans-serif", outline:"none",
    transition:"border-color .18s ease"
  };

  return (
    <div style={{ minHeight:"100vh", background:th.bg, display:"flex",
      flexDirection:"column", alignItems:"center", justifyContent:"center",
      padding:"20px", position:"relative" }}>
      {/* BG decoration */}
      <div style={{ position:"fixed", top:"15%", left:"5%", width:300, height:300,
        borderRadius:"50%", background:`radial-gradient(circle,${th.accent}0a 0%,transparent 70%)`,
        pointerEvents:"none" }} />
      <div style={{ position:"fixed", bottom:"10%", right:"8%", width:400, height:400,
        borderRadius:"50%", background:`radial-gradient(circle,${th.accentBlue}0a 0%,transparent 70%)`,
        pointerEvents:"none" }} />

      <div className="anim-scale-in" style={{ width:"100%", maxWidth:420,
        background:th.bgCard, border:`1px solid ${th.border}`,
        borderRadius:20, padding:40, boxShadow:th.shadow, position:"relative" }}>

        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:32 }}>
          <div style={{ width:38, height:38, borderRadius:9, background:th.accent,
            display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Globe size={20} color="#fff" />
          </div>
          <button onClick={() => setPage("welcome")}
            style={{ fontFamily:"'Syne',sans-serif", fontWeight:600,
              fontSize:18, color:th.textBright, background:"none", border:"none",
              cursor:"pointer" }}>{t.appName}</button>
        </div>

        {/* Tabs */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
          background:th.bg, borderRadius:10, padding:4, marginBottom:28 }}>
          {["login","register"].map(m => (
            <button key={m} onClick={() => { setMode(m); setError(""); setSuccess(""); }}
              style={{ padding:"9px", borderRadius:8, border:"none", cursor:"pointer",
                fontFamily:"'Outfit',sans-serif", fontWeight:600, fontSize:13,
                background: mode===m ? th.bgCard : "transparent",
                color: mode===m ? th.textBright : th.textMuted,
                boxShadow: mode===m ? th.shadowSm : "none",
                transition:"all .2s ease" }}>
              {m === "login" ? t.login : t.register}
            </button>
          ))}
        </div>

        <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:600,
          color:th.textBright, marginBottom:6 }}>
          {mode === "login" ? t.welcomeBack : t.createAccount}
        </h2>
        <p style={{ color:th.textMuted, fontSize:13, marginBottom:24 }}>
          {mode === "login" ? t.signIn : t.joinUs}
        </p>

        {mode === "register" && (
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:600,
              color:th.textMuted, marginBottom:6 }}>{t.name}</label>
            <div style={{ position:"relative" }}>
              <User size={15} style={{ position:"absolute", left:14, top:"50%",
                transform:"translateY(-50%)", color:th.textMuted }} />
              <input name="name" value={form.name} onChange={handle} placeholder="Jane Smith"
                style={{ ...inputStyle, paddingLeft:40 }} />
            </div>
          </div>
        )}

        <div style={{ marginBottom:14 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:600,
            color:th.textMuted, marginBottom:6 }}>{t.email}</label>
          <div style={{ position:"relative" }}>
            <Mail size={15} style={{ position:"absolute", left:14, top:"50%",
              transform:"translateY(-50%)", color:th.textMuted }} />
            <input name="email" type="email" value={form.email} onChange={handle}
              placeholder="you@example.com" style={{ ...inputStyle, paddingLeft:40 }} />
          </div>
        </div>

        <div style={{ marginBottom: mode==="register" ? 14 : 24 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:600,
            color:th.textMuted, marginBottom:6 }}>{t.password}</label>
          <div style={{ position:"relative" }}>
            <Lock size={15} style={{ position:"absolute", left:14, top:"50%",
              transform:"translateY(-50%)", color:th.textMuted }} />
            <input name="password" type={showPass?"text":"password"} value={form.password}
              onChange={handle} placeholder="••••••••" style={{ ...inputStyle, paddingLeft:40, paddingRight:44 }} />
            <button onClick={() => setShowPass(!showPass)}
              style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)",
                background:"none", border:"none", cursor:"pointer", color:th.textMuted }}>
              {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {mode === "register" && (
          <div style={{ marginBottom:24 }}>
            <label style={{ display:"block", fontSize:12, fontWeight:600,
              color:th.textMuted, marginBottom:6 }}>{t.passwordConfirm}</label>
            <div style={{ position:"relative" }}>
              <Lock size={15} style={{ position:"absolute", left:14, top:"50%",
                transform:"translateY(-50%)", color:th.textMuted }} />
              <input name="confirm" type="password" value={form.confirm} onChange={handle}
                placeholder="••••••••" style={{ ...inputStyle, paddingLeft:40 }} />
            </div>
          </div>
        )}

        {error && (
          <div style={{ background:"rgba(255,107,107,.1)", border:"1px solid rgba(255,107,107,.3)",
            borderRadius:8, padding:"10px 14px", marginBottom:14, display:"flex",
            alignItems:"center", gap:8 }}>
            <AlertCircle size={14} style={{ color:"#ff6b6b" }} />
            <span style={{ color:"#ff6b6b", fontSize:13 }}>{error}</span>
          </div>
        )}

        {success && (
          <div style={{ background:"rgba(6,214,160,.1)", border:"1px solid rgba(6,214,160,.3)",
            borderRadius:8, padding:"10px 14px", marginBottom:14, display:"flex",
            alignItems:"center", gap:8 }}>
            <CheckCircle size={14} style={{ color:th.accent }} />
            <span style={{ color:th.accent, fontSize:13 }}>{success}</span>
          </div>
        )}

        <button onClick={submit} className="sdg-btn" disabled={loading}
          style={{ width:"100%", background:th.accent, color:"#fff", border:"none",
            borderRadius:10, padding:"13px", fontSize:15, fontWeight:600,
            cursor:loading?"wait":"pointer", fontFamily:"'Outfit',sans-serif",
            boxShadow:`0 0 20px ${th.accent}33`, display:"flex",
            alignItems:"center", justifyContent:"center", gap:8 }}>
          {loading ? <RefreshCw size={16} className="spin-icon" /> : null}
          {loading ? (lang==="uk" ? "Завантаження..." : "Loading...") : (mode==="login" ? t.login : t.register)}
        </button>

        <p style={{ textAlign:"center", color:th.textMuted, fontSize:12.5, marginTop:16 }}>
          {mode === "login" ? t.noAccount : t.hasAccount}{" "}
          <button onClick={() => { setMode(mode==="login"?"register":"login"); setError(""); }}
            style={{ color:th.accent, background:"none", border:"none",
              cursor:"pointer", fontSize:12.5, fontWeight:600 }}>
            {mode === "login" ? t.register : t.login}
          </button>
        </p>

        <div style={{ borderTop:`1px solid ${th.border}`, marginTop:20, paddingTop:14 }}>
          <p style={{ textAlign:"center", color:th.textMuted, fontSize:11.5 }}>
            💡 {t.demoHint}
          </p>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SIDEBAR
// ─────────────────────────────────────────────────────────────────────────────
function Sidebar({ collapsed, setCollapsed }) {
  const { t, th, page, setPage, user, setUser, lang } = useApp();
  const navItems = [
    { id:"dashboard", icon:LayoutDashboard, label:t.dashboard },
    { id:"reports", icon:BookOpen, label:t.reports },
    { id:"news", icon:Newspaper, label:t.news },
    { id:"settings", icon:Settings, label:t.settings },
  ];

  const W = collapsed ? 64 : 240;

  return (
    <div className="theme-transition" style={{
      width:W, minHeight:"100vh", background:th.bgSidebar,
      borderRight:`1px solid ${th.border}`, display:"flex", flexDirection:"column",
      transition:"width .25s cubic-bezier(.22,.68,0,1.2)", overflow:"hidden",
      position:"fixed", top:0, left:0, bottom:0, zIndex:50
    }}>
      {/* Logo */}
      <div style={{ padding:"20px 16px", display:"flex",
        alignItems:"center", gap:12, borderBottom:`1px solid ${th.border}`,
        justifyContent: collapsed ? "center" : "space-between" }}>
        {!collapsed && (
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:30, height:30, borderRadius:7, background:th.accent,
              display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <Globe size={16} color="#fff" />
            </div>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:600,
              fontSize:16, color:"#e8f2ff", whiteSpace:"nowrap" }}>{t.appName}</span>
          </div>
        )}
        {/*{collapsed && (
          <div style={{ width:30, height:30, borderRadius:7, background:th.accent,
            display:"flex", alignItems:"center", justifyContent:"center" }}>
            <Globe size={16} color="#fff" />
          </div>
        )}*/}
        <button onClick={() => setCollapsed(!collapsed)}
          style={{ background:"rgba(255,255,255,.06)", border:"none", cursor:"pointer",
            borderRadius:6, padding:6, color:"#8ba5c7", display:"flex",
            alignItems:"center", flexShrink:0 }}>
          {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
        </button>
      </div>

      {/* User */}
      {!collapsed && user && (
        <div style={{ padding:"16px", borderBottom:`1px solid ${th.border}` }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:34, height:34, borderRadius:"50%", background:th.accent,
              display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <User size={16} color="#fff" />
            </div>
            <div style={{ overflow:"hidden" }}>
              <div style={{ color:"#e8f2ff", fontSize:13, fontWeight:600,
                whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                {user.name}</div>
              <div style={{ color:"#39d6a4b2", fontSize:11,
                whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                {user.email}</div>
            </div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav style={{ flex:1, padding:"12px 8px" }}>
        {navItems.map(item => {
          const active = page === item.id;
          return (
            <button key={item.id} onClick={() => setPage(item.id)}
              className="sidebar-item"
              title={collapsed ? item.label : ""}
              style={{ width:"100%", display:"flex", alignItems:"center",
                gap:12, padding: collapsed ? "12px" : "11px 14px",
                borderRadius:9, border:"none", cursor:"pointer", marginBottom:3,
                justifyContent: collapsed ? "center" : "flex-start",
                background: active
                  ? `rgba(6,214,160,.14)`
                  : "transparent",
                color: active ? th.accent : th.textSidebar,
                transition:"all .18s ease" }}>
              <item.icon size={18} style={{ flexShrink:0 }} />
              {!collapsed && <span style={{ fontSize:14, fontWeight:active?600:400,
                whiteSpace:"nowrap" }}>{item.label}</span>}
              {!collapsed && active && (
                <div style={{ marginLeft:"auto", width:4, height:4, borderRadius:"50%",
                  background:th.accent }} />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ padding:"12px 8px", borderTop:`1px solid ${th.border}` }}>
        <button onClick={() => { setUser(null); setPage("welcome"); }}
          className="sidebar-item"
          style={{ width:"100%", display:"flex", alignItems:"center",
            gap:12, padding: collapsed ? "12px" : "11px 14px",
            borderRadius:9, border:1, borderStyle:"solid", cursor:"pointer",
            justifyContent: collapsed ? "center" : "flex-start",
            background:"#a1373747", color:"#ff5959af",
            transition:"all .18s ease" }}>
          <LogOut size={18} style={{ flexShrink:0 }} />
          {!collapsed && <span style={{ fontSize:14 }}>{t.logout}</span>}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TOP BAR
// ─────────────────────────────────────────────────────────────────────────────
function TopBar({ pageTitle }) {
  const { t, th, theme, toggleTheme, lang, toggleLang, user } = useApp();
  return (
    <div className="theme-transition" style={{
      background:th.bgCard, borderBottom:`1px solid ${th.border}`,
      padding:"0 28px", height:60, display:"flex", alignItems:"center",
      justifyContent:"space-between", position:"sticky", top:0, zIndex:40 }}>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:600,
        color:th.textBright }}>{pageTitle}</h1>
      <div style={{ display:"flex", alignItems:"center", gap:10 }}>
        <button onClick={toggleLang} className="sdg-btn"
          style={{ background:th.bg, border:`1px solid ${th.border}`,
            borderRadius:8, padding:"6px 12px", color:th.textMuted, cursor:"pointer",
            fontSize:12, fontWeight:600, fontFamily:"'Outfit',sans-serif" }}>
          {lang === "en" ? "УКР" : "EN"}
        </button>
        <button onClick={toggleTheme} className="sdg-btn"
          style={{ background:th.bg, border:`1px solid ${th.border}`,
            borderRadius:8, padding:8, color:th.textMuted, cursor:"pointer",
            display:"flex", alignItems:"center" }}>
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <div style={{ width:32, height:32, borderRadius:"50%", background:th.accent,
          display:"flex", alignItems:"center", justifyContent:"center" }}>
          <User size={15} color="#fff" />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DASHBOARD PAGE
// ─────────────────────────────────────────────────────────────────────────────
function DashboardPage() {
  const { t, th, lang } = useApp();
  const [selected, setSelected] = useState(SDG_GOALS[6]); // SDG 7 default
  const overviewData = SDG_GOALS.map(g => ({ name:`SDG ${g.id}`, value:g.progress, color:g.color }));

  return (
    <div style={{ padding:"28px", fontFamily:"'Outfit',sans-serif" }}>
      {/* Stat row */}
      <div style={{ flex:1, display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",
        gap:16, marginBottom:28 }}>
        <StatCard icon={Globe} label={t.sdgsMonitored} value="17" accent={th.accent} />
        <StatCard icon={Flag} label={t.countriesCovered} value="195" accent={th.accentBlue} />
        <StatCard icon={Database} label={t.dataPoints} value="2.4M+" accent="#ff9e3d" />
        <StatCard icon={Activity} label={t.indicators} value="230+" accent="#c084fc" />
      </div>

      {/* Main grid */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 380px", gap:20, marginBottom:20 }}>

        {/* SDG Progress Chart */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:24, boxShadow:th.shadowSm }}>
          <div style={{ display:"flex", justifyContent:"space-between",
            alignItems:"center", marginBottom:20 }}>
            <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16,
              fontWeight:600, color:th.textBright }}>{t.sdgProgress}</h3>
            <Badge color={th.accent}>{lang==="uk"?"Глобально":"Global"}</Badge>
          </div>
          <div style={{ height:260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overviewData} barSize={14}>
                <CartesianGrid strokeDasharray="3 3" stroke={th.chartGrid} />
                <XAxis dataKey="name" tick={{ fill:th.chartText, fontSize:10 }}
                  tickLine={false} axisLine={false} interval={0}
                  angle={-45} textAnchor="end" height={50} />
                <YAxis domain={[0,100]} tick={{ fill:th.chartText, fontSize:11 }}
                  tickLine={false} axisLine={false} unit="%" />
                <Tooltip content={<CustomTooltip />} cursor={{ fill:"rgba(255,255,255,.03)" }} />
                <Bar dataKey="value" radius={[4,4,0,0]}>
                  {overviewData.map((entry,i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detail panel */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:24, boxShadow:th.shadowSm }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16,
            fontWeight:600, color:th.textBright, marginBottom:4 }}>
            SDG {selected.id}: {selected.title[lang]}
          </h3>
          <p style={{ color:th.textMuted, fontSize:12.5, marginBottom:18, lineHeight:1.5 }}>
            {selected.target[lang]}
          </p>

          {/* Trend chart */}
          <div style={{ height:100, marginBottom:18 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selected.trendData}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={selected.color} stopOpacity={.3} />
                    <stop offset="95%" stopColor={selected.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="y" tick={{ fill:th.chartText, fontSize:10 }}
                  tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="v" stroke={selected.color}
                  fill="url(#grad)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div style={{ marginBottom:16 }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
              <span style={{ color:th.textMuted, fontSize:12 }}>{t.progressLabel}</span>
              <span style={{ color:selected.color, fontWeight:600, fontSize:13 }}>
                {selected.progress}%
              </span>
            </div>
            <ProgressBar value={selected.progress} color={selected.color} height={7} />
          </div>

          {/* Indicators */}
          <div>
            {selected.indicators.map((ind, i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between",
                alignItems:"center", padding:"8px 0",
                borderBottom: i < selected.indicators.length-1 ? `1px solid ${th.border}` : "none" }}>
                <div>
                  <div style={{ fontSize:12.5, color:th.text, fontWeight:500 }}>{ind.name[lang]}</div>
                  <div style={{ fontSize:11, color:th.textMuted }}>{ind.unit}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <span style={{ fontWeight:600, fontSize:14, color:th.textBright }}>{ind.value}</span>
                  <TrendIcon trend={ind.trend} size={13} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SDG Cards Grid + Countries */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20 }}>

        {/* SDG Mini Cards */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:24, boxShadow:th.shadowSm }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:600,
            color:th.textBright, marginBottom:16 }}>{t.allGoals}</h3>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))", gap:10 }}>
            {SDG_GOALS.map(g => (
              <div key={g.id} onClick={() => setSelected(g)}
                className="card-hover theme-transition"
                style={{ background: selected.id===g.id ? g.color+"18" : th.bg,
                  border:`1px solid ${selected.id===g.id ? g.color+"66" : th.border}`,
                  borderRadius:10, padding:"12px", cursor:"pointer",
                  borderLeft:`3px solid ${g.color}` }}>
                <div style={{ display:"flex", justifyContent:"space-between",
                  alignItems:"flex-start", marginBottom:8 }}>
                  <div>
                    <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11,
                      fontWeight:600, color:th.textMuted }}>SDG {g.id}</div>
                    <div style={{ fontSize:12, color:th.text, fontWeight:500,
                      lineHeight:1.3, marginTop:2, maxWidth:110 }}>{g.title[lang]}</div>
                  </div>
                  <TrendIcon trend={g.trend} size={12} />
                </div>
                <ProgressBar value={g.progress} color={g.color} height={4} animated={false} />
                <div style={{ fontSize:11, color:g.color, fontWeight:600, marginTop:5 }}>
                  {g.progress}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Country Rankings */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:24, boxShadow:th.shadowSm }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:600,
            color:th.textBright, marginBottom:16 }}>{t.topCountries}</h3>
          <div>
            {COUNTRIES.map((c, i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12,
                padding:"10px 0", borderBottom: i < COUNTRIES.length-1 ? `1px solid ${th.border}` : "none" }}>
                <div style={{ fontSize:11, fontWeight:600, color:th.textMuted,
                  width:18, textAlign:"center" }}>#{i+1}</div>
                <div style={{ fontSize:20 }}>{c.flag}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:th.text }}>{c.name}</div>
                  <div style={{ fontSize:11, color:th.textMuted }}>{c.region}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:14, fontWeight:600, color:th.textBright }}>{c.score}</div>
                  <TrendIcon trend={c.trend} size={12} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REPORTS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function ReportsPage() {
  const { t, th, lang } = useApp();
  const [selected, setSelected] = useState(SDG_GOALS[0]);
  const [search, setSearch] = useState("");
  const filtered = SDG_GOALS.filter(g =>
    g.title[lang].toLowerCase().includes(search.toLowerCase()) ||
    `SDG ${g.id}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding:"28px", fontFamily:"'Outfit',sans-serif",
      display:"grid", gridTemplateColumns:"280px 1fr", gap:20, alignItems:"start" }}>

      {/* Sidebar list */}
      <div className="theme-transition" style={{ background:th.bgCard,
        border:`1px solid ${th.border}`, borderRadius:16, overflow:"hidden",
        boxShadow:th.shadowSm, position:"sticky", top:80 }}>
        <div style={{ padding:"16px", borderBottom:`1px solid ${th.border}` }}>
          <div style={{ position:"relative" }}>
            <Search size={14} style={{ position:"absolute", left:12, top:"50%",
              transform:"translateY(-50%)", color:th.textMuted }} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder={lang==="uk"?"Пошук цілей...":"Search goals..."}
              style={{ width:"100%", background:th.bg, border:`1px solid ${th.border}`,
                borderRadius:8, padding:"9px 12px 9px 34px", color:th.text,
                fontSize:13, fontFamily:"'Outfit',sans-serif", outline:"none" }} />
          </div>
        </div>
        <div style={{ maxHeight:600, overflowY:"auto" }}>
          {filtered.map(g => (
            <button key={g.id} onClick={() => setSelected(g)}
              style={{ width:"100%", display:"flex", alignItems:"center", gap:12,
                padding:"12px 16px", border:"none", cursor:"pointer",
                borderBottom:`1px solid ${th.border}`,
                background: selected.id===g.id ? `${g.color}14` : "transparent",
                transition:"all .15s ease", textAlign:"left" }}>
              <div style={{ width:28, height:28, borderRadius:6, background:g.color,
                display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontSize:11, fontWeight:600, color:"#fff" }}>{g.id}</span>
              </div>
              <div style={{ overflow:"hidden" }}>
                <div style={{ fontSize:12.5, fontWeight:600,
                  color: selected.id===g.id ? g.color : th.text,
                  whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>
                  {g.title[lang]}
                </div>
                <div style={{ fontSize:11, color:th.textMuted }}>{g.progress}% {t.progressLabel}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div>
        {/* Header card */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:28,
          marginBottom:20, boxShadow:th.shadowSm,
          borderTop:`4px solid ${selected.color}` }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between",
            gap:20, marginBottom:20 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                <div style={{ width:46, height:46, borderRadius:10, background:selected.color,
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                  <selected.icon size={24} color="#fff" />
                </div>
                <div>
                  <Badge color={selected.color}>SDG {selected.id}</Badge>
                  <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:600,
                    color:th.textBright, marginTop:4 }}>{selected.title[lang]}</h2>
                </div>
              </div>
              <p style={{ color:th.textMuted, fontSize:14, lineHeight:1.6, maxWidth:600 }}>
                {selected.target[lang]}
              </p>
            </div>
            <div style={{ textAlign:"center", flexShrink:0 }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:42, fontWeight:600,
                color:selected.color, lineHeight:1 }}>{selected.progress}%</div>
              <div style={{ color:th.textMuted, fontSize:12, marginTop:4 }}>{t.progressLabel}</div>
              <div style={{ marginTop:8 }}>
                <TrendIcon trend={selected.trend} size={18} />
              </div>
            </div>
          </div>
          <ProgressBar value={selected.progress} color={selected.color} height={8} />
        </div>

        {/* Indicators grid */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",
          gap:16, marginBottom:20 }}>
          {selected.indicators.map((ind, i) => (
            <div key={i} className="theme-transition" style={{ background:th.bgCard,
              border:`1px solid ${th.border}`, borderRadius:14, padding:20,
              boxShadow:th.shadowSm }}>
              <div style={{ display:"flex", justifyContent:"space-between",
                alignItems:"flex-start", marginBottom:12 }}>
                <div style={{ fontSize:13, color:th.text, fontWeight:600,
                  lineHeight:1.3, flex:1, marginRight:8 }}>{ind.name[lang]}</div>
                <TrendIcon trend={ind.trend} size={15} />
              </div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:30, fontWeight:600,
                color:th.textBright, lineHeight:1 }}>{ind.value}
                <span style={{ fontSize:14, fontWeight:500, color:th.textMuted }}> {ind.unit}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr",
                gap:8, marginTop:12, padding:10,
                background:th.bg, borderRadius:8 }}>
                <div>
                  <div style={{ fontSize:10, color:th.textMuted, marginBottom:2 }}>{t.change}</div>
                  <div style={{ fontSize:13, fontWeight:600,
                    color: ind.change > 0 ? th.positive : ind.change < 0 ? th.negative : th.neutral }}>
                    {ind.change > 0 ? "+" : ""}{ind.change}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:th.textMuted, marginBottom:2 }}>{t.target2030}</div>
                  <div style={{ fontSize:13, fontWeight:600, color:th.textMuted }}>{ind.target2030}{ind.unit}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trend Chart */}
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:24, boxShadow:th.shadowSm }}>
          <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:600,
            color:th.textBright, marginBottom:20 }}>{t.trendAnalysis}: {selected.title[lang]}</h3>
          <div style={{ height:220 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={selected.trendData}>
                <defs>
                  <linearGradient id="rgrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={selected.color} stopOpacity={.35} />
                    <stop offset="95%" stopColor={selected.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={th.chartGrid} />
                <XAxis dataKey="y" tick={{ fill:th.chartText, fontSize:12 }}
                  tickLine={false} axisLine={false} />
                <YAxis tick={{ fill:th.chartText, fontSize:12 }}
                  tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="v" stroke={selected.color}
                  fill="url(#rgrad)" strokeWidth={2.5}
                  dot={{ r:4, fill:selected.color, strokeWidth:0 }}
                  activeDot={{ r:6, fill:selected.color }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NEWS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function NewsPage() {
  const { t, th, lang } = useApp();
  const [search, setSearch] = useState("");
  const [filterTag, setFilterTag] = useState("All");
  const tags = ["All", ...new Set(NEWS_DATA.map(n => n.tag))];

  const filtered = NEWS_DATA.filter(n => {
    const matchSearch = n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.summary.toLowerCase().includes(search.toLowerCase());
    const matchTag = filterTag === "All" || n.tag === filterTag;
    return matchSearch && matchTag;
  });

  const tagColors = {
    Energy:"#FCC30B", Health:"#4C9F38", Climate:"#3F7E44", Poverty:"#E5243B",
    Education:"#C5192D", Water:"#26BDE2", Economy:"#A21942", Partnership:"#19486A"
  };

  return (
    <div style={{ padding:"28px", fontFamily:"'Outfit',sans-serif" }}>
      {/* Controls */}
      <div style={{ display:"flex", gap:12, marginBottom:24, flexWrap:"wrap" }}>
        <div style={{ position:"relative", flex:1, minWidth:240 }}>
          <Search size={15} style={{ position:"absolute", left:14, top:"50%",
            transform:"translateY(-50%)", color:th.textMuted }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder={t.searchNews}
            style={{ width:"100%", background:th.bgCard, border:`1px solid ${th.border}`,
              borderRadius:10, padding:"11px 14px 11px 40px", color:th.text,
              fontSize:14, fontFamily:"'Outfit',sans-serif", outline:"none" }} />
        </div>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {tags.map(tag => (
            <button key={tag} onClick={() => setFilterTag(tag)}
              className="sdg-btn"
              style={{ background: filterTag===tag ? (tagColors[tag]||th.accent) : th.bgCard,
                border:`1px solid ${filterTag===tag ? (tagColors[tag]||th.accent)+"66" : th.border}`,
                borderRadius:8, padding:"9px 14px", cursor:"pointer",
                color: filterTag===tag ? "#fff" : th.textMuted, fontSize:13,
                fontFamily:"'Outfit',sans-serif", fontWeight:500 }}>
              {tag === "All" ? t.allTopics : tag}
            </button>
          ))}
        </div>
      </div>

      {/* Featured */}
      {filtered.length > 0 && (
        <div className="theme-transition" style={{ background:th.bgCard,
          border:`1px solid ${th.border}`, borderRadius:16, padding:28,
          marginBottom:20, boxShadow:th.shadowSm, cursor:"pointer",
          borderLeft:`4px solid ${tagColors[filtered[0].tag]||th.accent}` }}>
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", marginBottom:12 }}>
            <Badge color={tagColors[filtered[0].tag]||th.accent}>{filtered[0].tag}</Badge>
            {filtered[0].sdgs.map(s => (
              <Badge key={s} color={SDG_GOALS[s-1]?.color||th.accentBlue}>SDG {s}</Badge>
            ))}
          </div>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:600,
            color:th.textBright, marginBottom:10, lineHeight:1.3 }}>{filtered[0].title}</h2>
          <p style={{ color:th.textMuted, fontSize:14, lineHeight:1.7, marginBottom:16 }}>
            {filtered[0].summary}
          </p>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", gap:16 }}>
              <span style={{ color:th.textMuted, fontSize:12, display:"flex", alignItems:"center", gap:5 }}>
                <Clock size={12} />{filtered[0].date}
              </span>
              <span style={{ color:th.textMuted, fontSize:12, display:"flex", alignItems:"center", gap:5 }}>
                <BookOpen size={12} />{filtered[0].source}
              </span>
              <span style={{ color:th.textMuted, fontSize:12 }}>
                {filtered[0].readTime} {t.minRead}
              </span>
            </div>
            <span style={{ color:th.accent, fontSize:13, fontWeight:600,
              display:"flex", alignItems:"center", gap:4 }}>
              {t.readMore} <ExternalLink size={12} />
            </span>
          </div>
        </div>
      )}

      {/* News Grid */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))", gap:16 }}>
        {filtered.slice(1).map(n => (
          <div key={n.id} className="card-hover theme-transition"
            style={{ background:th.bgCard, border:`1px solid ${th.border}`,
              borderRadius:14, padding:22, boxShadow:th.shadowSm,
              borderTop:`3px solid ${tagColors[n.tag]||th.accent}` }}>
            <div style={{ display:"flex", gap:8, marginBottom:10 }}>
              <Badge color={tagColors[n.tag]||th.accent}>{n.tag}</Badge>
            </div>
            <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:15, fontWeight:600,
              color:th.textBright, lineHeight:1.4, marginBottom:10 }}>{n.title}</h3>
            <p style={{ color:th.textMuted, fontSize:13, lineHeight:1.6,
              marginBottom:14, display:"-webkit-box", WebkitLineClamp:3,
              WebkitBoxOrient:"vertical", overflow:"hidden" }}>{n.summary}</p>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:11, color:th.textMuted }}>{n.source}</div>
                <div style={{ fontSize:11, color:th.textMuted }}>{n.date}</div>
              </div>
              <span style={{ color:th.accent, fontSize:12, fontWeight:600,
                display:"flex", alignItems:"center", gap:4 }}>
                {t.readMore} →
              </span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign:"center", padding:"60px 20px" }}>
          <Newspaper size={48} style={{ color:th.textMuted, opacity:.4, margin:"0 auto 16px" }} />
          <p style={{ color:th.textMuted, fontSize:16 }}>
            {lang==="uk" ? "Новин не знайдено" : "No news found"}
          </p>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SETTINGS PAGE
// ─────────────────────────────────────────────────────────────────────────────
function SettingsPage() {
  const { t, th, theme, toggleTheme, lang, toggleLang, user, setUser } = useApp();
  const [form, setForm] = useState({ name:user?.name||"", email:user?.email||"" });
  const [notifs, setNotifs] = useState(true);
  const [saved, setSaved] = useState(false);

  const save = () => {
    setUser(u => ({ ...u, ...form }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputStyle = {
    width:"100%", background:th.bgInput, border:`1px solid ${th.border}`,
    borderRadius:9, padding:"11px 14px", color:th.textBright, fontSize:14,
    fontFamily:"'Outfit',sans-serif", outline:"none"
  };

  const Section = ({ title, children }) => (
    <div className="theme-transition" style={{ background:th.bgCard,
      border:`1px solid ${th.border}`, borderRadius:16, padding:24,
      marginBottom:16, boxShadow:th.shadowSm }}>
      <h3 style={{ fontFamily:"'Syne',sans-serif", fontSize:16, fontWeight:600,
        color:th.textBright, marginBottom:20, paddingBottom:12,
        borderBottom:`1px solid ${th.border}` }}>{title}</h3>
      {children}
    </div>
  );

  const ToggleSwitch = ({ value, onChange }) => (
    <div onClick={onChange} style={{ width:44, height:24, borderRadius:12,
      background: value ? th.accent : th.border, cursor:"pointer",
      position:"relative", transition:"background .2s ease", flexShrink:0 }}>
      <div style={{ width:18, height:18, borderRadius:"50%", background:"#fff",
        position:"absolute", top:3, left: value ? 23 : 3,
        transition:"left .2s ease", boxShadow:"0 1px 4px rgba(0,0,0,.3)" }} />
    </div>
  );

  return (
    <div style={{ padding:"28px", maxWidth:800, margin: "0 auto", fontFamily:"'Outfit',sans-serif" }}>
      {saved && (
        <div className="anim-fade-in" style={{ background:"rgba(6,214,160,.12)",
          border:"1px solid rgba(6,214,160,.3)", borderRadius:10, padding:"12px 16px",
          marginBottom:16, display:"flex", alignItems:"center", gap:10 }}>
          <CheckCircle size={16} style={{ color:th.accent }} />
          <span style={{ color:th.accent, fontWeight:600 }}>{t.saveSuccess}</span>
        </div>
      )}

      <Section title={t.profile}>
        <div style={{ display:"grid", gap:16 }}>
          <div>
            <label style={{ display:"block", fontSize:12, fontWeight:600,
              color:th.textMuted, marginBottom:6 }}>{t.nameLabel}</label>
            <input value={form.name} onChange={e => setForm(f => ({...f,name:e.target.value}))}
              style={inputStyle} placeholder="Your name" />
          </div>
          <div>
            <label style={{ display:"block", fontSize:12, fontWeight:600,
              color:th.textMuted, marginBottom:6 }}>{t.emailLabel}</label>
            <input value={form.email} onChange={e => setForm(f => ({...f,email:e.target.value}))}
              style={inputStyle} type="email" placeholder="your@email.com" />
          </div>
        </div>
      </Section>

      <Section title={t.preferences}>
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          {/* Theme */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:14, color:th.text, fontWeight:500 }}>{t.themePref}</div>
              <div style={{ fontSize:12, color:th.textMuted, marginTop:2 }}>
                {theme==="dark" ? t.darkMode : t.lightMode}
              </div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <Moon size={15} style={{ color:th.textMuted }} />
              <ToggleSwitch value={theme==="dark"} onChange={toggleTheme} />
              <Sun size={15} style={{ color:th.textMuted }} />
            </div>
          </div>

          <div style={{ borderTop:`1px solid ${th.border}` }} />

          {/* Language */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:14, color:th.text, fontWeight:500 }}>{t.langPref}</div>
              <div style={{ fontSize:12, color:th.textMuted, marginTop:2 }}>
                {lang==="en"?"English":"Українська"}
              </div>
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {["en","uk"].map(l => (
                <button key={l} onClick={toggleLang}
                  style={{ background: lang===l ? th.accent : th.bg,
                    border:`1px solid ${lang===l ? th.accent : th.border}`,
                    color: lang===l ? "#fff" : th.textMuted, borderRadius:8,
                    padding:"7px 14px", cursor:"pointer", fontSize:13,
                    fontFamily:"'Outfit',sans-serif", fontWeight:lang===l?600:400 }}>
                  {l==="en"?"🇬🇧 EN":"🇺🇦 UK"}
                </button>
              ))}
            </div>
          </div>

          <div style={{ borderTop:`1px solid ${th.border}` }} />

          {/* Notifications */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
            <div>
              <div style={{ fontSize:14, color:th.text, fontWeight:500 }}>{t.notificationsLabel}</div>
              <div style={{ fontSize:12, color:th.textMuted, marginTop:2 }}>{t.notifDesc}</div>
            </div>
            <ToggleSwitch value={notifs} onChange={() => setNotifs(!notifs)} />
          </div>
        </div>
      </Section>

      <Section title={t.dataSource}>
        <div>
          {API_CONNECTORS.map((api, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
              padding:"10px 0", borderBottom: i < API_CONNECTORS.length-1 ? `1px solid ${th.border}` : "none" }}>
              <div>
                <div style={{ fontSize:13, color:th.text, fontWeight:500 }}>{api.name}</div>
                <div style={{ fontSize:11, color:th.textMuted }}>{api.coverage}</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <div style={{ width:7, height:7, borderRadius:"50%",
                    background: api.status==="connected" ? th.positive : th.neutral,
                    boxShadow: api.status==="connected" ? `0 0 6px ${th.positive}` : "none"
                  }} className={api.status==="connecting"?"dot-pulse":""} />
                  <span style={{ fontSize:12, fontWeight:600,
                    color: api.status==="connected" ? th.positive : th.neutral }}>
                    {api.status==="connected" ? t.connected :
                      (lang==="uk"?"Підключення...":"Connecting...")}
                  </span>
                </div>
                <div style={{ fontSize:10, color:th.textMuted, marginTop:2 }}>
                  {t.lastUpdated}: {api.updated}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <button onClick={save} className="sdg-btn"
        style={{ background:th.accent, color:"#fff", border:"none",
          borderRadius:10, padding:"13px 32px", fontSize:15, fontWeight:600,
          cursor:"pointer", fontFamily:"'Outfit',sans-serif",
          boxShadow:`0 0 20px ${th.accent}33` }}>
        {t.save}
      </button>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LAYOUT
// ─────────────────────────────────────────────────────────────────────────────
function AppLayout({ children }) {
  const { t, th, page } = useApp();
  const [collapsed, setCollapsed] = useState(false);
  const titles = {
    dashboard: t.dashboard, reports: t.reports, news: t.news, settings: t.accountSettings
  };
  const W = collapsed ? 64 : 240;

  return (
    <div className="theme-transition" style={{ display:"flex", width: "100%", minHeight:"100vh",
      background: th.bg, margin: "0 auto", fontFamily:"'Outfit',sans-serif" }}>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <div style={{ marginLeft:W, flex:1, display:"flex", flexDirection:"column",
        transition:"margin-left .25s cubic-bezier(.22,.68,0,1.2)", minWidth:0 }}>
        <TopBar pageTitle={titles[page] || t.dashboard} />
        <main style={{ flex:1, overflowY:"auto", width: "100%", background: th.bg }}>
          {children}
        </main>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT APP
// ─────────────────────────────────────────────────────────────────────────────
export default function App() {
  const [theme, setTheme] = useState("dark");
  const [lang, setLang] = useState("en");
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("welcome");

  const th = TH[theme];
  const t = TR[lang];

  const toggleTheme = () => setTheme(s => s === "dark" ? "light" : "dark");
  const toggleLang = () => setLang(s => s === "en" ? "uk" : "en");

  const ctx = { theme, toggleTheme, th, lang, toggleLang, t, user, setUser, page, setPage };

  const renderPage = () => {
    if (!user) {
      if (page === "welcome") return <WelcomePage />;
      return <AuthPage />;
    }
    const inner = {
      dashboard: <DashboardPage />,
      reports: <ReportsPage />,
      news: <NewsPage />,
      settings: <SettingsPage />,
    }[page] || <DashboardPage />;
    return <AppLayout>{inner}</AppLayout>;
  };

  return (
    <AppCtx.Provider value={ctx}>
      <style>{GLOBAL_CSS}</style>
      <div className="theme-transition"
        style={{ background:th.bg, color:th.text, minHeight:"100vh" }}>
        <div className="anim-fade-in" key={page}>
          {renderPage()}
        </div>
      </div>
    </AppCtx.Provider>
  );
}

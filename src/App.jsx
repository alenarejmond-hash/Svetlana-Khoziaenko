import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Globe, Star, UserCircle2, Diamond, Crown,
  QrCode, Share2, Copy, X, Check,
  Rocket, Code2, Play, PlusSquare, UserPlus, Gift, Compass,
  Brain, Zap, Heart, CalendarDays, Shield, Plane, Award
} from 'lucide-react';

// ==========================================
// ⚙️ НАСТРОЙКИ КОНТЕНТА (МЕНЯТЬ ТЕКСТ, ФОТО И ССЫЛКИ ТОЛЬКО ЗДЕСЬ!)
// 💡 Подсказка: Используй \n для переноса на новую строку или \n\n для нового абзаца
// ==========================================
const CONTENT = {
  // 🇷🇺 РУССКИЙ ЯЗЫК
  ru: {
    creator: {
      bgImage: '/bg-creator.webp',//главное фото
      avatar: '/bg-creator.webp', 
      audioGreeting: '/greeting.mp3', // 🔊 Ссылка на ваш аудиофайл (можно сделать разные для RU и EN)
      badge: 'TRANSFORMATION',
      name1: 'СВЕТЛАНА',
      name2: 'ХОЗЯЕНКО',
      role: 'Организатор туров',
      status: 'Цифровой психолог',
      quote1: 'К СЕБЕ',
      quote2: 'НАСТОЯЩЕЙ',
      websiteText: 'Подробнее...',
      websiteLink: 'https://t.me/svetlanahozuaenko',
      actionText: 'ЗАПИСАТЬСЯ НА КОНСУЛЬТАЦИЮ',
      actionLink: 'https://t.me/lanahozuaenko?text=Здравствуйте, Светлана! Хочу записаться на консультацию.',
    },
    leadMagnet: {
      title: 'ПОДАРОК',
      description: 'Диагностика. Нажмите кнопку, чтобы записаться на диагностику и начать трансформацию.',
      buttonText: 'ЗАПИСАТЬСЯ НА ДИАГНОСТИКУ',
      promoCode: 'DIAGNOSTIKA',
      link: 'https://t.me/lanahozuaenko?text=Привет, Светлана! У меня есть промокод DIAGNOSTIKA, хочу записаться на диагностику',
    },
    contact: {
      phone: '+79779755199',
      email: 'lanahozuaenko@gmail.com',
      company: 'Трансформации & Психология',
      title: 'Организатор туров / Цифровой психолог',
      website: 'https://t.me/svetlanahozuaenko'
    },
    views: {
      profile: {
        title: 'Обо мне',
        // Пример использования \n\n для абзацев:
        desc: 'Меня зовут Светлана Хозяенко.\nЯ - организатор туров для женщин, цифровой психолог и ведущая трансформационной игры "ФИНАНСЫ" из Москвы.\n\nПомогаю женщинам поверить в себя и увидеть свою ценность.'
      },
      nano: {
        title: 'Полная консультация',
        duration: '2 часа', // <-- Время вынесено отдельно
        // Пример использования \n для красивого списка:
        desc: 'Что узнаете о себе?\n\n• Число сознания, что хочет ваша душа\n• Число действия, как вы действуете\n• Карма\n• Предназначение\n• Реализация\n• Трансформация\n•  Энергия имени\n•  Энергия вашего личного года',
        priceLabel: 'СТОИМОСТЬ',
        price: '15 900 ₽',
        oldPrice: '20 000 ₽'
      },
      pro: {
        title: 'Экспресс-консультация',
        duration: '45 минут',
        desc: 'Подсказка направления самореализации.\n\nВы узнаете, в какой сфере вам лучше всего раскрывать свои природные способности и таланты.',
        priceLabel: 'СТОИМОСТЬ',
        price: '7 800 ₽',
        oldPrice: '10 000 ₽'
      },
      ultra: {
        title: 'Энергия отношений',
        duration: '1,5 часа',
        desc: 'Разбор энергии отношений, чтобы лучше понять себя и своего партнёра.\n\nИндивидуальный подход к выстраиванию гармоничного союза.',
        priceLabel: 'СТОИМОСТЬ',
        price: '12 500 ₽',
        oldPrice: '15 000 ₽'
      },
      calendar: {
        title: 'Календарь успеха 2027',
        desc: 'Позволяет грамотно построить стратегию на каждый день, месяц и год в целом.\n\nВы сможете достичь успеха в любой сфере, легко получать желаемое и изменить свою жизнь!',
        priceLabel: 'СТОИМОСТЬ',
        price: '5 100 ₽',
        actionText: 'ЗАКАЗАТЬ',
        actionLink: 'https://t.me/lanahozuaenko?text=Привет, Светлана! Хочу заказать Календарь успеха 2027'
      },
      mentoring: {
        title: 'Личное сопровождение',
        duration: '1 месяц',
        desc: 'Индивидуальное сопровождение и глубокая работа с вашими запросами.',
        priceLabel: 'СТОИМОСТЬ',
        price: '100 500 ₽',
        actionText: 'ЗАПИСАТЬСЯ',
        actionLink: 'https://t.me/lanahozuaenko?text=Привет, Светлана! Хочу записаться на личное сопровождение.'
      },
      game: {
        title: 'Игра «ФИНАНСЫ»',
        desc: 'Трансформационная игра "ФИНАНСЫ" помогает выйти за рамки привычного мышления, расширить взгляд на деньги и собственные возможности.',
        formatsLabel: 'ФОРМАТЫ УЧАСТИЯ',
        formats: [
          { label: 'В группе', price: '3 300 ₽' },
          { label: 'Индивидуально', price: '5 100 ₽' }
        ],
        actionText: 'ЗАПИСАТЬСЯ НА ИГРУ',
        actionLink: 'https://t.me/lanahozuaenko?text=Привет, Светлана! Хочу записаться на трансформационную игру "ФИНАНСЫ"'
      },
      tech: {
        title: 'Туры для женщин',
        desc: 'Пространство для перезагрузки и внутренних трансформаций.\n\nЭто не просто отдых — это время, когда женщина может остановиться, услышать себя, найти новые смыслы и вдохновение в компании единомышленников.',
        priceLabel: 'СТОИМОСТЬ',
        price: 'По запросу',
        oldPrice: '',
        actionText: 'ОТПРАВИТЬ ЗАПРОС',
        actionLink: 'https://t.me/lanahozuaenko?text=Привет, Светлана! Хочу подать заявку на тур для женщин'
      },
      reviewsTitle: 'Отзывы',
      reviews: [
        { name: 'Екатерина', date: '29.03.2026', text: '"Хочу поблагодарить Светлану за консультацию! Профессионал своего дела! Я получила не только ответы на свои вопросы, но и вдохновение, чёткое понимание своих задач. Рекомендую каждому попробовать консультацию у Светланы."' },
        { name: 'Татьяна', date: '28.03.2026', text: '"Благодарю Светлану за консультацию по цифровой психологии. Узнала о своих ведущих энергиях и поняла, что я иду своим путём души и мисии, помогаю и служу людям во благо, так как я помогающий практик. Было интересно узнать цифру успеха. Пошла применять в жизни. Очень рекомендую Светлану, она профессионал в своем деле!"' },
        { name: 'Любовь', date: '27.12.2025', text: '"Я благодарна Светлане за подробный разбор меня и моего партнёра. Многое стало понятно и есть над чем работать, буду выстраивать отношения на языке партнёра, при этом не забывая о своих потребностях. Благодарю"' }
      ]
    },
    ui: {
      shareTitle: 'Поделиться цифровым профилем',
      shareDesc: 'Дайте отсканировать QR-код или отправьте ссылку напрямую.',
      shareText: 'Привет! Вот мой цифровой профиль с контактами:',
      copy: 'Копировать',
      copied: 'Скопировано!',
      send: 'Отправить',
      installTitle: 'Установить приложение',
      installDesc: 'Добавьте цифровой профиль на экран «Домой», чтобы открывать его в один клик без браузера.',
      installStep1_1: 'Нажмите кнопку ',
      installStep1_2: '«Поделиться»',
      installStep1_3: 'в меню браузера (обычно внизу).',
      installStep2_1: 'Выберите ',
      installStep2_2: '«На экран "Домой"»',
      installStep2_3: 'в появившемся списке.',
      done: 'Готово',
      saveContact: 'Сохранено с цифрового профиля'
    }
  },

  // 📊 АНАЛИТИКА (Общая для всех языков)
  analytics: {
    yandexMetricaId: '108526195', 
  }
};

// --- Глобальные стили для сложных анимаций (вставляем прямо в компонент) ---
const globalStyles = `
  :root {
    --card-h: calc(min(22rem, 50vh) * 1.6);
  }
  @media (min-width: 640px) {
    :root {
      --card-h: calc(min(22rem, 50vh) * 1.5);
    }
  }
  html, body {
    background-color: #0a0a0a;
    overscroll-behavior: none;
    overflow: hidden;
    position: fixed;
    width: 100%;
    height: 100%;
  }
  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
    overscroll-behavior: contain;
  }
  @keyframes float {
    0% { transform: translateY(0px) rotateX(0deg) rotateY(0deg); }
    50% { transform: translateY(-15px) rotateX(2deg) rotateY(-2deg); }
    100% { transform: translateY(0px) rotateX(0deg) rotateY(0deg); }
  }
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
  .glass-panel {
    background: rgba(255, 255, 255, 0.05);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  .card-preserve-3d {
    transform-style: preserve-3d;
    -webkit-transform-style: preserve-3d;
  }
  .card-backface-hidden {
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    transform: translateZ(0);
    -webkit-transform: translateZ(0);
  }
  .bg-noise {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    opacity: 0.05;
    mix-blend-mode: overlay;
  }
  @keyframes scroll-left {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  .animate-scroll {
    animation: scroll-left 15s linear infinite;
  }
  @keyframes spark-explode {
    0% { transform: translate(0, 0) scale(0.5); opacity: 0.8; }
    100% { transform: translate(var(--tx), var(--ty)) scale(1); opacity: 0.6; }
  }
  @keyframes spark-wander {
    0% { transform: translate(var(--tx), var(--ty)) scale(1); opacity: 0.6; }
    33% { transform: translate(calc(var(--tx) * 1.5 + var(--wx1)), calc(var(--ty) * 1.5 + var(--wy1))) scale(1.5); opacity: 0.8; }
    66% { transform: translate(calc(var(--tx) * 2.5 + var(--wx2)), calc(var(--ty) * 2.5 + var(--wy2))) scale(1.2); opacity: 0.5; }
    100% { transform: translate(calc(var(--tx) * 4 + var(--wx3)), calc(var(--ty) * 4 + var(--wy3))) scale(0.8); opacity: 0; }
  }
  .spark-particle {
    position: absolute;
    border-radius: 50%;
    background-color: rgba(255, 255, 255, 0.9);
    box-shadow: 0 0 6px rgba(255, 255, 255, 0.8), 0 0 12px rgba(255, 255, 255, 0.4);
    pointer-events: none;
    animation: 
      spark-explode 0.8s cubic-bezier(0.1, 0.8, 0.3, 1) forwards,
      spark-wander var(--wt) linear 0.8s forwards;
  }
  
  /* === АНИМАЦИИ ДЛЯ ЭФФЕКТА СГОРАЮЩЕЙ БУМАГИ (ОПТИМИЗИРОВАНО ДЛЯ GPU) === */
  @keyframes burn-mask-reveal {
    0% { -webkit-mask-position: 100% 0%; mask-position: 100% 0%; }
    100% { -webkit-mask-position: 0% 100%; mask-position: 0% 100%; }
  }
  
  @keyframes burn-fire-scan {
    0% { background-position: 100% 0%; opacity: 0; }
    5% { opacity: 1; }
    95% { opacity: 1; }
    100% { background-position: 0% 100%; opacity: 0; }
  }
  
  .smooth-mask-wipe {
    -webkit-mask-image: linear-gradient(225deg, transparent 47%, rgba(0,0,0,0.6) 49%, black 51%);
    mask-image: linear-gradient(225deg, transparent 47%, rgba(0,0,0,0.6) 49%, black 51%);
    -webkit-mask-size: 300% 300%;
    mask-size: 300% 300%;
    -webkit-mask-position: 100% 0%;
    mask-position: 100% 0%;
    animation: burn-mask-reveal 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    will-change: mask-position, -webkit-mask-position;
  }
  
  .burn-fire-edge {
    background: 
      linear-gradient(224deg, 
        transparent 48.5%, 
        rgba(2, 44, 34, 0.95) 49%, 
        var(--burn-c1, rgba(2, 44, 34, 0.9)) 49.5%, 
        var(--burn-c2, rgba(16, 185, 129, 1)) 50%, 
        var(--burn-c3, rgba(52, 211, 153, 0.8)) 50.2%,
        transparent 51%
      ),
      linear-gradient(226deg, 
        transparent 48.5%, 
        rgba(2, 44, 34, 0.95) 49%, 
        var(--burn-c1, rgba(2, 44, 34, 0.9)) 49.5%, 
        var(--burn-c2, rgba(16, 185, 129, 1)) 50%, 
        var(--burn-c3, rgba(52, 211, 153, 0.8)) 50.2%,
        transparent 51%
      );
    background-size: 300% 300%;
    background-position: 100% 0%;
    mix-blend-mode: normal;
    filter: drop-shadow(0 0 8px var(--burn-c2, rgba(16, 185, 129, 0.8))) blur(0.5px);
    animation: burn-fire-scan 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    will-change: background-position, opacity;
  }
  
  /* === АНИМАЦИИ ФОНА === */
  @keyframes esoteric-slow-drift-1 {
    0%   { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  @keyframes esoteric-slow-drift-2 {
    0%   { transform: rotate(360deg); }
    100% { transform: rotate(0deg); }
  }
  
  /* === АНИМАЦИИ ДЛЯ СВЕТОВОГО ШАРА (DOCK ПАНЕЛИ) === */
  @keyframes scan-vertical {
    0%, 10% { top: 5%; opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    90%, 100% { top: 95%; opacity: 0; }
  }
  @keyframes scan-horizontal {
    0%, 10% { left: 5%; opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    90%, 100% { left: 95%; opacity: 0; }
  }

  /* === ПРЕМИУМ-БЛИК ДЛЯ СТАРТОВОЙ КАРТОЧКИ === */
  @keyframes premium-sweep {
    0% { transform: translateX(-100%) skewX(-20deg); }
    50%, 100% { transform: translateX(150%) skewX(-20deg); }
  }

  /* === ПЛАВНОЕ ЗАТУХАНИЕ ДЛЯ СКРОЛЛА ОТЗЫВОВ === */
  .mask-image-bottom {
    -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
    mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
  }

  /* === АНИМАЦИЯ ЭКВАЛАЙЗЕРА ДЛЯ АУДИО === */
  @keyframes equalize {
    0%, 100% { height: 4px; }
    50% { height: 16px; }
  }
  .audio-bar {
    width: 3px;
    background-color: #34d399; /* text-emerald-400 */
    border-radius: 2px;
    animation: equalize 1s infinite ease-in-out;
  }

  /* === ИНТЕРАКТИВНЫЙ ШЛЕЙФ ЗА КУРСОРОМ === */
  @keyframes trail-fade {
    0% { opacity: 0.8; transform: scale(1) translate(-50%, -50%); }
    100% { opacity: 0; transform: scale(0.1) translate(-50%, -50%); }
  }
  .trail-particle {
    position: fixed;
    pointer-events: none;
    background: rgba(16, 185, 129, 0.8);
    box-shadow: 0 0 10px rgba(16, 185, 129, 0.6), 0 0 20px rgba(4, 120, 87, 0.4);
    border-radius: 50%;
    width: 8px;
    height: 8px;
    animation: trail-fade 0.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
    z-index: 9999;
  }
`;

// ==========================================
// 🪄 КОМПОНЕНТ ЭФФЕКТА СГОРАНИЯ (УМНАЯ ЦВЕТОВАЯ ПОДСТРОЙКА)
// ==========================================

const BurnRevealImage = ({ src, className, style, imgClassName = "", burnColor = "emerald", startBurn = true, children }) => {
  const [burnFinished, setBurnFinished] = useState(false);

  useEffect(() => {
    setBurnFinished(false);
  }, [src, startBurn]);

  // Цветовые темы огня (c1 - пепел/край, c2 - основной огонь, c3 - яркая вспышка)
  const themes = {
    default: { c1: 'rgba(220, 38, 38, 0.9)', c2: 'rgba(250, 150, 0, 1)', c3: 'rgba(255, 220, 50, 0.8)' },
    emerald: { c1: 'rgba(2, 44, 34, 0.9)', c2: 'rgba(16, 185, 129, 1)', c3: 'rgba(52, 211, 153, 0.8)' } // Изумрудный (Светлана)
  };
  
  const t = themes[burnColor] || themes.emerald;

  return (
    <div className={`absolute inset-0 pointer-events-none rounded-[2.5rem] ${className}`} style={{ ...style, clipPath: 'inset(0 round 2.5rem)', WebkitClipPath: 'inset(0 round 2.5rem)' }}>
      {/* 1. Слой самого фото (плавное проявление) */}
      <div 
        className={`absolute inset-0 bg-cover bg-center rounded-[2.5rem] ${imgClassName} ${startBurn ? 'smooth-mask-wipe' : 'opacity-0'}`}
        style={{ backgroundImage: `url(${src})` }}
      >
        {/* Затемнение теперь внутри фото, чтобы огонь был поверх него! */}
        {children}
      </div>
      {/* 2. Эффект линии огня и тлеющего края с кастомными цветами */}
      {startBurn && !burnFinished && (
        <div 
          className="absolute inset-0 burn-fire-edge rounded-[2.5rem]" 
          style={{
            '--burn-c1': t.c1,
            '--burn-c2': t.c2,
            '--burn-c3': t.c3,
          }}
          onAnimationEnd={() => setBurnFinished(true)}
        />
      )}
    </div>
  );
};

// ==========================================
// ШАБЛОНЫ ВИЗИТОК (4 направления)
// ==========================================

// 0. БОСС / СОЗДАТЕЛЬ 
const CreatorCard = ({ lang, view, setView, isScrollingRef, scrollTimeoutRef }) => {
  const handlePromoClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Сразу перекидываем в Telegram с готовым текстом
    window.location.href = CONTENT[lang].leadMagnet.link;
  };

  return (
    <>
      {/* ЛИЦЕВАЯ СТОРОНА */}
      <div className="absolute inset-0 w-full h-full card-backface-hidden rounded-[2.5rem] shadow-[0_20px_50px_rgba(2,26,22,0.6)] overflow-hidden bg-[#021a16] text-white flex flex-col p-6 group-hover:shadow-[0_20px_80px_rgba(2,26,22,0.8)] transition-shadow duration-700 @container">
        
        {/* === ЭФФЕКТ ШЕЛКА (Виден 1 секунду до проявления фото) === */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#021a16] via-[#0a4a3e]/80 to-[#010e0b]"></div>
        <div className="absolute -top-[10%] -left-[20%] w-[80%] h-[130%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#15816b]/40 via-[#0a4a3e]/20 to-transparent sm:blur-[45px] transform rotate-[15deg]"></div>
        <div className="absolute -top-[20%] left-[30%] w-[40%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#24ad91]/25 via-[#15816b]/10 to-transparent sm:blur-[30px] transform rotate-[25deg]"></div>
        <div className="absolute top-[10%] -right-[10%] w-[70%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#15816b]/30 via-[#0a4a3e]/10 to-transparent sm:blur-[50px] transform -rotate-[15deg]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#010e0b]/90 via-transparent to-[#010e0b]/60"></div>
        
        {/* ТЕМНЫЙ ПОЛУПРОЗРАЧНЫЙ ГРАДИЕНТ (Лежит под фото) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black from-0% via-black/80 via-[15%] to-transparent to-[30%] pointer-events-none z-0 rounded-[2.5rem]"></div>

        {/* ЗАМЕНА СТАТИЧНОГО ФОНА НА СГОРАЮЩИЙ (Изумрудный огонь) ПОВЕРХ ВСЕХ СЛОЕВ */}
        <BurnRevealImage src={CONTENT[lang].creator.bgImage} className="grayscale-[0.2]" burnColor="emerald" startBurn={true}>
          {/* ЗАТЕМНЕНИЕ ПОВЕРХ ФОТО ДЛЯ ИДЕАЛЬНОЙ ЧИТАЕМОСТИ ТЕКСТА (ТОЛЬКО ВНИЗУ) */}
          <div className="absolute bottom-0 inset-x-0 h-[65%] bg-gradient-to-t from-[#01140b] via-[#01140b]/80 to-transparent pointer-events-none z-0 rounded-b-[2.5rem]"></div>
        </BurnRevealImage>

        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="flex justify-between items-start">
            <div className="bg-black/40 backdrop-blur-md px-[clamp(0.55rem,2.6cqw,0.8rem)] py-[clamp(0.25rem,1.2cqw,0.375rem)] rounded-full border border-emerald-400/40 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
              <Crown className="w-[clamp(0.7rem,3cqw,0.85rem)] h-[clamp(0.7rem,3cqw,0.85rem)] text-emerald-400" />
              <span className="text-[clamp(0.5rem,2.2cqw,0.625rem)] font-serif tracking-widest uppercase text-emerald-200/90">{CONTENT[lang].creator.badge}</span>
            </div>
            <Compass className="w-[clamp(1.6rem,7.5cqw,2.1rem)] h-[clamp(1.6rem,7.5cqw,2.1rem)] text-emerald-300/60 drop-shadow-[0_0_10px_rgba(6,78,59,0.5)]" />
          </div>

          <div className="text-center pb-2">
            <h2 className="flex flex-col items-center justify-center mb-2 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              <span className="text-[clamp(1.45rem,7.5cqw,2.05rem)] leading-tight font-sans font-bold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 via-white to-emerald-200 mb-1">
                {CONTENT[lang].creator.name1}
              </span>
              <span className="text-[clamp(1.45rem,7.5cqw,2.05rem)] leading-tight font-sans font-bold uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-emerald-100 via-white to-emerald-200">
                {CONTENT[lang].creator.name2}
              </span>
            </h2>
            <div className="flex flex-col items-center gap-3 mt-3">
              <p className="font-serif text-[clamp(0.6875rem,3.2cqw,0.85rem)] text-emerald-100/70 italic tracking-wider max-w-[80%] mx-auto">
                "{CONTENT[lang].creator.quote1} {CONTENT[lang].creator.quote2}"
              </p>
              
              {/* ПЛАШКА "Организатор туров | Цифровой психолог" В ОДНУ СТРОКУ */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-black/50 backdrop-blur-md px-[clamp(0.65rem,3cqw,1rem)] py-[clamp(0.375rem,1.8cqw,0.5rem)] rounded-full border border-emerald-400/40 mt-1 shadow-[0_0_15px_rgba(0,0,0,0.5)] w-max mx-auto">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)] shrink-0"></span>
                <span className="text-[clamp(0.47rem,2.2cqw,0.6rem)] font-bold uppercase tracking-[0.1em] text-emerald-200/90 leading-tight text-center whitespace-nowrap">
                  {CONTENT[lang].creator.role} 
                  <span className="text-emerald-500/50 mx-1 sm:mx-1.5 text-[9px] font-light">|</span> 
                  {CONTENT[lang].creator.status}
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* ОБРАТНАЯ СТОРОНА (GlassOS / Vertical Left Dock) */}
      <div className="absolute inset-0 w-full h-full card-backface-hidden rounded-[2.5rem] shadow-[0_20px_50px_rgba(2,26,22,0.6)] overflow-hidden bg-[#021a16] flex flex-row p-[clamp(0.75rem,3.5cqw,1.1rem)] gap-[clamp(0.65rem,3cqw,1rem)] text-white border border-[#15816b]/40 @container" style={{ transform: 'rotateY(180deg)' }}>
        
        {/* === ГЛУБОКИЙ ШЕЛКОВЫЙ ФОН (В точности как на фото: лоск и дорогой изумруд) === */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[2.5rem] z-0">
          {/* Мягкий базовый градиент */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#021a16] via-[#0a4a3e]/80 to-[#010e0b]"></div>
          
          {/* Широкая левая шелковая волна */}
          <div className="absolute -top-[10%] -left-[20%] w-[80%] h-[130%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#15816b]/50 via-[#0a4a3e]/20 to-transparent sm:blur-[45px] transform rotate-[15deg]"></div>
          
          {/* Узкий яркий блик по центру (складка шелка) */}
          <div className="absolute -top-[20%] left-[30%] w-[40%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#2bb09a]/30 via-[#15816b]/15 to-transparent sm:blur-[30px] transform rotate-[25deg] sm:animate-pulse" style={{ animationDuration: '4s' }}></div>
          
          {/* Правая мягкая волна */}
          <div className="absolute top-[10%] -right-[10%] w-[70%] h-[120%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#15816b]/40 via-[#0a4a3e]/10 to-transparent sm:blur-[50px] transform -rotate-[15deg]"></div>
          
          {/* Затемнение по краям для объема ткани */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#010e0b] via-transparent to-[#010e0b]/70 opacity-90"></div>
        </div>

        {/* === ЛЕВАЯ ПАНЕЛЬ (DOCK) === */}
        <div 
          className="relative z-50 flex flex-col items-center justify-between bg-[#021a12]/90 sm:backdrop-blur-xl py-[clamp(0.55rem,2.4cqw,0.85rem)] px-[clamp(0.3rem,1.4cqw,0.45rem)] rounded-[2rem] border border-emerald-500/30 shadow-[0_10px_40px_rgba(6,78,59,0.5)] w-[clamp(2.9rem,13cqw,3.55rem)] shrink-0 no-tilt cursor-default"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Световой шар */}
          <div className="absolute left-1/2 -translate-x-1/2 w-6 h-6 bg-emerald-500/40 rounded-full blur-[6px] shadow-[0_0_15px_rgba(16,185,129,0.6)] pointer-events-none z-0" style={{ animation: 'scan-vertical 4s ease-in-out infinite' }}></div>

          <div className="flex flex-col gap-[clamp(0.26rem,1.45cqw,0.48rem)] w-full items-center relative z-10">
            {[
              { id: 'profile', icon: UserCircle2 },
              { id: 'nano', icon: Brain },
              { id: 'pro', icon: Zap },
              { id: 'ultra', icon: Heart },
              { id: 'calendar', icon: CalendarDays },
              { id: 'mentoring', icon: Award, special: 'gold' }, // Отмечено золотым стилем и новой иконкой!
              { id: 'game', icon: Diamond },
              { id: 'tech', icon: Plane },
              { id: 'lead', icon: Gift },
            ].map((item) => {
              const isGold = item.special === 'gold';
              const activeBg = isGold 
                ? 'bg-gradient-to-br from-yellow-600 to-yellow-400 text-white shadow-[0_0_15px_rgba(234,179,8,0.5)] scale-105' 
                : 'bg-gradient-to-br from-emerald-600 to-emerald-400 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)] scale-105';
              const inactiveBg = isGold 
                ? 'text-yellow-500/70 hover:text-yellow-300 hover:bg-yellow-900/30' 
                : 'text-emerald-400/60 hover:text-emerald-200 hover:bg-emerald-900/40';

              return (
                <button 
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`relative w-[clamp(2rem,9.4cqw,2.45rem)] aspect-square rounded-full transition-all duration-300 flex items-center justify-center shrink-0 ${view === item.id ? activeBg : inactiveBg}`}
                >
                  <item.icon className="w-[clamp(1.1rem,5cqw,1.32rem)] h-[clamp(1.1rem,5cqw,1.32rem)]" />
                </button>
              );
            })}
          </div>
          
          <div className="w-full flex flex-col items-center gap-[clamp(0.35rem,1.6cqw,0.55rem)] relative z-10 mt-[clamp(0.35rem,1.6cqw,0.55rem)] shrink-0">
            <div className="w-5 h-[1px] bg-emerald-900/60"></div>
            <button 
              onClick={() => setView('reviews')}
              className={`w-[clamp(2rem,9.4cqw,2.45rem)] aspect-square rounded-full transition-all duration-300 flex items-center justify-center shrink-0 ${view === 'reviews' ? 'bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)] scale-105' : 'text-emerald-400/60 hover:text-emerald-200 hover:bg-emerald-900/40'}`}
            >
              <Star className="w-[clamp(1.1rem,5cqw,1.32rem)] h-[clamp(1.1rem,5cqw,1.32rem)]" />
            </button>
          </div>
        </div>

        {/* === ПРАВАЯ ЧАСТЬ (КОНТЕНТ) === */}
        <div 
          className="relative z-10 flex-1 flex flex-col h-full overflow-hidden"
          onScrollCapture={() => {
            if (isScrollingRef) isScrollingRef.current = true;
            if (scrollTimeoutRef) {
              clearTimeout(scrollTimeoutRef.current);
              scrollTimeoutRef.current = setTimeout(() => {
                isScrollingRef.current = false;
              }, 250);
            }
          }}
          onTouchMove={() => {
            if (isScrollingRef) isScrollingRef.current = true;
            if (scrollTimeoutRef) {
              clearTimeout(scrollTimeoutRef.current);
              scrollTimeoutRef.current = setTimeout(() => {
                isScrollingRef.current = false;
              }, 250);
            }
          }}
        >
          <div className="relative flex-1 w-full overflow-hidden">

            {/* 1. ФИЛОСОФИЯ */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'profile' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <UserCircle2 className="w-4 h-4 text-emerald-300" />
              </div>
              <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider mb-2.5">{CONTENT[lang].views.profile.title}</h3>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)]">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.profile.desc}
                </p>
              </div>
              <a href={CONTENT[lang].creator.websiteLink} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="no-tilt mt-3 bg-gradient-to-r from-emerald-950 to-black border border-emerald-500/50 hover:border-emerald-400/60 text-emerald-200 text-[clamp(0.6rem,2.5cqw,0.72rem)] uppercase tracking-[0.2em] py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] w-fit mx-auto group shrink-0">
                 <Globe className="w-3.5 h-3.5 text-emerald-400 group-hover:animate-pulse" />
                 {CONTENT[lang].creator.websiteText}
              </a>
            </div>

            {/* 2. ТАРИФ NANO */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'nano' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Brain className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.nano.title}</h3>
                {/* БЕЙДЖ ВРЕМЕНИ ТЕПЕРЬ ПОД ЗАГОЛОВКОМ */}
                {CONTENT[lang].views.nano.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-emerald-300 bg-emerald-900/50 border border-emerald-400/30 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(6,78,59,0.5)]">
                    {CONTENT[lang].views.nano.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.nano.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.nano.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] whitespace-nowrap">{CONTENT[lang].views.nano.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 3. ТАРИФ PRO */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'pro' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Zap className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.pro.title}</h3>
                {CONTENT[lang].views.pro.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-emerald-300 bg-emerald-900/50 border border-emerald-400/30 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(6,78,59,0.5)]">
                    {CONTENT[lang].views.pro.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.pro.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.pro.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] whitespace-nowrap">{CONTENT[lang].views.pro.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 4. ТАРИФ ULTRA */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'ultra' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Heart className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.ultra.title}</h3>
                {CONTENT[lang].views.ultra.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-emerald-300 bg-emerald-900/50 border border-emerald-400/30 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(6,78,59,0.5)]">
                    {CONTENT[lang].views.ultra.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.ultra.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.ultra.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] whitespace-nowrap">{CONTENT[lang].views.ultra.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 5. КАЛЕНДАРЬ УСПЕХА */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'calendar' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <CalendarDays className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.calendar.title}</h3>
                {CONTENT[lang].views.calendar.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-emerald-300 bg-emerald-900/50 border border-emerald-400/30 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(6,78,59,0.5)]">
                    {CONTENT[lang].views.calendar.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.calendar.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.calendar.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] whitespace-nowrap">{CONTENT[lang].views.calendar.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 6. СОПРОВОЖДЕНИЕ (ЗОЛОТАЯ VIP ВЕРСИЯ) */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'mentoring' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-yellow-900/20 border border-yellow-500/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(234,179,8,0.2)] shrink-0">
                <Award className="w-4 h-4 text-yellow-400" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-yellow-100 tracking-wider">{CONTENT[lang].views.mentoring.title}</h3>
                {CONTENT[lang].views.mentoring.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-yellow-300 bg-yellow-900/40 border border-yellow-500/40 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(234,179,8,0.3)]">
                    {CONTENT[lang].views.mentoring.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-yellow-950/30 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-yellow-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-yellow-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.mentoring.desc}
                </p>
                <div className="pt-2.5 border-t border-yellow-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[8px] sm:text-[9px] text-yellow-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.mentoring.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-yellow-400 drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] whitespace-nowrap">{CONTENT[lang].views.mentoring.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 7. ИГРА «ФИНАНСЫ» */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'game' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Diamond className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.game.title}</h3>
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.game.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex flex-col gap-1.5 shrink-0">
                  {CONTENT[lang].views.game.formats.map((format) => (
                    <div
                      key={format.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/60 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">
                        {format.label}
                      </span>
                      <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] tabular-nums whitespace-nowrap">
                        {format.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 8. ТУРЫ ДЛЯ ЖЕНЩИН */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'tech' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Plane className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="flex flex-col items-start gap-1 mb-2.5 shrink-0">
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.tech.title}</h3>
                {CONTENT[lang].views.tech.duration && (
                  <span className="text-[8px] uppercase tracking-widest text-emerald-300 bg-emerald-900/50 border border-emerald-400/30 px-2 py-0.5 rounded-md whitespace-nowrap shadow-[0_0_10px_rgba(6,78,59,0.5)]">
                    {CONTENT[lang].views.tech.duration}
                  </span>
                )}
              </div>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex flex-col gap-3 min-h-0 overflow-y-auto hide-scrollbar">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].views.tech.desc}
                </p>
                <div className="pt-2.5 border-t border-emerald-500/20 flex items-center justify-between shrink-0">
                   <span className="text-[clamp(0.56rem,2.5cqw,0.68rem)] text-emerald-200/50 uppercase tracking-normal sm:tracking-widest shrink-0 mr-1">{CONTENT[lang].views.tech.priceLabel}</span>
                   <div className="flex items-center gap-2 overflow-hidden">
                     <span className="text-[clamp(0.76rem,3.5cqw,0.92rem)] font-bold text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)] whitespace-nowrap">{CONTENT[lang].views.tech.price}</span>
                   </div>
                </div>
              </div>
            </div>

            {/* 9. ЛИД-МАГНИТ (SECRET OFFER) */}
            <div className={`absolute inset-0 flex flex-col justify-center transition-all duration-500 ease-in-out ${view === 'lead' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,78,59,0.3)] shrink-0">
                <Gift className="w-4 h-4 text-emerald-300 animate-bounce" />
              </div>
              <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider mb-2.5">{CONTENT[lang].leadMagnet.title}</h3>
              <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] mb-4">
                <p className="font-serif text-[clamp(0.78rem,3.65cqw,0.94rem)] text-emerald-100/80 leading-relaxed whitespace-pre-line">
                  {CONTENT[lang].leadMagnet.description}
                </p>
              </div>
              <button 
                onClick={handlePromoClick} 
                className="no-tilt w-full bg-gradient-to-r from-emerald-700 to-emerald-500 hover:from-emerald-600 hover:to-emerald-400 text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-normal sm:tracking-widest py-3.5 px-2 rounded-xl flex items-center justify-center transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] border border-emerald-400/50 group shrink-0 whitespace-nowrap"
              >
                <Crown className="w-3.5 h-3.5 mr-1.5 sm:mr-2 text-emerald-200 group-hover:scale-110 transition-transform shrink-0" />
                <span className="truncate">{CONTENT[lang].leadMagnet.buttonText}</span>
              </button>
            </div>

            {/* 10. ОТЗЫВЫ */}
            <div className={`absolute inset-0 flex flex-col pt-2 transition-all duration-500 ease-in-out ${view === 'reviews' ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
              <div className="flex items-center gap-3 mb-3 shrink-0">
                <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/30 border border-emerald-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(6,78,59,0.3)]">
                  <Star className="w-4 h-4 text-emerald-300" />
                </div>
                <h3 className="text-[clamp(1.12rem,5.8cqw,1.45rem)] leading-tight font-serif font-light text-emerald-100 tracking-wider">{CONTENT[lang].views.reviewsTitle}</h3>
              </div>
              
              <div className="flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-2.5 pb-10 pr-1 mask-image-bottom">
                
                {/* Отзыв 1: Виктория */}
                <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative shrink-0">
                  <div className="flex justify-between items-center mb-1.5 px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-emerald-200/90 font-medium">{CONTENT[lang].views.reviews[0].name}</span>
                      {CONTENT[lang].views.reviews[0].date && <span className="text-[8px] text-emerald-500/60">{CONTENT[lang].views.reviews[0].date}</span>}
                    </div>
                    <div className="flex gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                    </div>
                  </div>
                  <p className="font-serif text-[10px] text-emerald-100/80 leading-relaxed italic px-1 whitespace-pre-line">
                    {CONTENT[lang].views.reviews[0].text}
                  </p>
                </div>

                {/* Отзыв 2: Алексей */}
                <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative shrink-0">
                  <div className="flex justify-between items-center mb-1.5 px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-emerald-200/90 font-medium">{CONTENT[lang].views.reviews[1].name}</span>
                      {CONTENT[lang].views.reviews[1].date && <span className="text-[8px] text-emerald-500/60">{CONTENT[lang].views.reviews[1].date}</span>}
                    </div>
                    <div className="flex gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                    </div>
                  </div>
                  <p className="font-serif text-[10px] text-emerald-100/80 leading-relaxed italic px-1 whitespace-pre-line">
                    {CONTENT[lang].views.reviews[1].text}
                  </p>
                </div>

                {/* Отзыв 3: Мария */}
                <div className="bg-gradient-to-br from-black/60 to-emerald-950/40 sm:backdrop-blur-md p-[clamp(0.7rem,3.2cqw,0.95rem)] rounded-2xl border border-emerald-500/20 shadow-[0_4px_20px_rgba(0,0,0,0.4)] relative shrink-0">
                  <div className="flex justify-between items-center mb-1.5 px-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-emerald-200/90 font-medium">{CONTENT[lang].views.reviews[2].name}</span>
                      {CONTENT[lang].views.reviews[2].date && <span className="text-[8px] text-emerald-500/60">{CONTENT[lang].views.reviews[2].date}</span>}
                    </div>
                    <div className="flex gap-0.5">
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                      <Star className="w-2.5 h-2.5 fill-emerald-400 text-emerald-400" />
                    </div>
                  </div>
                  <p className="font-serif text-[10px] text-emerald-100/80 leading-relaxed italic px-1 whitespace-pre-line">
                    {CONTENT[lang].views.reviews[2].text}
                  </p>
                </div>

              </div>
            </div>

          </div>

          {/* Кнопка записи (Главная кнопка) АДАПТАЦИЯ ДЛЯ УЗКИХ ЭКРАНОВ */}
          {view !== 'lead' && (
            <div 
              className="mt-3 w-full no-tilt cursor-default relative z-20 flex flex-col gap-2 shrink-0"
              onClick={(e) => e.stopPropagation()}
            >
              <a href={CONTENT[lang].views[view]?.actionLink || CONTENT[lang].creator.actionLink} className="w-full bg-gradient-to-r from-[#064e3b] to-black sm:backdrop-blur-md text-emerald-100 font-serif text-[clamp(0.62rem,2.85cqw,0.75rem)] uppercase tracking-normal sm:tracking-[0.1em] py-[clamp(0.75rem,3.2cqw,1rem)] px-1.5 sm:px-2 rounded-2xl flex items-center justify-center gap-1 sm:gap-1.5 hover:from-[#047857] transition-all shadow-[0_0_25px_rgba(6,78,59,0.3)] border border-emerald-500/40 group active:scale-95 whitespace-nowrap overflow-hidden">
                <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 group-hover:scale-110 transition-transform shrink-0" />
                <span className="truncate">{CONTENT[lang].views[view]?.actionText || CONTENT[lang].creator.actionText} &rarr;</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

// ==========================================
// ОСНОВНОЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ
// ==========================================

const App = () => {
  const [lang, setLang] = useState('ru'); // Состояние текущего языка
  const [view, setView] = useState('profile'); // Состояние текущей вкладки (поднято из CreatorCard)
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [sparks, setSparks] = useState([]);
  const [showShare, setShowShare] = useState(false); // Состояние для модального окна
  const [showPwaPrompt, setShowPwaPrompt] = useState(false); // Состояние для iOS плашки PWA
  const [copied, setCopied] = useState(false);       // Состояние для копирования ссылки
  const [isAudioPlaying, setIsAudioPlaying] = useState(false); // Состояние аудио
  const cardRef = useRef(null);
  const audioCtxRef = useRef(null); // Реф для аудио контекста (чтобы звук не пропадал)
  const audioRef = useRef(null); // Надежный реф для HTML5 аудио
  const isFlippingRef = useRef(false); // Реф для блокировки наклона во время переворота
  const isScrollingRef = useRef(false); // Реф для блокировки переворота во время скролла
  const scrollTimeoutRef = useRef(null); // Реф таймера для сброса скролла
  
  // РЕФЫ ДЛЯ ОПТИМИЗАЦИИ (Устранение лагов от движений)
  const globalMoveRafRef = useRef(null);
  const pointerMoveRafRef = useRef(null);
  const tiltRafRef = useRef(null);
  const bgSphere1Ref = useRef(null); // Реф для первого фонового шара
  const bgSphere2Ref = useRef(null); // Реф для второго фонового шара

  // Инициализация Яндекс.Метрики
  useEffect(() => {
    const ymId = CONTENT.analytics.yandexMetricaId;
    if (!ymId) return;

    (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
    (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

    window.ym(ymId, "init", {
         clickmap:true,
         trackLinks:true,
         accurateTrackBounce:true,
         webvisor:true
    });
  }, []);

  const toggleGreetingAudio = (e) => {
    e.stopPropagation(); 
    
    const audio = audioRef.current;
    if (!audio) return;
    
    if (audio.paused) {
      audio.volume = 1.0;
      audio.muted = false;
      
      // Пробуем штатно запустить звук
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(err => {
          console.warn("Safari blocked play, applying fallback:", err);
          // СПАСИТЕЛЬНЫЙ ФОЛБЭК ДЛЯ iOS: 
          // Если Safari заартачился (из-за чего не было ни звука, ни эквалайзера),
          // мы жестко пинаем плеер и заставляем его играть.
          audio.load();
          audio.play().catch(e => console.error("Fatal audio error:", e));
        });
      }
    } else {
      audio.pause();
    }
  };

  // Глобальный параллакс фона (Живые сферы)
  useEffect(() => {
    const handleGlobalMove = (e) => {
      if (globalMoveRafRef.current) cancelAnimationFrame(globalMoveRafRef.current);
      
      globalMoveRafRef.current = requestAnimationFrame(() => {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        // Вычисляем смещение от центра экрана (максимум 80px)
        const x = (clientX / window.innerWidth - 0.5) * 80;
        const y = (clientY / window.innerHeight - 0.5) * 80;
        
        // Инвертируем (-x, -y), чтобы фон плыл в противоположную от курсора сторону
        // Применяем стили напрямую к DOM, минуя React State (УБИРАЕТ ЛАГИ!)
        if (bgSphere1Ref.current) {
          bgSphere1Ref.current.style.transform = `translate(${-x}px, ${-y}px)`;
        }
        if (bgSphere2Ref.current) {
          bgSphere2Ref.current.style.transform = `translate(${-x * 1.5}px, ${-y * 1.5}px)`;
        }
      });
    };

    window.addEventListener('mousemove', handleGlobalMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleGlobalMove);
      if (globalMoveRafRef.current) cancelAnimationFrame(globalMoveRafRef.current);
      if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    };
  }, []);

  // Магнитный 3D наклон за курсором/пальцем
  const handlePointerMove = (e) => {
    // Блокируем наклон, если карточка прямо сейчас переворачивается
    if (isFlippingRef.current || !cardRef.current) return;

    // На оборотной стороне фиксируем карточку ровно, без 3D-наклона и блика
    if (isFlipped) {
      if (tiltRafRef.current) {
        cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
      }
      setRotate({ x: 0, y: 0 });
      setGlare(prev => ({ ...prev, opacity: 0 }));
      return;
    }

    // ФИКС СКРОЛЛА: Сбрасываем наклон, если пользователь в данный момент листает контент
    if (isScrollingRef.current) {
      if (tiltRafRef.current) {
        cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
      }
      setRotate({ x: 0, y: 0 });
      setGlare(prev => ({ ...prev, opacity: 0 }));
      return;
    }

    // БЛОКИРОВКА 3D ДВИЖЕНИЯ В РАЗДЕЛЕ "ПОДАРОК"
    if (view === 'lead') {
      if (tiltRafRef.current) {
        cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
      }
      setRotate({ x: 0, y: 0 });
      setGlare(prev => ({ ...prev, opacity: 0 }));
      return;
    }
    
    // Исключение для интерактивных зон (чтобы удобно было читать и нажимать)
    if (e.target.closest('.no-tilt')) {
      if (tiltRafRef.current) {
        cancelAnimationFrame(tiltRafRef.current);
        tiltRafRef.current = null;
      }
      setRotate({ x: 0, y: 0 });
      setGlare(prev => ({ ...prev, opacity: 0 }));
      return;
    }
    
    // Поддержка как мыши, так и тач-событий
    const clientX = e.touches ? e.touches[0]?.clientX : e.clientX;
    const clientY = e.touches ? e.touches[0]?.clientY : e.clientY;
    if (clientX == null || clientY == null) return;

    if (tiltRafRef.current) cancelAnimationFrame(tiltRafRef.current);
    tiltRafRef.current = requestAnimationFrame(() => {
      tiltRafRef.current = null;
      if (isFlippingRef.current || isScrollingRef.current || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Максимальный угол наклона увеличен с 15 до 25 градусов для большей подвижности
      const rotateX = ((y - centerY) / centerY) * -25;
      const rotateY = ((x - centerX) / centerX) * 25;
      
      // Вычисляем позицию блика (в процентах)
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;
      
      setRotate({ x: rotateX, y: rotateY });
      setGlare({ x: glareX, y: glareY, opacity: 1 });
    });
  };

  // Сброс наклона, когда курсор уходит
  const handlePointerLeave = () => {
    if (tiltRafRef.current) {
      cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    if (isFlippingRef.current) return;
    setRotate({ x: 0, y: 0 });
    setGlare(prev => ({ ...prev, opacity: 0 }));
  };

  const playFlipSound = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      
      // Создаем контекст только один раз, чтобы браузер его не блокировал со временем
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume(); // Возобновляем, если браузер усыпил контекст
      }

      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Создаем мягкий звук "взмаха" или "карточки"
      osc.type = 'sine';
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.15);

      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.05);
      gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.15);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      // Игнорируем ошибки (если автоплей заблокирован браузером)
    }
  };

  const handleFlip = () => {
    // ЕСЛИ ЧЕЛОВЕК СКРОЛЛИТ ОТЗЫВЫ ИЛИ ТЕКСТ — БЛОКИРУЕМ ПЕРЕВОРОТ!
    if (isScrollingRef.current) return;

    // Звук переворота (саунд-дизайн)
    playFlipSound();
    
    // Блокируем магнитный наклон и выравниваем карточку ровно при перевороте
    if (tiltRafRef.current) {
      cancelAnimationFrame(tiltRafRef.current);
      tiltRafRef.current = null;
    }
    isFlippingRef.current = true;
    setRotate({ x: 0, y: 0 });
    setGlare(prev => ({ ...prev, opacity: 0 }));
    
    // Разблокируем наклон после завершения анимации переворота
    setTimeout(() => { isFlippingRef.current = false; }, 700);

    if (!isFlipped) {
      // Взрыв более яркой и крупной белой пыльцы
      const sparkCount = typeof window !== 'undefined' && window.innerWidth < 640 ? 16 : 35;
      const newSparks = Array.from({ length: sparkCount }).map((_, i) => {
        // Распределяем искры по кругу
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() * 0.5);
        const distance = 80 + Math.random() * 100; // Мягкий стартовый разлет
        return {
          id: Date.now() + i,
          tx: Math.cos(angle) * distance + 'px',
          ty: Math.sin(angle) * distance + 'px',
          wx1: (Math.random() - 0.5) * 100 + 'px',
          wy1: (Math.random() - 0.5) * 100 + 'px',
          wx2: (Math.random() - 0.5) * 200 + 'px',
          wy2: (Math.random() - 0.5) * 200 + 'px',
          wx3: (Math.random() - 0.5) * 300 + 'px',
          wy3: (Math.random() - 0.5) * 300 + 'px',
          wt: (20 + Math.random() * 20) + 's', // Время полета от 20 до 40 секунд!
          size: Math.random() * 2.5 + 1.5 + 'px', // Сделали крупнее (от 1.5px до 4px)
        };
      });
      setSparks(newSparks);
    } else {
      // Очищаем искры при возврате на лицевую сторону
      setSparks([]);
    }

    // Вибрация (Haptic feedback) при поддержке устройством для премиум-ощущений
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      // Двойной мягкий импульс при перевороте карточки
      navigator.vibrate([30, 30, 40]); 
    }
    setIsFlipped(!isFlipped);
  };

  // Функция для получения цвета мобильного свечения в зависимости от шаблона
  const getGlowColor = () => {
    return 'rgba(16,185,129,0.8)'; // Изумрудный насыщенный
  };

  // Получение индивидуальной темы для воздушного модального окна
  const getModalTheme = () => {
    return { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', icon: 'text-emerald-400' }; 
  };

  // Функции для шаринга
  const handleCopy = () => {
    navigator.clipboard.writeText('https://svetlana.appsea.ru');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: CONTENT[lang].ui.shareTitle,
          text: CONTENT[lang].ui.shareText,
          url: 'https://svetlana.appsea.ru',
        });
      } catch (err) {
        console.log('Шаринг отменен');
      }
    } else {
      handleCopy(); // Фолбек для десктопов без поддержки Web Share API
    }
  };

  // Функция для конвертации картинки в Base64 для vCard
  const getBase64Image = async (imgUrl) => {
    try {
      const response = await fetch(imgUrl);
      const blob = await response.blob();
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result.split(',')[1]); 
        reader.readAsDataURL(blob);
      });
    } catch (e) {
      console.error("Ошибка загрузки фото для vCard", e);
      return null;
    }
  };

  // Функция скачивания vCard (контакта)
  const handleDownloadVCard = async () => {
    // Конвертируем картинку bg-creator.jpg в Base64
    let photoBase64 = null;
    let photoStr = "";
    const photoUrl = '/bg-creator.jpg'; // Строго используем этот файл по твоему запросу
    
    try {
      photoBase64 = await getBase64Image(photoUrl);
      if (photoBase64) {
        // Разбиваем base64 на строки (складывание строк) — строгое требование iOS для больших фото
        const foldedBase64 = photoBase64.match(/.{1,75}/g).join('\r\n ');
        photoStr = `PHOTO;TYPE=JPEG;ENCODING=b:\r\n ${foldedBase64}`;
      }
    } catch (e) {
      console.error("Ошибка загрузки фото для vCard", e);
    }

    // Формируем vCard стандарта 3.0
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${CONTENT[lang].creator.name1} ${CONTENT[lang].creator.name2}`,
      `N:${CONTENT[lang].creator.name2};${CONTENT[lang].creator.name1};;;`,
      `ORG:${CONTENT[lang].contact.company}`,
      `TITLE:${CONTENT[lang].contact.title}`,
      `TEL;TYPE=CELL:${CONTENT[lang].contact.phone}`,
      `EMAIL;TYPE=WORK:${CONTENT[lang].contact.email}`,
      `URL:${CONTENT[lang].contact.website}`,
      photoStr,
      `NOTE:${CONTENT[lang].ui.saveContact}`,
      "END:VCARD"
    ].filter(Boolean).join("\r\n"); 

    const fileName = `${CONTENT[lang].creator.name1}_${CONTENT[lang].creator.name2}.vcf`;
    
    // Определяем среду
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    const isAndroid = /Android/.test(navigator.userAgent);
    const isTelegram = /Telegram/i.test(navigator.userAgent || navigator.vendor || window.opera);

    // === ПРЯМОЕ ОТКРЫТИЕ КОНТАКТА В ОС ===
    
    // В Telegram на iOS используем data URI (т.к. Blob блокируется), но фото может быть обрезано из-за лимита длины URL
    if (isIOS && isTelegram) {
      window.location.href = 'data:text/vcard;charset=utf-8,' + encodeURIComponent(vcard);
      return;
    }

    // Для Safari (iOS), Android и ПК используем Blob — надежно передает фото любого размера!
    const mimeType = isAndroid ? 'text/x-vcard;charset=utf-8' : 'text/vcard;charset=utf-8';
    const blob = new Blob([vcard], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // КЛЮЧЕВОЙ ХАК ДЛЯ ANDROID:
    // Мы НАМЕРЕННО не ставим атрибут download для Android.
    if (!isAndroid) {
      link.setAttribute('download', fileName);
    }
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setTimeout(() => window.URL.revokeObjectURL(url), 500);
  };

  return (
    <div translate="no" className="notranslate fixed inset-0 w-full h-full bg-neutral-950 flex flex-col font-sans select-none transition-all duration-500 overflow-hidden justify-center items-center px-3 pt-6 pb-16 sm:px-8 sm:pt-10 sm:pb-20">
      {/* Вставляем глобальные стили */}
      <style>{globalStyles}</style>

      {/* Фоновое свечение приложения (Живые сферы) */}
      <div 
        ref={bgSphere1Ref}
        className="hidden sm:block fixed top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none transition-transform duration-1000 ease-out"
      ></div>
      <div 
        ref={bgSphere2Ref}
        className="hidden sm:block fixed bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none transition-transform duration-1000 ease-out"
      ></div>
      <div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(150vw,50rem)] h-[min(150vw,50rem)] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(16, 185, 129, 0.16) 0%, rgba(16, 185, 129, 0.08) 38%, transparent 70%)' }}
      ></div>

      {/* ТУТ МОЖНО ПОМЕНЯТЬ ЦВЕТ НАДПИСИ НАВЕРХУ: сейчас текст почти прозрачный (text-white/10).
          Если нужно поярче, поменяй класс text-white/10 на text-white/30 или text-emerald-500/50 */}
      <a 
        href="https://appsea.ru" 
        target="_blank" 
        rel="noreferrer" 
        className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 text-white/10 hover:text-emerald-400 text-[8px] sm:text-[9.5px] font-sans font-medium uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-colors duration-500 whitespace-nowrap pointer-events-auto"
      >
        DESIGN & CODE BY ELENA SOTNIKOVA
      </a>

      {/* КОНТЕЙНЕР ВИЗИТКИ (3D Сцена с ограничением высоты для мобилок) */}
      <div 
        className="flex-1 w-full flex justify-center relative z-40 items-center min-h-0"
      >
        <div 
          ref={cardRef}
          className={`relative z-10 w-full aspect-[1/1.6] sm:aspect-[1/1.5] cursor-pointer group touch-none ${isFlipped ? '' : 'animate-float'}`}
          style={{ perspective: '1500px', maxWidth: 'min(26rem, 94vw, 52dvh)' }}
          onClick={handleFlip}
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerLeave}
        >
          {/* Искры (Magic Dust) */}
          {sparks.map(spark => (
            <div
              key={spark.id}
              className="spark-particle"
              style={{
                '--tx': spark.tx,
                '--ty': spark.ty,
                '--wx1': spark.wx1,
                '--wy1': spark.wy1,
                '--wx2': spark.wx2,
                '--wy2': spark.wy2,
                '--wx3': spark.wx3,
                '--wy3': spark.wy3,
                '--wt': spark.wt,
                width: spark.size,
                height: spark.size,
                left: '50%',
                top: '50%',
                marginTop: '-' + (parseFloat(spark.size) / 2) + 'px',
                marginLeft: '-' + (parseFloat(spark.size) / 2) + 'px'
              }}
            />
          ))}

          {/* Обертка для магнитного 3D наклона (следит за мышью/пальцем) */}
          <div
            className="w-full h-full card-preserve-3d transition-transform duration-100 ease-out z-10 relative"
            style={{ transform: isFlipped ? 'rotateX(0deg) rotateY(0deg)' : `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}
          >
            {/* Сама визитка с анимацией вращения (переворот на 180) */}
            <div 
              className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.4,0.2,0.2,1)] card-preserve-3d"
              style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
            >
              <div
                className="absolute inset-0 rounded-[2.5rem] pointer-events-none card-backface-hidden"
                style={{ boxShadow: `0 0 60px ${getGlowColor()}` }}
              />
              <div
                className="absolute inset-0 rounded-[2.5rem] pointer-events-none card-backface-hidden"
                style={{ transform: 'rotateY(180deg)', boxShadow: `0 0 60px ${getGlowColor()}` }}
              />

              {/* ПЕРЕДАЕМ ВЫБРАННЫЙ ЯЗЫК, СОСТОЯНИЕ И РЕФЫ В КАРТОЧКУ */}
              <CreatorCard 
                lang={lang} 
                view={view}
                setView={setView}
                isScrollingRef={isScrollingRef}
                scrollTimeoutRef={scrollTimeoutRef}
              />

              {/* === ЭФФЕКТЫ СВЕЧЕНИЯ И БЛИКОВ (ЖИДКОЕ СТЕКЛО) === */}

              {/* Лицевая сторона: Жидкое стекло (Liquid Glass) */}
              <div 
                className="absolute inset-0 w-full h-full rounded-[2.5rem] pointer-events-none transition-opacity duration-300 card-backface-hidden"
                style={{
                  background: `
                    radial-gradient(farthest-corner circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.8) 10%, rgba(255, 255, 255, 0) 60%),
                    linear-gradient(${glare.x + glare.y}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 70%)
                  `,
                  boxShadow: `
                    inset ${rotate.y}px ${-rotate.x}px 20px rgba(255, 255, 255, 0.4),
                    inset ${-rotate.y * 1.5}px ${rotate.x * 1.5}px 40px rgba(255, 255, 255, 0.15)
                  `,
                  mixBlendMode: 'overlay',
                  opacity: glare.opacity ? Math.max(0.4, glare.opacity) : 0,
                  zIndex: 50,
                }}
              />

              {/* Обратная сторона: Жидкое стекло (Liquid Glass) */}
              <div 
                className="absolute inset-0 w-full h-full rounded-[2.5rem] pointer-events-none transition-opacity duration-300 card-backface-hidden"
                style={{
                  transform: 'rotateY(180deg) translateZ(0)',
                  background: `
                    radial-gradient(farthest-corner circle at ${100 - glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.8) 10%, rgba(255, 255, 255, 0) 60%),
                    linear-gradient(${100 - glare.x + glare.y}deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 70%)
                  `,
                  boxShadow: `
                    inset ${-rotate.y}px ${-rotate.x}px 20px rgba(255, 255, 255, 0.4),
                    inset ${rotate.y * 1.5}px ${rotate.x * 1.5}px 40px rgba(255, 255, 255, 0.15)
                  `,
                  opacity: glare.opacity ? Math.max(0.4, glare.opacity) : 0,
                  mixBlendMode: 'overlay',
                  zIndex: 50,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* === ПАНЕЛЬ С КНОПКАМИ (Центрированная внизу, на десктопе опущена ниже) === */}
      <div className="fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6">

        {/* СКРЫТЫЙ HTML5 АУДИО ПЛЕЕР (Самый надежный метод для всех устройств) */}
        <audio
          ref={audioRef}
          src={CONTENT[lang].creator.audioGreeting}
          preload="none"
          playsInline
          onPlay={() => setIsAudioPlaying(true)}
          onPause={() => setIsAudioPlaying(false)}
          onEnded={() => setIsAudioPlaying(false)}
          style={{ display: 'none' }}
        />

        {/* КНОПКА ГОЛОСОВОГО ПРИВЕТСТВИЯ */}
        <button
          type="button"
          onClick={toggleGreetingAudio}
          className={`active:scale-90 rounded-full sm:backdrop-blur-md border transition-all duration-300 group touch-manipulation flex items-center justify-center w-10 h-10 ${isAudioPlaying ? 'bg-emerald-900/40 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.3)]' : 'bg-white/5 border-white/10 text-white/40 hover:text-white/90 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]'}`}
          aria-label="Голосовое приветствие"
        >
          {isAudioPlaying ? (
            <div className="flex items-end justify-center gap-[3px] w-full h-4">
              <div className="audio-bar" style={{ animationDelay: '0.0s' }}></div>
              <div className="audio-bar" style={{ animationDelay: '0.3s', height: '12px' }}></div>
              <div className="audio-bar" style={{ animationDelay: '0.6s', height: '16px' }}></div>
              <div className="audio-bar" style={{ animationDelay: '0.2s', height: '10px' }}></div>
            </div>
          ) : (
            <Play className="w-4 h-4 group-hover:scale-110 transition-transform ml-0.5" />
          )}
        </button>

        {/* КНОПКА ПОДЕЛИТЬСЯ */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(15);
            setShowShare(true);
          }}
          className="active:scale-90 rounded-full bg-white/5 sm:backdrop-blur-md border border-white/10 text-white/40 hover:text-white/90 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 group touch-manipulation flex items-center justify-center w-10 h-10"
          aria-label="Поделиться"
        >
          <QrCode className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>

        {/* КНОПКА СОХРАНИТЬ КОНТАКТ (vCard) */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(15);
            handleDownloadVCard();
          }}
          className="active:scale-90 rounded-full bg-white/5 sm:backdrop-blur-md border border-white/10 text-white/40 hover:text-white/90 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300 group touch-manipulation flex items-center justify-center w-10 h-10"
          aria-label="Сохранить контакт"
          title="Сохранить в контакты"
        >
          <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>

      </div>

      {/* МОДАЛЬНОЕ ОКНО ПОДЕЛИТЬСЯ (Индивидуальное, Воздушное) */}
      {showShare && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
          onClick={() => setShowShare(false)}
        >
          <div 
            className="backdrop-blur-md sm:backdrop-blur-3xl rounded-[2.5rem] p-6 sm:p-8 w-full max-w-sm flex flex-col items-center relative shadow-2xl animate-in zoom-in-95 duration-200 border" 
            style={{ backgroundColor: getModalTheme().bg, borderColor: getModalTheme().border }}
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowShare(false)} 
              className="absolute top-5 right-5 text-white/40 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-colors border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>
            
            <button 
              onClick={() => {
                setShowShare(false);
                setShowPwaPrompt(true);
              }}
              className={`w-12 h-12 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center mb-4 border transition-colors group cursor-pointer active:scale-95 ${getModalTheme().icon.replace('text', 'border').replace('400', '500/30')}`}
              title="Установить как приложение"
            >
              <QrCode className={`w-6 h-6 group-hover:scale-110 transition-transform ${getModalTheme().icon}`} />
            </button>
            
            <h3 className="text-[17px] sm:text-[18px] font-medium text-white mb-2 text-center text-balance leading-snug tracking-wide">{CONTENT[lang].ui.shareTitle}</h3>
        <p className="text-sm text-white/60 text-center mb-6 leading-relaxed">{CONTENT[lang].ui.shareDesc}</p>
        
        {/* Динамический QR код (Офлайн) */}
        <div className="bg-white p-4 rounded-3xl mb-6 shadow-[0_0_40px_rgba(255,255,255,0.15)] flex items-center justify-center min-h-[212px]">
          <QRCodeSVG
            value="https://svetlana.appsea.ru"
            size={180}
            bgColor="#ffffff"
            fgColor="#000000"
            level="M"
          />
        </div>

        <div className="flex gap-3 w-full">
              <button 
                onClick={handleCopy}
                className="flex-1 bg-black/20 hover:bg-black/40 border border-white/10 text-white font-medium py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? CONTENT[lang].ui.copied : CONTENT[lang].ui.copy}
              </button>
              <button 
                onClick={handleShare}
                className={`flex-1 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold py-3.5 px-4 rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm`}
              >
                <Share2 className="w-4 h-4" />
                {CONTENT[lang].ui.send}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО PWA (Установка на экран 'Домой' в стиле iOS) */}
      {showPwaPrompt && (
        <div 
          className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
          onClick={() => setShowPwaPrompt(false)}
        >
          <div 
            className="w-full max-w-sm bg-[#021a12] sm:rounded-3xl rounded-t-3xl p-6 pb-10 sm:pb-6 flex flex-col items-center relative animate-in slide-in-from-bottom-full sm:zoom-in-95 duration-300 border-t sm:border border-emerald-900/30 shadow-[0_-10px_40px_rgba(6,78,59,0.2)]"
            onClick={e => e.stopPropagation()}
          >
            {/* iOS стиль: полоска-ручка сверху */}
            <div className="w-12 h-1.5 bg-white/20 rounded-full mb-6 sm:hidden"></div>
            
            <button 
              onClick={() => setShowPwaPrompt(false)} 
              className="absolute top-5 right-5 text-white/40 hover:text-white bg-black/20 hover:bg-black/40 rounded-full p-2 transition-colors border border-white/5 hidden sm:block"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-gradient-to-br from-emerald-900 to-black p-0.5 rounded-2xl shadow-[0_0_20px_rgba(6,78,59,0.4)] mb-5">
               <div className="w-full h-full bg-black/80 backdrop-blur-md rounded-[14px] flex items-center justify-center border border-emerald-500/20">
                 <Crown className="w-8 h-8 text-emerald-400" />
               </div>
            </div>

            <h3 className="text-[17px] sm:text-[18px] font-medium text-white mb-2 text-center text-balance leading-snug tracking-wide">{CONTENT[lang].ui.installTitle}</h3>
            <p className="text-sm text-white/60 text-center mb-8 leading-relaxed">
              {CONTENT[lang].ui.installDesc}
            </p>

            <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col gap-5 mb-8 shadow-inner">
               <div className="flex items-center gap-4">
                 <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center shrink-0">
                   <Share2 className="w-4 h-4 text-emerald-300" />
                 </div>
                 <p className="text-sm text-white/80 leading-snug">
                   {CONTENT[lang].ui.installStep1_1}<b>{CONTENT[lang].ui.installStep1_2}</b><br/>{CONTENT[lang].ui.installStep1_3}
                 </p>
               </div>
               <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
               <div className="flex items-center gap-4">
                 <div className="w-[clamp(2.1rem,9.2cqw,2.55rem)] h-[clamp(2.1rem,9.2cqw,2.55rem)] rounded-full bg-emerald-900/40 border border-emerald-500/30 flex items-center justify-center shrink-0">
                   <PlusSquare className="w-4 h-4 text-emerald-300" />
                 </div>
                 <p className="text-sm text-white/80 leading-snug">
                   {CONTENT[lang].ui.installStep2_1}<b className="text-white">{CONTENT[lang].ui.installStep2_2}</b><br/>{CONTENT[lang].ui.installStep2_3}
                 </p>
               </div>
            </div>

            <button 
              onClick={() => setShowPwaPrompt(false)}
              className="w-full bg-gradient-to-r from-[#064e3b] to-black hover:from-[#047857] border border-emerald-800/50 text-emerald-100 font-bold py-4 px-4 rounded-2xl transition-colors shadow-[0_0_20px_rgba(6,78,59,0.3)] active:scale-95"
            >
              {CONTENT[lang].ui.done}
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;
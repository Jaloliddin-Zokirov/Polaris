import type { Locale } from "next-intl";

// Sample copy for the styleguide, so every component can be judged in all three languages.
// It lives here and not in messages/ because it is test material for a dev-only page: nothing in
// this file is shown to players or sent to their browser on other pages.

export type Samples = {
  heading: string;
  lead: string;
  body: string;
  // The letters that most often go wrong in a typeface for this language.
  letters: string;
  primaryAction: string;
  secondaryAction: string;
  quietAction: string;
  traits: [string, string];
  correct: string;
  tryAgain: string;
  // "{current}" and "{total}" are replaced with numbers.
  progress: string;
  cardTitle: string;
  cardText: string;
  modalTitle: string;
  modalText: string;
  modalConfirm: string;
  modalCancel: string;
  tooltipTrigger: string;
  tooltipText: string;
};

export const SAMPLES: Record<Locale, Samples> = {
  en: {
    heading: "Follow the star that keeps its place",
    lead: "Ten short scenes, three choices in each. At the end the sky shows which kinds of work fit the way you decide.",
    body: "The caravan leaves at dusk. You check the ropes, count the water skins and look for the one star that never moves. Whatever happens on the road, it will show you the way home.",
    letters: "Aa Gg Qq Rr Ww Yy & 0123456789 — “quotes”, fi fl, 1/2",
    primaryAction: "Start the journey",
    secondaryAction: "How it works",
    quietAction: "Skip",
    traits: ["Hands-on", "Curious"],
    correct: "Correct",
    tryAgain: "Try again",
    progress: "Scene {current} of {total}",
    cardTitle: "The Caravan",
    cardText: "A night road across the desert. Repair, trade, lead.",
    modalTitle: "Leave the journey?",
    modalText: "Your answers so far will not be saved.",
    modalConfirm: "Leave",
    modalCancel: "Stay",
    tooltipTrigger: "the star that never moves",
    tooltipText:
      "Polaris stays almost exactly above the North Pole, so travellers used it to find north.",
  },
  uz: {
    heading: "Öz örnida turadigan yulduzga ergaşing",
    lead: "Önta qisqa sahna, har birida uçta tanlov. Oxirida osmon qaror qabul qiliş uslubingizga qaysi iş turlari mos kelişini körsatadi.",
    body: "Karvon şom payti yölga çiqadi. Siz arqonlarni tekşirasiz, suv meşlarini sanaysiz va heç qaçon joyidan qözğalmaydigan yagona yulduzni izlaysiz. Yölda nima bölmasin, u sizga uyga qaytiş yölini körsatadi.",
    letters: "Öö Ğğ Şş Çç Ng Qq Xx Hh — öğil, ğişt, tong, maʼno, çöl, şuʼla",
    primaryAction: "Safarni boşlaş",
    secondaryAction: "Bu qanday işlaydi",
    quietAction: "Ötkazib yuboriş",
    traits: ["Amaliy", "Qiziquvçan"],
    correct: "Töğri",
    tryAgain: "Qayta urinib köring",
    progress: "{current}-sahna, jami {total} ta",
    cardTitle: "Karvon",
    cardText: "Sahro böylab tungi yöl. Taʼmirlang, savdo qiling, yöl boşlang.",
    modalTitle: "Safarni tark etasizmi?",
    modalText: "Hozirgaça bergan javoblaringiz saqlanmaydi.",
    modalConfirm: "Çiqiş",
    modalCancel: "Qoliş",
    tooltipTrigger: "qözğalmas yulduz",
    tooltipText:
      "Qutb yulduzi deyarli Şimoliy qutb ustida turadi, şuning uçun sayohatçilar şimolni şu yulduzga qarab topişgan.",
  },
  ru: {
    heading: "Следуйте за звездой, которая не сходит с места",
    lead: "Десять коротких сцен, в каждой три выбора. В конце небо покажет, какие виды работы подходят тому, как вы принимаете решения.",
    body: "Караван выходит в сумерках. Вы проверяете верёвки, считаете бурдюки с водой и ищете единственную звезду, которая никогда не движется. Что бы ни случилось в пути, она укажет дорогу домой.",
    letters: "Ёё Жж Дд Лл Щщ Ъъ Ыы Ээ Юю Яя — съёмка, щёлочь, объявление, «кавычки»",
    primaryAction: "Начать путь",
    secondaryAction: "Как это работает",
    quietAction: "Пропустить",
    traits: ["Практичный", "Любознательный"],
    correct: "Верно",
    tryAgain: "Попробуйте ещё раз",
    progress: "Сцена {current} из {total}",
    cardTitle: "Караван",
    cardText: "Ночная дорога через пустыню. Чините, торгуйте, ведите.",
    modalTitle: "Прервать путь?",
    modalText: "Ответы, которые вы уже дали, не сохранятся.",
    modalConfirm: "Выйти",
    modalCancel: "Остаться",
    tooltipTrigger: "звезда, которая не движется",
    tooltipText:
      "Полярная звезда стоит почти точно над Северным полюсом, поэтому путники находили по ней север.",
  },
};

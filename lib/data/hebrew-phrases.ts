export type HePhraseDifficulty = "beginner" | "intermediate" | "advanced";

export interface HebrewPhrase {
  id: string;
  he: string;           // Hebrew text (no nikud — standard unvoweled)
  pt: string;           // Portuguese translation
  en: string;           // English translation
  phonetic: string;     // Latin-script pronunciation guide
  category: string;
  category_pt: string;
  difficulty: HePhraseDifficulty;
  audio_tip?: string;   // tip about a tricky sound
}

export const HEBREW_PHRASES: HebrewPhrase[] = [
  // ── Greetings ──────────────────────────────────────────────────────────────
  { id: "h001", he: "שלום",              pt: "Olá / Paz",               en: "Hello / Peace",        phonetic: "sha-LOM",         category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h002", he: "בוקר טוב",          pt: "Bom dia",                 en: "Good morning",         phonetic: "BO-ker tov",      category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h003", he: "ערב טוב",           pt: "Boa tarde / Boa noite",   en: "Good evening",         phonetic: "E-rev tov",       category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h004", he: "לילה טוב",          pt: "Boa noite",               en: "Good night",           phonetic: "LAI-la tov",      category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h005", he: "להתראות",           pt: "Até logo",                en: "Goodbye",              phonetic: "le-hit-ra-OT",    category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h006", he: "מה שלומך?",         pt: "Como vai você?",          en: "How are you?",         phonetic: "ma shlo-MHA?",    category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },
  { id: "h007", he: "אני בסדר, תודה",    pt: "Estou bem, obrigado",     en: "I'm fine, thanks",     phonetic: "a-NI be-SE-der, to-DA", category: "greetings", category_pt: "Cumprimentos", difficulty: "beginner" },

  // ── Courtesy ───────────────────────────────────────────────────────────────
  { id: "c001", he: "תודה",              pt: "Obrigado",                en: "Thank you",            phonetic: "to-DA",           category: "courtesy", category_pt: "Cortesia", difficulty: "beginner" },
  { id: "c002", he: "תודה רבה",          pt: "Muito obrigado",          en: "Thank you very much",  phonetic: "to-DA ra-BA",     category: "courtesy", category_pt: "Cortesia", difficulty: "beginner" },
  { id: "c003", he: "בבקשה",             pt: "Por favor",               en: "Please / You're welcome", phonetic: "be-va-ka-SHA", category: "courtesy", category_pt: "Cortesia", difficulty: "beginner" },
  { id: "c004", he: "סליחה",             pt: "Desculpe / Com licença",  en: "Sorry / Excuse me",    phonetic: "sli-HA",          category: "courtesy", category_pt: "Cortesia", difficulty: "beginner", audio_tip: "The 'ח' is a guttural sound, like 'ch' in Bach." },
  { id: "c005", he: "כן",                pt: "Sim",                     en: "Yes",                  phonetic: "ken",             category: "courtesy", category_pt: "Cortesia", difficulty: "beginner" },
  { id: "c006", he: "לא",                pt: "Não",                     en: "No",                   phonetic: "lo",              category: "courtesy", category_pt: "Cortesia", difficulty: "beginner" },
  { id: "c007", he: "אין בעד מה",        pt: "De nada",                 en: "You're welcome",       phonetic: "ein be-AD ma",    category: "courtesy", category_pt: "Cortesia", difficulty: "intermediate" },

  // ── Introductions ──────────────────────────────────────────────────────────
  { id: "i001", he: "מה שמך?",           pt: "Qual é o seu nome?",      en: "What is your name?",   phonetic: "ma shim-HA?",     category: "introductions", category_pt: "Apresentações", difficulty: "beginner" },
  { id: "i002", he: "שמי דוד",           pt: "Meu nome é Davi",         en: "My name is David",     phonetic: "shmi da-VID",     category: "introductions", category_pt: "Apresentações", difficulty: "beginner" },
  { id: "i003", he: "אני מברזיל",         pt: "Sou do Brasil",           en: "I'm from Brazil",      phonetic: "a-NI mi-bra-ZIL", category: "introductions", category_pt: "Apresentações", difficulty: "beginner" },
  { id: "i004", he: "אני לומד עברית",    pt: "Estou a aprender hebraico", en: "I'm learning Hebrew", phonetic: "a-NI lo-MED iv-RIT", category: "introductions", category_pt: "Apresentações", difficulty: "intermediate" },
  { id: "i005", he: "נעים מאוד",         pt: "Muito prazer",            en: "Nice to meet you",     phonetic: "na-IM me-OD",     category: "introductions", category_pt: "Apresentações", difficulty: "beginner" },

  // ── Food & Restaurant ──────────────────────────────────────────────────────
  { id: "f001", he: "אני רוצה קפה",      pt: "Quero um café",           en: "I want a coffee",      phonetic: "a-NI ro-TSE ka-FE", category: "food", category_pt: "Comida", difficulty: "beginner" },
  { id: "f002", he: "כמה זה עולה?",      pt: "Quanto custa?",           en: "How much is this?",    phonetic: "ka-MA ze o-LE?",  category: "food", category_pt: "Comida", difficulty: "beginner" },
  { id: "f003", he: "אני צמחוני",        pt: "Sou vegetariano",         en: "I'm vegetarian",       phonetic: "a-NI tsim-cho-NI", category: "food", category_pt: "Comida", difficulty: "intermediate" },
  { id: "f004", he: "בתיאבון",           pt: "Bom apetite",             en: "Bon appétit",          phonetic: "be-te-a-VON",     category: "food", category_pt: "Comida", difficulty: "beginner" },
  { id: "f005", he: "לחיים!",            pt: "Saúde!",                  en: "Cheers!",              phonetic: "le-CHA-yim",      category: "food", category_pt: "Comida", difficulty: "beginner", audio_tip: "The 'ח' is guttural. This is the famous Hebrew toast!" },
  { id: "f006", he: "אני רעב",           pt: "Estou com fome",          en: "I'm hungry",           phonetic: "a-NI ra-EV",      category: "food", category_pt: "Comida", difficulty: "beginner" },
  { id: "f007", he: "זה טעים!",          pt: "Está delicioso!",         en: "This is delicious!",   phonetic: "ze ta-IM!",       category: "food", category_pt: "Comida", difficulty: "beginner" },
  { id: "f008", he: "חשבון, בבקשה",      pt: "A conta, por favor",      en: "The bill, please",     phonetic: "chesh-BON, be-va-ka-SHA", category: "food", category_pt: "Comida", difficulty: "intermediate", audio_tip: "'ח' in חשבון is guttural." },

  // ── Numbers ────────────────────────────────────────────────────────────────
  { id: "n001", he: "אחד",               pt: "Um",                      en: "One",                  phonetic: "e-CHAD",          category: "numbers", category_pt: "Números", difficulty: "beginner" },
  { id: "n002", he: "שניים",             pt: "Dois",                    en: "Two",                  phonetic: "shna-YIM",        category: "numbers", category_pt: "Números", difficulty: "beginner" },
  { id: "n003", he: "שלוש",              pt: "Três",                    en: "Three",                phonetic: "sha-LOSH",        category: "numbers", category_pt: "Números", difficulty: "beginner" },
  { id: "n004", he: "ארבע",              pt: "Quatro",                  en: "Four",                 phonetic: "ar-BA",           category: "numbers", category_pt: "Números", difficulty: "beginner" },
  { id: "n005", he: "חמש",               pt: "Cinco",                   en: "Five",                 phonetic: "cha-MESH",        category: "numbers", category_pt: "Números", difficulty: "beginner", audio_tip: "'ח' is guttural, like 'ch' in Bach." },
  { id: "n006", he: "עשר",               pt: "Dez",                     en: "Ten",                  phonetic: "E-ser",           category: "numbers", category_pt: "Números", difficulty: "beginner" },
  { id: "n007", he: "מאה",               pt: "Cem",                     en: "One hundred",          phonetic: "ME-a",            category: "numbers", category_pt: "Números", difficulty: "beginner" },

  // ── Navigation ─────────────────────────────────────────────────────────────
  { id: "d001", he: "איפה...?",           pt: "Onde fica...?",           en: "Where is...?",         phonetic: "ei-FO?",          category: "directions", category_pt: "Direções", difficulty: "beginner" },
  { id: "d002", he: "ימינה",              pt: "À direita",               en: "To the right",         phonetic: "ya-MI-na",        category: "directions", category_pt: "Direções", difficulty: "beginner" },
  { id: "d003", he: "שמאלה",              pt: "À esquerda",              en: "To the left",          phonetic: "smo-LA",          category: "directions", category_pt: "Direções", difficulty: "beginner" },
  { id: "d004", he: "ישר",                pt: "Em frente",               en: "Straight ahead",       phonetic: "ya-SHAR",         category: "directions", category_pt: "Direções", difficulty: "beginner" },
  { id: "d005", he: "אני אבוד",           pt: "Estou perdido",           en: "I'm lost",             phonetic: "a-NI a-VUD",      category: "directions", category_pt: "Direções", difficulty: "beginner" },

  // ── Emergency & Health ─────────────────────────────────────────────────────
  { id: "e001", he: "עזרה!",              pt: "Ajuda!",                  en: "Help!",                phonetic: "ez-RA!",          category: "emergency", category_pt: "Emergência", difficulty: "beginner" },
  { id: "e002", he: "אני צריך רופא",      pt: "Preciso de um médico",   en: "I need a doctor",      phonetic: "a-NI tsa-RICH ro-FE", category: "emergency", category_pt: "Emergência", difficulty: "intermediate" },
  { id: "e003", he: "קראו אמבולנס",       pt: "Chamem uma ambulância",  en: "Call an ambulance",    phonetic: "kir-U am-bu-LANS", category: "emergency", category_pt: "Emergência", difficulty: "intermediate" },
  { id: "e004", he: "כואב לי הראש",       pt: "Tenho dor de cabeça",    en: "I have a headache",    phonetic: "ko-EV li ha-ROSH", category: "emergency", category_pt: "Emergência", difficulty: "intermediate" },

  // ── Common Phrases ─────────────────────────────────────────────────────────
  { id: "p001", he: "אני לא מבין",        pt: "Não entendo",             en: "I don't understand",   phonetic: "a-NI lo me-VIN",  category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p002", he: "אפשר לחזור?",        pt: "Pode repetir?",           en: "Can you repeat?",      phonetic: "ef-SHAR la-cha-ZOR?", category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p003", he: "דבר לאט",            pt: "Fala mais devagar",       en: "Speak slowly",         phonetic: "da-BER le-AT",    category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p004", he: "מזל טוב!",           pt: "Parabéns!",               en: "Congratulations!",     phonetic: "ma-ZAL tov!",     category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p005", he: "בהצלחה!",            pt: "Boa sorte!",              en: "Good luck!",           phonetic: "be-hats-la-CHA!", category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p006", he: "אין בעיה",           pt: "Sem problema",            en: "No problem",           phonetic: "ein be-a-YA",     category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p007", he: "אני אוהב אותך",      pt: "Eu te amo",               en: "I love you",           phonetic: "a-NI o-HEV ot-HA", category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p008", he: "שנה טובה",           pt: "Feliz ano novo",          en: "Happy New Year",       phonetic: "sha-NA to-VA",    category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },
  { id: "p009", he: "שבת שלום",           pt: "Bom shabat",              en: "Good Sabbath",         phonetic: "sha-BAT sha-LOM", category: "phrases", category_pt: "Frases úteis", difficulty: "beginner" },

  // ── Everyday ───────────────────────────────────────────────────────────────
  { id: "ev001", he: "כמה השעה?",         pt: "Que horas são?",          en: "What time is it?",     phonetic: "ka-MA ha-sha-A?", category: "everyday", category_pt: "Dia a dia", difficulty: "beginner" },
  { id: "ev002", he: "מה הכתובת?",        pt: "Qual é o endereço?",      en: "What is the address?", phonetic: "ma ha-kto-VET?",  category: "everyday", category_pt: "Dia a dia", difficulty: "intermediate" },
  { id: "ev003", he: "מה מזג האוויר?",    pt: "Como está o tempo?",      en: "What's the weather?",  phonetic: "ma ME-zeg ha-a-VIR?", category: "everyday", category_pt: "Dia a dia", difficulty: "intermediate" },
  { id: "ev004", he: "היום חם",           pt: "Hoje está calor",         en: "It's hot today",       phonetic: "ha-YOM cham",     category: "everyday", category_pt: "Dia a dia", difficulty: "beginner" },
  { id: "ev005", he: "אני עייף",          pt: "Estou cansado",           en: "I'm tired",            phonetic: "a-NI a-YEF",      category: "everyday", category_pt: "Dia a dia", difficulty: "beginner" },
  { id: "ev006", he: "אני שמח",           pt: "Estou feliz",             en: "I'm happy",            phonetic: "a-NI sa-ME-ach",  category: "everyday", category_pt: "Dia a dia", difficulty: "beginner" },
];

export const HE_CATEGORIES = [
  { id: "all",           label_pt: "Todas",            label_en: "All",          emoji: "📚" },
  { id: "greetings",     label_pt: "Cumprimentos",     label_en: "Greetings",    emoji: "👋" },
  { id: "courtesy",      label_pt: "Cortesia",         label_en: "Courtesy",     emoji: "🙏" },
  { id: "introductions", label_pt: "Apresentações",    label_en: "Introductions",emoji: "🤝" },
  { id: "food",          label_pt: "Comida",           label_en: "Food",         emoji: "🍽️" },
  { id: "numbers",       label_pt: "Números",          label_en: "Numbers",      emoji: "🔢" },
  { id: "directions",    label_pt: "Direções",         label_en: "Directions",   emoji: "🗺️" },
  { id: "emergency",     label_pt: "Emergência",       label_en: "Emergency",    emoji: "🚑" },
  { id: "phrases",       label_pt: "Frases úteis",     label_en: "Useful phrases",emoji: "💬" },
  { id: "everyday",      label_pt: "Dia a dia",        label_en: "Everyday",     emoji: "☀️" },
] as const;

export type HeCategory = (typeof HE_CATEGORIES)[number]["id"];

import type { VocabularyWord, Region, SlangLevel } from "@/types";

/** Compact factory — fills boilerplate so each entry stays one line */
function w(
  id: string,
  word: string,
  en: string,
  he: string,
  phonetic: string,
  exPt: string,
  category: string,
  register: VocabularyWord["register"] = "informal",
  slang: SlangLevel = 0,
  region: Region | "Both" = "Both",
  tags: string[] = []
): VocabularyWord {
  return {
    id,
    word,
    translation_en: en,
    translation_he: he,
    phonetic,
    example_pt: exPt,
    example_en: "",
    example_he: "",
    region,
    category,
    register,
    slang_level: slang,
    tags,
    created_at: "2025-01-01",
  };
}

// ─── GREETINGS & COURTESY ────────────────────────────────────────────────────
export const GREETINGS: VocabularyWord[] = [
  w("g001", "Olá",            "Hello",              "שלום",              "o-LA",         "Olá! Como estás?",        "greetings", "informal", 0, "Both", ["greeting"]),
  w("g002", "Oi",             "Hi",                 "היי",               "oy",            "Oi, tudo bem?",           "greetings", "informal", 0, "BR",   ["greeting", "slang"]),
  w("g003", "Tchau",          "Bye",                "ביי",               "CHOW",          "Tchau, até logo!",        "greetings", "informal", 0, "Both", ["farewell"]),
  w("g004", "Adeus",          "Goodbye",            "להתראות",           "a-DE-ush",      "Adeus, meu amigo.",       "greetings", "formal",   0, "PT",   ["farewell"]),
  w("g005", "Até logo",       "See you soon",       "להתראות בקרוב",     "a-TE LO-gu",   "Até logo, amanhã.",       "greetings", "informal", 0, "Both", ["farewell"]),
  w("g006", "Até amanhã",     "See you tomorrow",   "להתראות מחר",       "a-TE a-ma-NYAH","Até amanhã, boa noite.", "greetings", "informal", 0, "Both", ["farewell"]),
  w("g007", "Tudo bem?",      "Everything ok?",     "הכל בסדר?",         "TU-du bêng",   "Tudo bem? Tudo ótimo!",   "greetings", "informal", 0, "Both", ["question"]),
  w("g008", "Tudo bom",       "All good",           "הכל טוב",           "TU-du bong",   "Tudo bom, obrigado.",     "greetings", "informal", 0, "Both", ["response"]),
  w("g009", "Com licença",    "Excuse me",          "סליחה",             "kong li-SEN-sa","Com licença, por favor.", "greetings", "formal",   0, "Both", ["courtesy"]),
  w("g010", "De nada",        "You're welcome",     "אין בעד מה",        "dji NA-da",    "Obrigado! De nada.",      "greetings", "informal", 0, "Both", ["courtesy"]),
  w("g011", "Por favor",      "Please",             "בבקשה",             "por fa-VOR",   "Um café, por favor.",     "greetings", "formal",   0, "Both", ["courtesy"]),
  w("g012", "Muito prazer",   "Nice to meet you",   "נעים מאוד",         "MWIN-tu pra-ZER","Muito prazer em conhecê-lo.", "greetings", "formal", 0, "Both", ["courtesy"]),
  w("g013", "Tás bom?",       "You good? (PT)",     "אתה בסדר?",         "tash bong",    "Tás bom, pá?",            "greetings", "informal", 1, "PT",   ["slang", "greeting"]),
  w("g014", "E aí?",          "What's up? (BR)",    "מה נשמע?",          "ee a-EE",      "E aí, cara?",             "greetings", "informal", 1, "BR",   ["slang", "greeting"]),
  w("g015", "Boa!",           "Great! / Nice!",     "יופי! כל הכבוד!",   "BOH-a",        "Conseguiste! Boa!",       "greetings", "informal", 1, "Both", ["slang", "exclamation"]),
];

// ─── FAMILY & PEOPLE ──────────────────────────────────────────────────────────
export const FAMILY: VocabularyWord[] = [
  w("f001", "Mãe",            "Mother",             "אמא",               "mãe",          "A minha mãe é simpática.", "family",   "informal", 0, "Both", ["family"]),
  w("f002", "Pai",            "Father",             "אבא",               "pie",          "O meu pai trabalha muito.", "family",  "informal", 0, "Both", ["family"]),
  w("f003", "Irmão",          "Brother",            "אח",                "ir-MÃON",      "Tenho um irmão.",          "family",   "informal", 0, "Both", ["family"]),
  w("f004", "Irmã",           "Sister",             "אחות",              "ir-MÃ",        "A minha irmã é médica.",   "family",   "informal", 0, "Both", ["family"]),
  w("f005", "Avó",            "Grandmother",        "סבתא",              "a-VO",         "A avó faz bolo.",          "family",   "informal", 0, "Both", ["family"]),
  w("f006", "Avô",            "Grandfather",        "סבא",               "a-VO",         "O avô conta histórias.",   "family",   "informal", 0, "Both", ["family"]),
  w("f007", "Filho",          "Son",                "בן",                "FI-lyu",       "O meu filho tem dez anos.","family",   "informal", 0, "Both", ["family"]),
  w("f008", "Filha",          "Daughter",           "בת",                "FI-lya",       "A minha filha estuda.",    "family",   "informal", 0, "Both", ["family"]),
  w("f009", "Marido",         "Husband",            "בעל",               "ma-RI-du",     "O meu marido cozinha.",    "family",   "informal", 0, "Both", ["family"]),
  w("f010", "Esposa",         "Wife",               "אישה",              "esh-PO-za",    "A minha esposa é linda.",  "family",   "informal", 0, "Both", ["family"]),
  w("f011", "Amigo",          "Friend (m)",         "חבר",               "a-MI-gu",      "O meu amigo é fixe.",      "family",   "informal", 0, "Both", ["people"]),
  w("f012", "Amiga",          "Friend (f)",         "חברה",              "a-MI-ga",      "A minha amiga vive em Lisboa.", "family", "informal", 0, "Both", ["people"]),
  w("f013", "Pessoa",         "Person",             "אדם/אנשים",         "pe-SO-a",      "Essa pessoa é simpática.", "family",   "informal", 0, "Both", ["people"]),
  w("f014", "Namorado",       "Boyfriend",          "חבר (זוגי)",        "na-mo-RA-du",  "O meu namorado é brasileiro.", "family","informal", 0, "Both", ["people"]),
  w("f015", "Namorada",       "Girlfriend",         "חברה (זוגית)",      "na-mo-RA-da",  "A minha namorada fala três línguas.", "family", "informal", 0, "Both", ["people"]),
];

// ─── TIME & DAYS ──────────────────────────────────────────────────────────────
export const TIME: VocabularyWord[] = [
  w("t001", "Segunda-feira",  "Monday",             "יום שני",           "se-GOON-da FEY-ra", "Na segunda tenho reunião.", "time", "formal", 0, "Both", ["days"]),
  w("t002", "Terça-feira",    "Tuesday",            "יום שלישי",         "TER-sa FEY-ra",  "Terça é dia de ginásio.",  "time",   "formal", 0, "Both", ["days"]),
  w("t003", "Quarta-feira",   "Wednesday",          "יום רביעי",         "KWAR-ta FEY-ra", "Quarta tenho aula.",        "time",   "formal", 0, "Both", ["days"]),
  w("t004", "Quinta-feira",   "Thursday",           "יום חמישי",         "KEEN-ta FEY-ra", "Quinta vou ao cinema.",    "time",   "formal", 0, "Both", ["days"]),
  w("t005", "Sexta-feira",    "Friday",             "יום שישי",          "SESH-ta FEY-ra", "Sexta é dia de festa!",    "time",   "formal", 0, "Both", ["days"]),
  w("t006", "Sábado",         "Saturday",           "שבת",               "SA-ba-du",       "Sábado vou à praia.",      "time",   "formal", 0, "Both", ["days"]),
  w("t007", "Domingo",        "Sunday",             "ראשון",             "du-MING-gu",     "Domingo descansamos.",     "time",   "formal", 0, "Both", ["days"]),
  w("t008", "Hoje",           "Today",              "היום",              "O-zhji",         "Hoje está muito calor.",   "time",   "informal", 0, "Both", ["time"]),
  w("t009", "Amanhã",         "Tomorrow",           "מחר",               "a-ma-NYAH",      "Amanhã chove.",            "time",   "informal", 0, "Both", ["time"]),
  w("t010", "Ontem",          "Yesterday",          "אתמול",             "ON-teng",        "Ontem fui ao mercado.",    "time",   "informal", 0, "Both", ["time"]),
  w("t011", "Manhã",          "Morning",            "בוקר",              "ma-NYAH",        "Bom dia de manhã.",        "time",   "informal", 0, "Both", ["time"]),
  w("t012", "Tarde",          "Afternoon/Late",     "אחר הצהריים/מאוחר", "TAR-dji",        "Boa tarde a todos.",       "time",   "informal", 0, "Both", ["time"]),
  w("t013", "Noite",          "Night",              "לילה",              "NOY-tji",        "Boa noite, durma bem.",    "time",   "informal", 0, "Both", ["time"]),
  w("t014", "Semana",         "Week",               "שבוע",              "se-MA-na",       "Esta semana estou ocupado.", "time", "informal", 0, "Both", ["time"]),
  w("t015", "Mês",            "Month",              "חודש",              "mesh",           "No próximo mês vou a Lisboa.", "time","informal", 0, "Both", ["time"]),
  w("t016", "Ano",            "Year",               "שנה",               "AH-nu",          "Este ano aprendo português.", "time","informal", 0, "Both", ["time"]),
  w("t017", "Agora",          "Now",                "עכשיו",             "a-GO-ra",        "Venha agora, por favor.",  "time",   "informal", 0, "Both", ["time"]),
  w("t018", "Depois",         "Later / After",      "אחר כך",            "de-POYZ",        "Depois falamos.",          "time",   "informal", 0, "Both", ["time"]),
];

// ─── NUMBERS ──────────────────────────────────────────────────────────────────
export const NUMBERS: VocabularyWord[] = [
  w("n001", "Um / Uma",       "One",                "אחד / אחת",         "oong / OO-ma",  "Quero um café.",           "numbers", "informal", 0, "Both", ["numbers"]),
  w("n002", "Dois / Duas",    "Two",                "שניים / שתיים",     "DOYSH / DOO-ash","Duas cervejas, por favor.","numbers", "informal", 0, "Both", ["numbers"]),
  w("n003", "Três",           "Three",              "שלוש",              "tresh",          "Três euros.",              "numbers", "informal", 0, "Both", ["numbers"]),
  w("n004", "Quatro",         "Four",               "ארבע",              "KWA-tru",        "São quatro horas.",        "numbers", "informal", 0, "Both", ["numbers"]),
  w("n005", "Cinco",          "Five",               "חמש",               "SEENG-ku",       "Cinco minutos.",           "numbers", "informal", 0, "Both", ["numbers"]),
  w("n006", "Seis",           "Six",                "שש",                "saysh",          "Seis pessoas.",            "numbers", "informal", 0, "Both", ["numbers"]),
  w("n007", "Sete",           "Seven",              "שבע",               "SET-tji",        "Sete dias por semana.",    "numbers", "informal", 0, "Both", ["numbers"]),
  w("n008", "Oito",           "Eight",              "שמונה",             "OY-tu",          "Oito horas.",              "numbers", "informal", 0, "Both", ["numbers"]),
  w("n009", "Nove",           "Nine",               "תשע",               "NOV-uh",         "Nove reais.",              "numbers", "informal", 0, "Both", ["numbers"]),
  w("n010", "Dez",            "Ten",                "עשר",               "desh",           "Dez euros.",               "numbers", "informal", 0, "Both", ["numbers"]),
  w("n011", "Vinte",          "Twenty",             "עשרים",             "VEEN-tji",       "Vinte anos.",              "numbers", "informal", 0, "Both", ["numbers"]),
  w("n012", "Trinta",         "Thirty",             "שלושים",            "TREE-ta",        "Trinta reais.",            "numbers", "informal", 0, "Both", ["numbers"]),
  w("n013", "Cem",            "One hundred",        "מאה",               "seng",           "Custa cem euros.",         "numbers", "informal", 0, "Both", ["numbers"]),
  w("n014", "Mil",            "One thousand",       "אלף",               "meel",           "Mil pessoas no concerto.", "numbers", "informal", 0, "Both", ["numbers"]),
];

// ─── FOOD & DRINK ─────────────────────────────────────────────────────────────
export const FOOD: VocabularyWord[] = [
  w("fd001", "Água",          "Water",              "מים",               "AH-gwa",         "Um copo de água, por favor.", "food", "informal", 0, "Both", ["drinks"]),
  w("fd002", "Café",          "Coffee",             "קפה",               "ka-FEH",         "Um café, faz favor.",       "food",  "informal", 0, "Both", ["drinks"]),
  w("fd003", "Leite",         "Milk",               "חלב",               "LAY-tji",        "Café com leite.",           "food",  "informal", 0, "Both", ["drinks"]),
  w("fd004", "Pão",           "Bread",              "לחם",               "powng",          "Pão fresco da padaria.",    "food",  "informal", 0, "Both", ["food"]),
  w("fd005", "Arroz",         "Rice",               "אורז",              "a-HOSH",         "Arroz com frango.",         "food",  "informal", 0, "Both", ["food"]),
  w("fd006", "Frango",        "Chicken",            "עוף",               "FRANG-gu",       "Frango no churrasco.",      "food",  "informal", 0, "Both", ["food"]),
  w("fd007", "Carne",         "Meat",               "בשר",               "KAR-nee",        "Esta carne está ótima.",   "food",  "informal", 0, "Both", ["food"]),
  w("fd008", "Peixe",         "Fish",               "דג",                "PAY-shje",       "Peixe fresco do mar.",     "food",  "informal", 0, "Both", ["food"]),
  w("fd009", "Salada",        "Salad",              "סלט",               "sa-LA-da",       "Uma salada mista.",         "food",  "informal", 0, "Both", ["food"]),
  w("fd010", "Sopa",          "Soup",               "מרק",               "SO-pa",          "Sopa de legumes.",          "food",  "informal", 0, "Both", ["food"]),
  w("fd011", "Batata",        "Potato",             "תפוח אדמה",         "ba-TA-ta",       "Batatas fritas!",           "food",  "informal", 0, "Both", ["food"]),
  w("fd012", "Queijo",        "Cheese",             "גבינה",             "KAY-zhu",        "Pão com queijo.",           "food",  "informal", 0, "Both", ["food"]),
  w("fd013", "Ovo",           "Egg",                "ביצה",              "O-vu",           "Ovos mexidos.",             "food",  "informal", 0, "Both", ["food"]),
  w("fd014", "Laranja",       "Orange",             "תפוז",              "la-RAN-zha",     "Sumo de laranja.",          "food",  "informal", 0, "Both", ["fruit"]),
  w("fd015", "Maçã",          "Apple",              "תפוח",              "ma-SANG",        "Uma maçã por dia.",         "food",  "informal", 0, "Both", ["fruit"]),
  w("fd016", "Banana",        "Banana",             "בננה",              "ba-NA-na",       "Banana com chocolate.",     "food",  "informal", 0, "Both", ["fruit"]),
  w("fd017", "Vinho",         "Wine",               "יין",               "VEE-nyu",        "Um copo de vinho tinto.",   "food",  "informal", 0, "Both", ["drinks"]),
  w("fd018", "Cerveja",       "Beer",               "בירה",              "ser-VAY-zha",    "Uma cerveja fresca.",       "food",  "informal", 0, "Both", ["drinks"]),
  w("fd019", "Bolo",          "Cake",               "עוגה",              "BO-lu",          "Bolo de aniversário.",      "food",  "informal", 0, "Both", ["food"]),
  w("fd020", "Azeite",        "Olive oil",          "שמן זית",           "a-ZAY-tji",      "Azeite português é ótimo.", "food", "informal", 0, "PT",   ["food"]),
  w("fd021", "Sobremesa",     "Dessert",            "קינוח",             "so-bre-ME-za",   "Que sobremesa tem?",        "food",  "informal", 0, "Both", ["food"]),
  w("fd022", "Entrada",       "Starter/Appetizer",  "מנה ראשונה",        "en-TRA-da",      "Para entrada, peixe.",      "food",  "informal", 0, "Both", ["food"]),
  w("fd023", "Conta",         "Bill / Check",       "חשבון",             "KON-ta",         "A conta, por favor.",       "food",  "informal", 0, "Both", ["restaurant"]),
  w("fd024", "Pastel de nata","Custard tart",       "פסטל דה נאטה",      "pash-TEL dji NA-ta","Dois pastéis de nata.",  "food",  "informal", 0, "PT",   ["food", "PT culture"]),
  w("fd025", "Feijoada",      "Bean stew",          "מרק שעועית ברזילאי","fey-ZHWA-da",    "Feijoada brasileira.",      "food",  "informal", 0, "BR",   ["food", "BR culture"]),
];

// ─── TRAVEL & PLACES ─────────────────────────────────────────────────────────
export const TRAVEL: VocabularyWord[] = [
  w("p001", "Hotel",          "Hotel",              "מלון",              "o-TEL",          "Tenho reserva no hotel.",  "travel", "informal", 0, "Both", ["places"]),
  w("p002", "Aeroporto",      "Airport",            "שדה תעופה",         "ae-ro-POR-tu",   "Vou ao aeroporto.",        "travel", "informal", 0, "Both", ["places"]),
  w("p003", "Estação",        "Station",            "תחנה",              "esh-ta-SOWNG",   "A estação fica aqui.",     "travel", "informal", 0, "Both", ["places"]),
  w("p004", "Praia",          "Beach",              "חוף",               "PRA-ya",         "Vou à praia amanhã.",      "travel", "informal", 0, "Both", ["places"]),
  w("p005", "Cidade",         "City",               "עיר",               "si-DA-dji",      "Esta cidade é linda.",     "travel", "informal", 0, "Both", ["places"]),
  w("p006", "Hospital",       "Hospital",           "בית חולים",         "osh-pi-TAL",     "Onde fica o hospital?",    "travel", "informal", 0, "Both", ["places"]),
  w("p007", "Farmácia",       "Pharmacy",           "בית מרקחת",         "far-MA-sya",     "Preciso de uma farmácia.", "travel", "informal", 0, "Both", ["places"]),
  w("p008", "Supermercado",   "Supermarket",        "סופרמרקט",          "su-per-mer-KA-du","Vou ao supermercado.",    "travel", "informal", 0, "Both", ["places"]),
  w("p009", "Banco",          "Bank",               "בנק",               "BANG-ku",        "O banco abre às 9h.",      "travel", "formal",   0, "Both", ["places"]),
  w("p010", "Museu",          "Museum",             "מוזיאון",           "mu-ZEH-u",       "O museu fecha às 18h.",    "travel", "formal",   0, "Both", ["places"]),
  w("p011", "Táxi",           "Taxi",               "מונית",             "TAK-si",         "Chame um táxi.",           "travel", "informal", 0, "Both", ["transport"]),
  w("p012", "Metro",          "Subway / Metro",     "מטרו",              "ME-tru",         "Apanho o metro.",          "travel", "informal", 0, "Both", ["transport"]),
  w("p013", "Autocarro",      "Bus (PT)",           "אוטובוס",           "ow-to-KA-hu",    "O autocarro já chegou.",   "travel", "informal", 0, "PT",   ["transport"]),
  w("p014", "Ônibus",         "Bus (BR)",           "אוטובוס",           "O-ni-bus",       "Que ônibus vai ao centro?","travel", "informal", 0, "BR",   ["transport"]),
  w("p015", "Bilhete",        "Ticket",             "כרטיס",             "bi-LYE-tji",     "Quero dois bilhetes.",     "travel", "informal", 0, "Both", ["transport"]),
  w("p016", "Mapa",           "Map",                "מפה",               "MA-pa",          "Tem um mapa da cidade?",   "travel", "informal", 0, "Both", ["travel"]),
  w("p017", "Passaporte",     "Passport",           "דרכון",             "pa-sa-POR-tji",  "O meu passaporte está OK.", "travel","formal",  0, "Both", ["travel", "documents"]),
  w("p018", "Reserva",        "Reservation",        "הזמנה",             "he-ZER-va",      "Tenho uma reserva.",        "travel","formal",  0, "Both", ["travel"]),
  w("p019", "Rua",            "Street",             "רחוב",              "HOO-a",          "Em que rua fica?",          "travel","informal", 0, "Both", ["navigation"]),
  w("p020", "Esquina",        "Corner",             "פינה",              "esh-KEE-na",     "Vira na esquina.",          "travel","informal", 0, "Both", ["navigation"]),
];

// ─── SHOPPING ────────────────────────────────────────────────────────────────
export const SHOPPING: VocabularyWord[] = [
  w("sh001", "Quanto custa?", "How much does it cost?","כמה זה עולה?",   "KWAN-tu KUSH-ta","Quanto custa isto?",       "shopping","informal",0, "Both", ["question"]),
  w("sh002", "Barato",        "Cheap",              "זול",               "ba-RA-tu",       "Está muito barato!",       "shopping","informal",0, "Both", ["adjective"]),
  w("sh003", "Caro",          "Expensive",          "יקר",               "KA-ru",          "Está muito caro.",         "shopping","informal",0, "Both", ["adjective"]),
  w("sh004", "Desconto",      "Discount",           "הנחה",              "djesh-KON-tu",   "Tem desconto?",            "shopping","informal",0, "Both", ["shopping"]),
  w("sh005", "Tamanho",       "Size",               "מידה/גודל",         "ta-MA-nyu",      "Qual é o tamanho?",        "shopping","informal",0, "Both", ["shopping"]),
  w("sh006", "Troco",         "Change (money)",     "עודף",              "TRO-ku",         "Pode me dar o troco?",     "shopping","informal",0, "Both", ["shopping"]),
  w("sh007", "Cartão",        "Card",               "כרטיס אשראי",       "kar-TOWNG",      "Aceita cartão?",           "shopping","informal",0, "Both", ["payment"]),
  w("sh008", "Dinheiro",      "Money / Cash",       "כסף מזומן",         "di-NYAY-ru",     "Pago em dinheiro.",        "shopping","informal",0, "Both", ["payment"]),
  w("sh009", "Loja",          "Shop / Store",       "חנות",              "LO-zha",         "Esta loja é boa.",         "shopping","informal",0, "Both", ["places"]),
  w("sh010", "Mercado",       "Market",             "שוק",               "mer-KA-du",      "Vou ao mercado.",          "shopping","informal",0, "Both", ["places"]),
];

// ─── HEALTH & BODY ───────────────────────────────────────────────────────────
export const HEALTH: VocabularyWord[] = [
  w("h001", "Médico",         "Doctor",             "רופא",              "ME-di-ku",       "Preciso de um médico.",    "health",  "formal",  0, "Both", ["health", "people"]),
  w("h002", "Doente",         "Sick / Ill",         "חולה",              "doo-EN-tji",     "Estou doente hoje.",       "health",  "informal",0, "Both", ["health"]),
  w("h003", "Dor",            "Pain",               "כאב",               "dor",            "Tenho dor de cabeça.",     "health",  "informal",0, "Both", ["health"]),
  w("h004", "Cabeça",         "Head",               "ראש",               "ka-BE-sa",       "A minha cabeça dói.",      "health",  "informal",0, "Both", ["body"]),
  w("h005", "Estômago",       "Stomach",            "בטן",               "esh-TO-ma-gu",   "Dor de estômago.",         "health",  "informal",0, "Both", ["body"]),
  w("h006", "Febre",          "Fever",              "חום",               "FEB-re",         "Tenho muita febre.",       "health",  "informal",0, "Both", ["health"]),
  w("h007", "Alergia",        "Allergy",            "אלרגיה",            "a-ler-ZHEE-a",   "Tenho alergia ao glúten.", "health",  "informal",0, "Both", ["health"]),
  w("h008", "Comprimido",     "Pill / Tablet",      "כדור",              "kom-pri-MEE-du", "Tome um comprimido.",      "health",  "formal",  0, "Both", ["health"]),
  w("h009", "Cansado",        "Tired",              "עייף",              "kan-SA-du",      "Estou muito cansado.",     "health",  "informal",0, "Both", ["feeling"]),
  w("h010", "Ajuda",          "Help",               "עזרה",              "a-ZHOO-da",      "Preciso de ajuda!",        "health",  "informal",0, "Both", ["emergency"]),
];

// ─── COMMON ADJECTIVES ───────────────────────────────────────────────────────
export const ADJECTIVES: VocabularyWord[] = [
  w("a001", "Bonito",         "Beautiful / Nice",   "יפה",               "bo-NEE-tu",      "Que dia bonito!",          "adjectives","informal",0,"Both",["adjective"]),
  w("a002", "Grande",         "Big / Large",        "גדול",              "GRAN-dji",       "Uma cidade grande.",       "adjectives","informal",0,"Both",["adjective"]),
  w("a003", "Pequeno",        "Small",              "קטן",               "pe-KE-nu",       "Um café pequeno.",         "adjectives","informal",0,"Both",["adjective"]),
  w("a004", "Novo",           "New",                "חדש",               "NO-vu",          "Um telemóvel novo.",       "adjectives","informal",0,"Both",["adjective"]),
  w("a005", "Velho",          "Old",                "ישן/זקן",           "VEL-yu",         "Um edifício velho.",       "adjectives","informal",0,"Both",["adjective"]),
  w("a006", "Rápido",         "Fast / Quick",       "מהיר",              "HA-pi-du",       "O comboio é rápido.",      "adjectives","informal",0,"Both",["adjective"]),
  w("a007", "Lento",          "Slow",               "איטי",              "LEN-tu",         "Fala mais lento.",         "adjectives","informal",0,"Both",["adjective"]),
  w("a008", "Quente",         "Hot",                "חם",                "KEN-tji",        "Está muito quente.",       "adjectives","informal",0,"Both",["adjective"]),
  w("a009", "Frio",           "Cold",               "קר",                "FREE-u",         "A água está fria.",        "adjectives","informal",0,"Both",["adjective"]),
  w("a010", "Fácil",          "Easy",               "קל",                "FA-sil",         "Português não é fácil.",   "adjectives","informal",0,"Both",["adjective"]),
  w("a011", "Difícil",        "Difficult",          "קשה",               "di-FEE-sil",     "Este exercício é difícil.","adjectives","informal",0,"Both",["adjective"]),
  w("a012", "Feliz",          "Happy",              "שמח",               "fe-LEEZ",        "Estou muito feliz!",       "adjectives","informal",0,"Both",["feeling"]),
  w("a013", "Triste",         "Sad",                "עצוב",              "TREESH-tji",     "Não fiques triste.",       "adjectives","informal",0,"Both",["feeling"]),
  w("a014", "Divertido",      "Fun / Amusing",      "כיפי",              "di-ver-TEE-du",  "Que festa divertida!",     "adjectives","informal",0,"Both",["feeling"]),
  w("a015", "Incrível",       "Incredible",         "מדהים",             "ing-KREE-vel",   "Que vista incrível!",      "adjectives","informal",0,"Both",["exclamation"]),
  w("a016", "Lindo",          "Gorgeous",           "מרהיב",             "LEEN-du",        "Que lugar lindo!",         "adjectives","informal",0,"Both",["adjective"]),
  w("a017", "Saboroso",       "Delicious / Tasty",  "טעים",              "sa-bo-RO-zu",    "Este peixe está saboroso.","adjectives","informal",0,"Both",["food"]),
  w("a018", "Simpático",      "Friendly / Kind",    "נחמד",              "simg-PA-ti-ku",  "Que pessoa simpática.",    "adjectives","informal",0,"Both",["adjective"]),
  w("a019", "Interessante",   "Interesting",        "מעניין",            "ing-te-re-SAN-tji","Muito interessante!", "adjectives","informal",0,"Both",["adjective"]),
  w("a020", "Certo",          "Right / Correct",    "נכון",              "SER-tu",         "Isso está certo.",         "adjectives","informal",0,"Both",["adjective"]),
];

// ─── COMMON VERBS ────────────────────────────────────────────────────────────
export const VERBS: VocabularyWord[] = [
  w("v001", "Ser",            "To be (permanent)",  "להיות (קבוע)",      "ser",            "Sou português.",           "verbs",   "formal",  0, "Both", ["verb"]),
  w("v002", "Estar",          "To be (temporary)",  "להיות (זמני)",      "esh-TAR",        "Estou bem, obrigado.",     "verbs",   "formal",  0, "Both", ["verb"]),
  w("v003", "Ter",            "To have",            "להיות לי/לך",       "ter",            "Tenho um irmão.",          "verbs",   "formal",  0, "Both", ["verb"]),
  w("v004", "Querer",         "To want",            "לרצות",             "ke-RER",         "Quero um café, por favor.","verbs",   "formal",  0, "Both", ["verb"]),
  w("v005", "Poder",          "To be able to",      "יכול",              "po-DER",         "Pode me ajudar?",          "verbs",   "formal",  0, "Both", ["verb"]),
  w("v006", "Saber",          "To know",            "לדעת",              "sa-BER",         "Sabe onde fica?",          "verbs",   "formal",  0, "Both", ["verb"]),
  w("v007", "Ir",             "To go",              "ללכת",              "eer",            "Vou ao café.",             "verbs",   "formal",  0, "Both", ["verb"]),
  w("v008", "Vir",            "To come",            "לבוא",              "veer",           "Vens amanhã?",             "verbs",   "formal",  0, "Both", ["verb"]),
  w("v009", "Falar",          "To speak",           "לדבר",              "fa-LAR",         "Falo um pouco de português.","verbs","formal",  0, "Both", ["verb"]),
  w("v010", "Comer",          "To eat",             "לאכול",             "ku-MER",         "Vamos comer juntos?",      "verbs",   "formal",  0, "Both", ["verb"]),
  w("v011", "Beber",          "To drink",           "לשתות",             "be-BER",         "Quero beber água.",        "verbs",   "formal",  0, "Both", ["verb"]),
  w("v012", "Dormir",         "To sleep",           "לישון",             "dor-MEER",       "Vou dormir cedo.",         "verbs",   "formal",  0, "Both", ["verb"]),
  w("v013", "Trabalhar",      "To work",            "לעבוד",             "tra-ba-LYAR",    "Trabalho das 9h às 18h.",  "verbs",   "formal",  0, "Both", ["verb"]),
  w("v014", "Estudar",        "To study",           "ללמוד",             "esh-tu-DAR",     "Estudo português.",        "verbs",   "formal",  0, "Both", ["verb"]),
  w("v015", "Comprar",        "To buy",             "לקנות",             "kom-PRAR",       "Quero comprar um presente.","verbs",  "formal",  0, "Both", ["verb"]),
  w("v016", "Encontrar",      "To find / To meet",  "למצוא / לפגוש",     "eng-kon-TRAR",   "Encontrei o meu amigo.",   "verbs",   "formal",  0, "Both", ["verb"]),
  w("v017", "Precisar",       "To need",            "להזדקק ל־",         "pre-si-ZAR",     "Preciso de ajuda.",        "verbs",   "formal",  0, "Both", ["verb"]),
  w("v018", "Gosta",          "To like / love",     "לאהוב/לאהוד",       "GOSH-ta",        "Gosto muito de Portugal.", "verbs",   "formal",  0, "Both", ["verb"]),
  w("v019", "Entender",       "To understand",      "להבין",             "eng-ten-DER",    "Não entendo.",             "verbs",   "formal",  0, "Both", ["verb"]),
  w("v020", "Ajudar",         "To help",            "לעזור",             "a-zhu-DAR",      "Pode me ajudar?",          "verbs",   "formal",  0, "Both", ["verb"]),
];

// ─── PORTUGUESE SLANG (PT) ───────────────────────────────────────────────────
export const PT_SLANG: VocabularyWord[] = [
  w("pt001", "Bué",           "Very / Lots (PT)",   "מאוד / הרבה",       "BWEH",           "Está bué quente hoje!",    "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt002", "Fixe",          "Cool / Great (PT)",  "שוהם/מגניב",        "FEESH",          "Que fixe! Adorei.",        "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt003", "Giro",          "Cute / Cool (PT)",   "חמוד/מגניב",        "ZHEE-ru",        "Que giro! É mesmo fixe.",  "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt004", "Epá",           "Man! / Wow! (PT)",   "יא אחי / וואו",     "EH-pa",          "Epá, não acredito!",       "slang", "slang", 1, "PT", ["slang", "PT", "exclamation"]),
  w("pt005", "Pá",            "Mate / Pal (PT)",    "חבר / נו",          "pah",            "Pá, tás bem?",             "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt006", "Tá-se bem",     "It's all good (PT)", "הכל בסדר",          "ta-se beng",     "Não te preocupes, tá-se bem.", "slang","slang",1,"PT",["slang","PT"]),
  w("pt007", "Porreiro",      "Decent / Nice (PT)", "בסדר גמור / נחמד",  "po-HAY-ru",      "Ele é um tipo porreiro.",   "slang","slang", 2, "PT", ["slang", "PT"]),
  w("pt008", "Que seca",      "What a bore (PT)",   "כמה משעמם",         "ke SE-ka",       "Que seca esta aula.",      "slang", "slang", 2, "PT", ["slang", "PT"]),
  w("pt009", "Martelado",     "Hammered / Drunk (PT)","שיכור לגמרי",     "mar-te-LA-du",   "Ele ficou martelado.",     "slang", "slang", 3, "PT", ["slang", "PT"]),
  w("pt010", "Brutal",        "Awesome / Brutal (PT)","מדהים / עוצמתי",  "bru-TAL",        "O concerto foi brutal!",   "slang", "slang", 2, "PT", ["slang", "PT"]),
  w("pt011", "Ya",            "Yeah (PT)",          "כן / יא",           "ya",             "Ya, percebi tudo.",        "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt012", "Bora",          "Let's go!",          "יאללה!",            "BO-ra",          "Bora! Chega de esperar.",  "slang", "slang", 1, "Both",["slang"]),
  w("pt013", "Massa",         "Cool / Great (PT)",  "מגניב",             "MA-sa",          "Isso é mesmo massa!",      "slang", "slang", 1, "PT", ["slang", "PT"]),
  w("pt014", "Foleiro",       "Tacky / Cheap-looking","פשוט / בטעם רע",  "fo-LAY-ru",      "Que look foleiro.",        "slang", "slang", 2, "PT", ["slang", "PT"]),
  w("pt015", "Tipo",          "Like / Kinda (PT)",  "כאילו",             "TEE-pu",         "Tipo, não sei o quê.",     "slang", "slang", 1, "PT", ["slang"]),
];

// ─── BRAZILIAN SLANG (BR) ────────────────────────────────────────────────────
export const BR_SLANG: VocabularyWord[] = [
  w("br001", "Legal",         "Cool / Awesome (BR)","מגניב",             "le-GAL",         "Que legal! Adorei.",       "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br002", "Cara",          "Dude / Man (BR)",    "חבר / נו",          "KA-ra",          "Cara, não acredito!",      "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br003", "Mano",          "Bro / Man (BR)",     "אחי",               "MA-nu",          "Mano, que demais!",        "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br004", "Valeu",         "Thanks / Cool (BR)", "תודה / אוקיי",      "va-LEH-u",       "Valeu pela ajuda!",        "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br005", "Irado",         "Awesome / Intense (BR)","מדהים / אינטנסיבי","i-RA-du",     "Isso foi irado!",          "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br006", "Tá bom",        "OK / Alright (BR)",  "בסדר",              "ta bong",        "Tá bom, pode ir.",         "slang", "slang", 0, "BR", ["slang", "BR"]),
  w("br007", "Oxe",           "Wow! (BR-Northeast)","וואו! / יא",        "O-she",          "Oxe, que calor!",          "slang", "slang", 2, "BR", ["slang", "BR"]),
  w("br008", "Véi",           "Dude (BR)",          "חבר'ה",             "VAY-ee",         "Véi, que situação!",       "slang", "slang", 2, "BR", ["slang", "BR"]),
  w("br009", "Demais",        "Too much / Amazing", "יותר מדי / מדהים",  "dji-MISH",       "Você é demais!",           "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br010", "Show",          "Awesome / Great (BR)","נהדר",             "show",           "Que show de bola!",        "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br011", "Arrasou",       "Slayed / Nailed it", "פצצה! עשית את זה!","a-ha-ZO",        "Arrasou no show!",         "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br012", "Saudade",       "Longing / Missing",  "געגוע",             "saw-DA-dji",     "Que saudade de você!",     "slang", "informal",0,"BR",["feeling","BR culture"]),
  w("br013", "Pô",            "Wow / Come on (BR)", "אוי / בא",          "poh",            "Pô cara, que barato!",     "slang", "slang", 1, "BR", ["slang", "BR"]),
  w("br014", "Gostoso",       "Delicious / Tasty",  "טעים / מעדן",       "gosh-TO-zu",     "Que comida gostosa!",      "slang", "informal",0,"BR",["food"]),
  w("br015", "Top",           "Top / Great (BR)",   "הכי טוב / מגניב",   "top",            "Esse lugar é top!",        "slang", "slang", 1, "BR", ["slang", "BR"]),
];

// ─── USEFUL PHRASES ──────────────────────────────────────────────────────────
export const PHRASES: VocabularyWord[] = [
  w("ph001", "Não entendo",       "I don't understand",   "לא מבין",         "nowng eng-TEN-du","Desculpe, não entendo.", "phrases","informal",0,"Both",["phrase"]),
  w("ph002", "Pode repetir?",     "Can you repeat?",      "אפשר לחזור?",     "PO-dji he-pe-TEER","Pode repetir, por favor?","phrases","informal",0,"Both",["phrase"]),
  w("ph003", "Fala mais devagar", "Speak more slowly",    "דבר לאט יותר",    "FA-la mysh dji-va-GAR","Fala mais devagar.", "phrases","informal",0,"Both",["phrase"]),
  w("ph004", "Onde fica...?",     "Where is...?",         "איפה נמצא...?",   "ON-dji FEE-ka",  "Onde fica o hotel?",      "phrases","informal",0,"Both",["navigation"]),
  w("ph005", "Tenho fome",        "I'm hungry",           "אני רעב",         "TE-nyu FO-me",   "Tenho muita fome!",       "phrases","informal",0,"Both",["phrase"]),
  w("ph006", "Tenho sede",        "I'm thirsty",          "אני צמא",         "TE-nyu SE-dji",  "Tenho sede, preciso de água.", "phrases","informal",0,"Both",["phrase"]),
  w("ph007", "Estou perdido",     "I'm lost",             "אני אבוד",        "esh-TO per-DEE-du","Estou perdido, pode ajudar?", "phrases","informal",0,"Both",["phrase"]),
  w("ph008", "Falo um pouco",     "I speak a little",     "אני מדבר קצת",    "FA-lu oong POH-ku","Falo um pouco de português.", "phrases","informal",0,"Both",["phrase"]),
  w("ph009", "Qual é o seu nome?","What is your name?",   "מה שמך?",         "kwal eh u seu NO-me","Qual é o seu nome?",   "phrases","formal",  0,"Both",["phrase"]),
  w("ph010", "Meu nome é...",     "My name is...",        "שמי הוא...",       "MEH-u NO-me eh","Meu nome é Ana.",          "phrases","formal",  0,"Both",["phrase"]),
  w("ph011", "Que horas são?",    "What time is it?",     "מה השעה?",        "ke O-rash sowng","Que horas são, por favor?","phrases","informal",0,"Both",["phrase","time"]),
  w("ph012", "Bom apetite!",      "Enjoy your meal!",     "בתיאבון!",        "bong a-pe-TEE-tji","Bom apetite a todos!",    "phrases","informal",0,"Both",["food"]),
  w("ph013", "Saúde!",            "Cheers! / Bless you!", "לחיים! / לבריאות","sa-OO-dji",     "Saúde! Brindamos!",       "phrases","informal",0,"Both",["social"]),
  w("ph014", "Parabéns!",         "Congratulations!",     "מזל טוב!",        "pa-ra-BENGSH",   "Parabéns pelo aniversário!", "phrases","informal",0,"Both",["social"]),
  w("ph015", "Boa sorte!",        "Good luck!",           "בהצלחה!",         "BO-a SOR-tji",   "Boa sorte no exame!",     "phrases","informal",0,"Both",["social"]),
  w("ph016", "Com certeza",       "Of course / Certainly","בוודאי",          "kong ser-TE-za", "Com certeza, posso ajudar!", "phrases","informal",0,"Both",["response"]),
  w("ph017", "Talvez",            "Maybe / Perhaps",      "אולי",            "tal-VESH",       "Talvez amanhã.",           "phrases","informal",0,"Both",["response"]),
  w("ph018", "Claro!",            "Of course! / Sure!",   "כמובן! / ברור!",  "KLA-ru",         "Claro, com prazer!",       "phrases","informal",0,"Both",["response"]),
  w("ph019", "Não sei",           "I don't know",         "אני לא יודע",     "nowng say",      "Não sei, desculpe.",       "phrases","informal",0,"Both",["response"]),
  w("ph020", "Que pena!",         "What a shame!",        "חבל!",            "ke PE-na",       "Que pena, não posso ir.", "phrases","informal",0,"Both",["exclamation"]),
];

// ─── NATURE & WEATHER ────────────────────────────────────────────────────────
export const NATURE: VocabularyWord[] = [
  w("na001", "Sol",           "Sun",                "שמש",               "sol",            "O sol está forte.",        "nature",  "informal",0,"Both",["nature","weather"]),
  w("na002", "Chuva",         "Rain",               "גשם",               "SHOO-va",        "Está a chover muito.",     "nature",  "informal",0,"Both",["weather"]),
  w("na003", "Vento",         "Wind",               "רוח",               "VEN-tu",         "Há muito vento hoje.",     "nature",  "informal",0,"Both",["weather"]),
  w("na004", "Mar",           "Sea",                "ים",                "mar",            "O mar está calmo.",        "nature",  "informal",0,"Both",["nature"]),
  w("na005", "Montanha",      "Mountain",           "הר",                "mon-TA-nya",     "As montanhas são lindas.", "nature",  "informal",0,"Both",["nature"]),
  w("na006", "Floresta",      "Forest",             "יער",               "flu-RESH-ta",    "A floresta é bonita.",     "nature",  "informal",0,"Both",["nature"]),
  w("na007", "Rio",           "River",              "נהר",               "HEE-u",          "O rio Tejo é famoso.",     "nature",  "informal",0,"Both",["nature"]),
  w("na008", "Céu",           "Sky",                "שמיים",             "SEH-u",          "O céu está azul.",         "nature",  "informal",0,"Both",["nature"]),
];

// ─── COLORS ──────────────────────────────────────────────────────────────────
export const COLORS: VocabularyWord[] = [
  w("c001", "Vermelho",       "Red",                "אדום",              "ver-ME-lyu",     "Um carro vermelho.",       "colors",  "informal",0,"Both",["color"]),
  w("c002", "Azul",           "Blue",               "כחול",              "a-ZUL",          "O mar azul.",              "colors",  "informal",0,"Both",["color"]),
  w("c003", "Verde",          "Green",              "ירוק",              "VER-dji",        "Salada verde.",            "colors",  "informal",0,"Both",["color"]),
  w("c004", "Amarelo",        "Yellow",             "צהוב",              "a-ma-RE-lu",     "O sol amarelo.",           "colors",  "informal",0,"Both",["color"]),
  w("c005", "Branco",         "White",              "לבן",               "BRANG-ku",       "Uma camisola branca.",     "colors",  "informal",0,"Both",["color"]),
  w("c006", "Preto",          "Black",              "שחור",              "PRE-tu",         "Um carro preto.",          "colors",  "informal",0,"Both",["color"]),
  w("c007", "Cor-de-rosa",    "Pink",               "ורוד",              "kor dji HO-za",  "Flores cor-de-rosa.",      "colors",  "informal",0,"Both",["color"]),
  w("c008", "Laranja",        "Orange (color)",     "כתום",              "la-RAN-zha",     "Uma camisa laranja.",      "colors",  "informal",0,"Both",["color"]),
];

// ─── MERGED EXTENDED VOCABULARY ──────────────────────────────────────────────
export const EXTENDED_VOCABULARY: VocabularyWord[] = [
  ...GREETINGS,
  ...FAMILY,
  ...TIME,
  ...NUMBERS,
  ...FOOD,
  ...TRAVEL,
  ...SHOPPING,
  ...HEALTH,
  ...ADJECTIVES,
  ...VERBS,
  ...PT_SLANG,
  ...BR_SLANG,
  ...PHRASES,
  ...NATURE,
  ...COLORS,
];

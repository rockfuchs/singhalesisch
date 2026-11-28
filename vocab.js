// Lerninhalte Version 1: Umschrift (Romanisierung), deutsche Bedeutung, Beispiel.
// Bitte Einträge vor der Reise mit einer Quelle oder einem Muttersprachler prüfen.
const VOCAB = [
  {
    id: "greetings",
    title: "Begrüßungen",
    items: [
      { ro: "Ayubowan", de: "Hallo / Guten Tag (auch zum Abschied)", note: "Ayubowan, mage nama Rock. = Guten Tag, ich heiße Rock." },
      { ro: "Kohomada?", de: "Wie geht es dir?", note: "Antwort: Mama hondin innawa. = Mir geht es gut." },
      { ro: "Mama hondin innawa", de: "Mir geht es gut", note: "" },
      { ro: "Oyage nama mokakda?", de: "Wie heißt du?", note: "Höflich: Oyage nama mokakda? (Wie heißen Sie?) ist ebenfalls gebräuchlich." },
      { ro: "Mage nama ...", de: "Mein Name ist ...", note: "Mage nama Rock. = Mein Name ist Rock." },
      { ro: "Stuti", de: "Danke", note: "Stuti obathumata! = Vielen Dank!" },
      { ro: "Samawenna", de: "Entschuldigung / Verzeihung", note: "" },
      { ro: "Ow", de: "Ja", note: "" },
      { ro: "Nehe", de: "Nein", note: "" }
    ]
  },
  {
    id: "everyday",
    title: "Alltagswörter",
    items: [
      { ro: "Vatura", de: "Wasser", note: "" },
      { ro: "Kiri", de: "Milch", note: "Kiri-thé = Tee mit Milch." },
      { ro: "Thé", de: "Tee", note: "" },
      { ro: "Bat", de: "Reis / Essen (umgangssprachlich)", note: "" },
      { ro: "Kema", de: "Essen", note: "" },
      { ro: "Gedara", de: "Zuhause / Haus", note: "" },
      { ro: "Udawwa", de: "Hilfe", note: "Udawwa karanna! = Hilf mir!" },
      { ro: "Wasikama", de: "Toilette", note: "" },
      { ro: "Hondai", de: "Gut", note: "" },
      { ro: "Naraka", de: "Schlecht", note: "" },
      { ro: "Mata thee-rennee nehe", de: "Ich verstehe nicht", note: "" },
      { ro: "Mama danne nehe", de: "Ich weiß nicht", note: "" }
    ]
  },
  {
    id: "numbers",
    title: "Zahlen",
    items: [
      { ro: "Ekaa", de: "1", note: "" },
      { ro: "Deka", de: "2", note: "" },
      { ro: "Thuna", de: "3", note: "" },
      { ro: "Hathara", de: "4", note: "" },
      { ro: "Pahe", de: "5", note: "" },
      { ro: "Haya", de: "6", note: "" },
      { ro: "Hathe", de: "7", note: "" },
      { ro: "Atha", de: "8", note: "" },
      { ro: "Naya", de: "9", note: "" },
      { ro: "Dahaya", de: "10", note: "" },
      { ro: "Wisi", de: "20", note: "" },
      { ro: "Siya", de: "100", note: "" },
      { ro: "Dahas", de: "1000", note: "" }
    ]
  },
  {
    id: "shopping",
    title: "Einkaufen",
    items: [
      { ro: "Eka kiyada?", de: "Wie viel kostet das?", note: "" },
      { ro: "Watada wadiyi", de: "Das ist zu teuer", note: "" },
      { ro: "Mata one", de: "Ich brauche / ich möchte", note: "Mata one thé. = Ich möchte Tee." },
      { ro: "Mata ... dennako", de: "Gib mir bitte ...", note: "Mata ekak dennako. = Gib mir bitte eins." },
      { ro: "Mata ekak", de: "Eins für mich", note: "" },
      { ro: "Salli", de: "Geld", note: "" },
      { ro: "Wattu", de: "Zu wenig / Rabatt sinngemäß", note: "Umgangssprachlich; besser mit Einheimischen bestätigen." },
      { ro: "Hari", de: "Okay / in Ordnung", note: "" }
    ]
  },
  {
    id: "taxi",
    title: "Taxi und Tuk-Tuk",
    items: [
      { ro: "Meter ekak", de: "Bitte mit Taxameter fahren", note: "Meter = Taxameter." },
      { ro: "... yanna one", de: "Ich möchte nach ... fahren", note: "Colombo yanna one. = Ich möchte nach Colombo." },
      { ro: "Mehe nawathanna", de: "Halt bitte hier an", note: "Mehe = hier." },
      { ro: "Kiyada?", de: "Wie viel?", note: "Kiyada yanne? = Wie viel kostet das?" },
      { ro: "Ehema yanna", de: "Fahr so los / Los geht's", note: "" },
      { ro: "Hari, mama yanawa", de: "Okay, ich fahre (mit)", note: "" }
    ]
  },
  {
    id: "slang",
    title: "Umgangssprache und Slang",
    items: [
      { ro: "Machan", de: "Kumpel / Alter (locker unter Freunden)", note: "Machan, kohomada? = Hey Kumpel, wie geht's?" },
      { ro: "Aiyo", de: "Oje / oh nein / au", note: "Ausdruck von Überraschung oder Ärger." },
      { ro: "Ane", de: "Hey / na ja (Füllwort)", note: "Ane, hari hondai! = Hey, super!" },
      { ro: "Hari hondai", de: "Super / sehr gut", note: "" },
      { ro: "Poddak", de: "Ein bisschen / etwas", note: "Poddak wadi. = Ein bisschen zu viel." },
      { ro: "Podi", de: "Klein", note: "" },
      { ro: "Loku", de: "Groß / sehr", note: "Loku wadi! = Viel zu viel!" },
      { ro: "Wadi", de: "Viel / zu", note: "" }
    ]
  }
];

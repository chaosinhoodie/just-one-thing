// === INTERNATIONALIZATION ===

const UI_DE = {
  subtitle: "Weil eins reicht",
  roll: "W\u00fcrfeln",
  tasks: "Aufgaben",
  log: "Verlauf",
  energyLabel: "Wie ist deine Energie?",
  low: "Niedrig",
  medium: "Mittel",
  high: "Hoch",
  filterByRoom: "Nach Raum filtern",
  dicePrompt: "W\u00e4hle dein Energielevel.<br>Dann w\u00fcrfle.",
  tapToRoll: "tippe zum w\u00fcrfeln",
  letsDoIt: "Los geht's \u2713",
  nahNext: "Nee, n\u00e4chste",
  timer: "\u23f1 Timer",
  timerLabel: "Nur so lange. Du schaffst das.",
  timerStart: "Start",
  timerPause: "Pause",
  timerDone: "Fertig!",
  timesUp: "Zeit um!",
  timerEndLabel: "Das war's! Du kannst aufh\u00f6ren. Oder weitermachen. Deine Entscheidung.",
  rollAgain: "Nochmal w\u00fcrfeln",
  doneForNow: "Ich bin fertig f\u00fcr heute",
  yourTaskPool: "Dein Aufgabenpool",
  addTask: "+ Aufgabe hinzuf\u00fcgen",
  logEmpty: "Noch nichts hier.<br>W\u00fcrfle eine Aufgabe und tu das Ding.<br>Kein Druck. Wirklich.",
  weekDone: "Dinge diese Woche erledigt \u2014 schau dich an",
  clearLog: "Verlauf l\u00f6schen",
  clearConfirm: "Nochmal tippen zum Best\u00e4tigen \u2014 das kann nicht r\u00fcckg\u00e4ngig gemacht werden",
  noTasks: "Keine Aufgaben passen zu deinen Filtern. Probier ein anderes Energielevel oder eine andere Kategorie!",
  proudOfMe: "Das reicht. Ich bin stolz auf mich.",
  addTaskTitle: "Aufgabe hinzuf\u00fcgen",
  addTaskSubtitle: "Sei spezifisch. Eine Aktion. Eine Oberfl\u00e4che. Du kennst das.",
  taskNameLabel: "Was ist die Aufgabe?",
  taskNamePlaceholder: "z.B. Couchtisch abwischen",
  energyLevelLabel: "Energielevel",
  categoryLabel: "Kategorie",
  estTimeLabel: "Gesch\u00e4tzte Dauer",
  addTaskBtn: "Aufgabe hinzuf\u00fcgen",
  errNoName: "Gib der Aufgabe einen Namen. Selbst Chaos braucht ein Etikett.",
  errTooShort: "Sei etwas genauer \u2014 dein zuk\u00fcnftiges Ich wird es dir danken.",
  errDuplicate: "Diese Aufgabe gibt es schon. Dein Gehirn ist nicht so vergesslich wie du denkst.",
  min: "Min",
  tasksLabel: "Aufgaben",
};

const CATEGORY_DE = {
  "Kitchen": "K\u00fcche",
  "Bathroom": "Badezimmer",
  "Laundry": "W\u00e4sche",
  "Living Areas": "Wohnbereich",
  "Bedroom": "Schlafzimmer",
  "General": "Allgemein",
  "Chaos Recovery": "Chaos Recovery"
};

const TASK_NAMES_DE = {
  // KITCHEN
  "Put away 3 clean dishes from the drying rack": "3 saubere Teile vom Abtropfgestell wegr\u00e4umen",
  "Wipe down one countertop": "Eine Arbeitsfl\u00e4che abwischen",
  "Throw away any expired items from the fridge door": "Abgelaufenes aus der K\u00fchlschrankt\u00fcr entsorgen",
  "Take out the kitchen trash": "K\u00fcchenm\u00fcll rausbringen",
  "Clean the microwave \u2014 wet paper towel, wipe, done": "Mikrowelle reinigen \u2014 feuchtes Tuch, wischen, fertig",
  "Wipe down the outside of the fridge": "K\u00fchlschrank von au\u00dfen abwischen",
  "Wash up to 10 dishes": "Bis zu 10 Teile abwaschen",
  "Load or unload the dishwasher": "Sp\u00fclmaschine ein- oder ausr\u00e4umen",
  "Wipe down all kitchen countertops": "Alle Arbeitsfl\u00e4chen abwischen",
  "Clean the stovetop": "Herd abwischen",
  "Clean out one shelf of the fridge": "Ein Fach im K\u00fchlschrank auswischen",
  "Clean the sink and faucet": "Sp\u00fcle und Wasserhahn reinigen",
  "Sweep the kitchen floor": "K\u00fcchenboden fegen",
  "Wash all remaining dishes": "Alle restlichen Teile abwaschen",
  "Clean the oven": "Backofen reinigen",
  "Mop the kitchen floor": "K\u00fcchenboden wischen",
  "Clean out the entire fridge": "Den ganzen K\u00fchlschrank ausr\u00e4umen und reinigen",
  "Wipe down all kitchen appliances": "Alle K\u00fcchenger\u00e4te abwischen",
  // BATHROOM
  "Wipe the bathroom mirror": "Badezimmerspiegel abwischen",
  "Empty the bathroom trash": "Badezimmerm\u00fcll leeren",
  "Replace hand towels with fresh ones": "Handt\u00fccher gegen frische austauschen",
  "Wipe down the bathroom sink": "Waschbecken abwischen",
  "Clean the toilet bowl \u2014 brush and flush, that's it": "Toilette putzen \u2014 B\u00fcrste, sp\u00fclen, fertig",
  "Wipe down the entire toilet (outside, seat, base)": "Toilette komplett abwischen (au\u00dfen, Sitz, Fu\u00df)",
  "Clean the bathroom sink and counter properly": "Waschbecken und Ablage richtig reinigen",
  "Mop the bathroom floor": "Badezimmerboden wischen",
  "Scrub the bathtub or shower floor": "Badewanne oder Duschboden schrubben",
  "Clean bathroom tiles around the shower": "Fliesen rund um die Dusche reinigen",
  "Clean the entire bathroom top to bottom": "Das gesamte Badezimmer von oben bis unten reinigen",
  // LAUNDRY
  "Fold one small pile of laundry \u2014 up to 10 items": "Einen kleinen W\u00e4schestapel falten \u2014 bis zu 10 Teile",
  "Sort dirty laundry into darks and lights": "Schmutzw\u00e4sche in hell und dunkel sortieren",
  "Put one folded pile away into the right drawers": "Einen gefalteten Stapel in die richtigen Schubladen r\u00e4umen",
  "Put a load of laundry in the washing machine": "Eine Ladung W\u00e4sche in die Waschmaschine tun",
  "Hang up or transfer laundry to the dryer": "W\u00e4sche aufh\u00e4ngen oder in den Trockner tun",
  "Iron 5 items": "5 Teile b\u00fcgeln",
  "Fold and put away one full load of laundry": "Eine volle Ladung W\u00e4sche falten und wegr\u00e4umen",
  "Wash, dry, fold, and put away one full load": "Eine volle Ladung waschen, trocknen, falten und wegr\u00e4umen",
  // LIVING AREAS
  "Fluff and straighten couch cushions and blankets": "Sofakissen und Decken aufsch\u00fctteln und richten",
  "Wipe down the TV screen": "Fernsehbildschirm abwischen",
  "Wipe down one windowsill": "Eine Fensterbank abwischen",
  "Dust one shelf": "Ein Regal abstauben",
  "Gather cups, plates, or trash from the living room": "Tassen, Teller oder M\u00fcll aus dem Wohnzimmer sammeln",
  "Vacuum one room": "Ein Zimmer saugen",
  "Dust all surfaces in one room": "Alle Fl\u00e4chen in einem Zimmer abstauben",
  "Wipe down all windowsills in one room": "Alle Fensterb\u00e4nke in einem Zimmer abwischen",
  "Organize one area of clutter \u2014 one table, one corner": "Einen Bereich aufr\u00e4umen \u2014 ein Tisch, eine Ecke",
  "Vacuum the entire living area": "Den gesamten Wohnbereich saugen",
  "Clean all windows in one room": "Alle Fenster in einem Zimmer putzen",
  "Move furniture and vacuum underneath": "M\u00f6bel verr\u00fccken und darunter saugen",
  // BEDROOM
  "Make the bed \u2014 just pull up the duvet, done": "Bett machen \u2014 einfach Decke hochziehen, fertig",
  "Tidy your bedside table": "Nachttisch aufr\u00e4umen",
  "Put 5 clothing items back where they belong": "5 Kleidungsst\u00fccke an ihren Platz zur\u00fccklegen",
  "Change the pillowcases": "Kissenbez\u00fcge wechseln",
  "Change the full bed sheets": "Bettw\u00e4sche komplett wechseln",
  "Organize one drawer": "Eine Schublade ordnen",
  "Vacuum the bedroom floor": "Schlafzimmerboden saugen",
  "Organize one section of your closet": "Einen Bereich im Kleiderschrank ordnen",
  "Vacuum under the bed and around furniture": "Unter dem Bett und um M\u00f6bel herum saugen",
  // GENERAL
  "Take out one bag of trash or recycling": "Einen M\u00fcllbeutel rausbringen",
  "Replace one empty trash bag": "Einen leeren M\u00fcllbeutel ersetzen",
  "Water one plant": "Eine Pflanze gie\u00dfen",
  "Wipe down 3 light switches": "3 Lichtschalter abwischen",
  "Wipe down 3 door handles": "3 T\u00fcrgriffe abwischen",
  "Sweep one room": "Ein Zimmer fegen",
  "Mop one room of hard floor": "Einen Raum mit Hartboden wischen",
  "Vacuum the stairs": "Treppe saugen",
  "Water all plants": "Alle Pflanzen gie\u00dfen",
  "Take out all trash and recycling": "Allen M\u00fcll und Recycling rausbringen",
  "Dust one ceiling fan": "Einen Deckenventilator abstauben",
  "Sort and organize the current mail pile": "Den aktuellen Poststapel sortieren",
  "Clean baseboards in one room": "Fu\u00dfleisten in einem Zimmer reinigen",
  "Mop all hard floors": "Alle Hartb\u00f6den wischen",
  "Clean all pet areas \u2014 litter box, bowls, bedding": "Alle Haustierbereiche reinigen \u2014 Katzenklo, N\u00e4pfe, K\u00f6rbchen",
  // CHAOS RECOVERY
  "Collect all cups and dishes from one other room": "Alle Tassen und Teller aus einem anderen Zimmer einsammeln",
  "Throw away 5 visible pieces of trash from one surface": "5 sichtbare M\u00fcllteile von einer Oberfl\u00e4che entsorgen",
  "Clear food wrappers and containers from one surface": "Essensverpackungen von einer Oberfl\u00e4che entfernen",
  "Gather all empty bottles from one room into one spot": "Alle Leergutflaschen aus einem Raum zusammensammeln",
  "Open and sort 5 pieces of mail \u2014 keep or toss, that's it": "5 Briefe \u00f6ffnen und sortieren \u2014 behalten oder weg, mehr nicht",
  "Gather all scattered medications into one spot": "Alle verstreuten Medikamente an einem Ort sammeln",
  "Throw away one bag of obvious trash \u2014 don't sort, just toss": "Einen Beutel offensichtlichen M\u00fcll wegwerfen \u2014 nicht sortieren, einfach weg",
  "Plug in and charge one dead device": "Ein leeres Ger\u00e4t einstecken und laden",
  "Put all shoes by the front door": "Alle Schuhe an die Haust\u00fcr stellen",
  "Throw away dead flowers or old food delivery packaging": "Verwelkte Blumen oder alte Lieferverpackungen entsorgen",
  "Wipe down one sticky or grimy surface": "Eine klebrige oder schmutzige Oberfl\u00e4che abwischen",
  "Collect all dirty laundry from the flat into one pile": "Alle Schmutzw\u00e4sche aus der Wohnung auf einen Haufen sammeln",
  "Clear off one chair or couch that became a storage unit": "Einen Stuhl oder Sofa freir\u00e4umen, der zum Lager wurde",
  "Sort one doom pile \u2014 trash, keep, decide later": "Einen Doom-Pile sortieren \u2014 M\u00fcll, behalten, sp\u00e4ter entscheiden",
  "Take all accumulated trash bags outside": "Alle angesammelten M\u00fcllbeutel nach drau\u00dfen bringen",
  "Cut down and flatten cardboard boxes for recycling": "Kartons kleinschneiden und flach machen f\u00fcrs Recycling",
  "Collect all empty bottles and prepare for return/pickup": "Leergut sammeln und f\u00fcr R\u00fcckgabe vorbereiten",
  "Open and sort the entire mail pile": "Den gesamten Poststapel \u00f6ffnen und sortieren",
  "Clear expired food from one fridge shelf and one pantry shelf": "Abgelaufenes aus einem K\u00fchlschrankfach und einem Vorratsregal entsorgen",
  "Clear off and wipe down one entire surface \u2014 desk, table, or counter": "Eine komplette Oberfl\u00e4che freir\u00e4umen und abwischen \u2014 Schreibtisch, Tisch oder Theke",
  "Collect dishes from all rooms, wash or load them": "Geschirr aus allen R\u00e4umen sammeln und abwaschen oder einr\u00e4umen",
  "Sort and bag up 2-3 doom piles": "2-3 Doom-Piles sortieren und eint\u00fcten",
  "Gather and take out all trash from every room": "Allen M\u00fcll aus jedem Raum sammeln und rausbringen",
  "Order groceries delivery and put away when it arrives": "Lebensmittellieferung bestellen und einr\u00e4umen",
  "Prepare empty bottles for beverage delivery swap": "Leergut f\u00fcr den Getr\u00e4nkelieferanten vorbereiten"
};

const COMPLETION_DE = [
  "Du hast das gerade freiwillig gemacht. Wer BIST du \u00fcberhaupt?",
  "Erledigt. Deine Wohnung ist 0,3% weniger chaotisch. Statistisch signifikant.",
  "Schau dich an, wie ein funktionierender Erwachsener. Atemberaubend.",
  "Aufgabe erledigt. Serotonin immer noch nicht gefunden, aber die Oberfl\u00e4che ist sauber.",
  "Du hast ein Ding getan. DAS Ding. Das ist mehr als die meisten vor dem Mittag schaffen.",
  "Heilige Schei\u00dfe, du hast es tats\u00e4chlich gemacht. Ich weine nicht, du weinst.",
  "Diese Aufgabe hatte es verdient. Totaler Takedown.",
  "Erledigt. Die Entropie des Universums hat sich gerade leicht verlangsamt.",
  "Du hast das mit ADHS gemacht. Das ist wie ein Marathon in Flip-Flops. Respekt.",
  "Fertig! Dein Gehirn hat nein gesagt und du hast es trotzdem gemacht. Legend\u00e4r.",
  "Noch eine bei\u00dft ins Gras. Dein Zuhause hat jetzt Angst vor dir.",
  "Aufgabe vernichtet. Dopamin kommt vielleicht nicht, aber saubere Fl\u00e4chen schon.",
  "Klein? Klar. Aber die Entropie hat gerade eine Runde verloren. Und du hast gewonnen.",
  "Das war nicht nichts. Das war etwas. Und etwas > nichts. Immer.",
  "Dein vergangenes Ich hat das Chaos hinterlassen. Dein jetziges Ich hat es geregelt. Wachstum.",
  "Eine Sache erledigt. Der Rest kann warten. Oder nicht. Du entscheidest.",
  "Irgendwo hat gerade ein Neurotypischer eine To-Do-Liste geschrieben. Du hast das \u00fcbersprungen und direkt gemacht. \u00dcberlegener Schachzug.",
  "Erledigt. Du bist quasi eine Hausgottheit an diesem Punkt.",
  "Exekutive Funktion wer? Du hast gerade das ganze System umgangen.",
  "Chaos: 9.412. Du: 1. Aber diese 1 war HEUTE und sie z\u00e4hlt.",
];

const REROLL_DE = [
  "Verst\u00e4ndlich. N\u00e4chste.",
  "Nicht dein Ding? Same. Weiter.",
  "Dein W\u00fcrfel, deine Regeln.",
  "PDA sagt nein? PDA wird respektiert.",
  "Mutiger Skip. Gef\u00e4llt mir.",
  "Die Aufgabe kann warten. L\u00e4uft nicht weg.",
  "N\u00e4chste! Das hier ist keine Hochzeit.",
  "Die Aufgabe wurde h\u00f6flich abgelehnt.",
  "Notiert. Weiter. Keine Gef\u00fchle verletzt.",
  "Dein Gehirn, deine Entscheidung. Immer.",
];

const SUMMARY_DE = {
  1: {
    headline: "Du hast eine Sache getan.",
    message: "Das ist buchst\u00e4blich der Name der App. Mission erf\u00fcllt. Vertrag eingehalten. Geh dich ausruhen.",
    closer: "Eins > null. Immer. Mathe l\u00fcgt nicht."
  },
  2: {
    headline: "Zwei ganze Sachen.",
    message: "Das ist doppelt so viel wie die App verlangt hat. Overachiever-Energie, ehrlich.",
    closer: "Dein Zuhause ist besser als vorher. Das ist was z\u00e4hlt."
  },
  3: {
    headline: "Drei Sachen erledigt.",
    message: "Die Exekutive Funktion wollte dich stoppen und du hast einfach... nicht zugeh\u00f6rt. Unglaubliches Verhalten.",
    closer: "Drei Dinge, die dein Gehirn f\u00fcr unm\u00f6glich hielt. Schau sie dir an."
  },
  4: {
    headline: "Vier Aufgaben besiegt.",
    message: "Du bist quasi ein Haushaltvigilant. Das Chaos hatte keine Chance.",
    closer: "Du warst heute f\u00fcr dich da. Das ist nicht klein."
  },
  5: {
    headline: "F\u00dcNF Sachen?!",
    message: "Niemand hat dich gebeten Overachiever zu sein, aber hier sind wir. Dein Zuhause ist dir aktiv dankbar.",
    closer: "Ernsthaft. H\u00f6r auf. Setz dich hin. Du hast es dir zehnmal verdient."
  },
  many: {
    headline: "Sachen heute erledigt.",
    message: "Was bist du, ein Putz-Kryptid? Das ist ungehinderter Produktivit\u00e4tswahn und ich FEIERE es.",
    closer: "Okay Legende, ruh dich jetzt aus. Du hast die Staubh\u00e4schen genug erschreckt f\u00fcr heute."
  }
};

// === LANGUAGE HELPERS ===
let lang = 'en';

function tName(name) {
  if (lang === 'de' && TASK_NAMES_DE[name]) return TASK_NAMES_DE[name];
  return name;
}

function tCat(cat) {
  if (lang === 'de' && CATEGORY_DE[cat]) return CATEGORY_DE[cat];
  return cat;
}

function t(key) {
  if (lang === 'de' && UI_DE[key]) return UI_DE[key];
  return null;
}

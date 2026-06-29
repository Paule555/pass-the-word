import type { Card } from '../game/types'

/**
 * Kartensatz für „Pass the Word".
 *
 * Eine Karte hat genau 6 thematisch verwandte Begriffe – bewusst ähnlich
 * gewählt, damit das Raten am Ende nicht trivial ist. Alle Begriffe auf Deutsch.
 *
 * Neue Karten hinzufügen: einfach ein weiteres Objekt mit eindeutiger `id`,
 * einer `kategorie` und genau 6 `begriffe` ergänzen.
 */
export const CARDS: Card[] = [
  // ── Berühmte Personen & Figuren ───────────────────────────────────────────
  {
    id: 'filmschurken',
    kategorie: 'Filmschurken',
    begriffe: ['Darth Vader', 'Joker', 'Voldemort', 'Sauron', 'Hannibal Lecter', 'Thanos'],
  },
  {
    id: 'superhelden',
    kategorie: 'Superhelden',
    begriffe: ['Superman', 'Batman', 'Spider-Man', 'Hulk', 'Iron Man', 'Wonder Woman'],
  },
  {
    id: 'maerchenfiguren',
    kategorie: 'Märchenfiguren',
    begriffe: ['Schneewittchen', 'Rotkäppchen', 'Aschenputtel', 'Rapunzel', 'Dornröschen', 'Hänsel'],
  },
  {
    id: 'klassische-monster',
    kategorie: 'Klassische Monster',
    begriffe: ['Dracula', 'Frankenstein', 'Werwolf', 'Mumie', 'Zombie', 'Gespenst'],
  },
  {
    id: 'disney-figuren',
    kategorie: 'Disney-Figuren',
    begriffe: ['Micky Maus', 'Donald Duck', 'Goofy', 'Pluto', 'Dagobert', 'Daisy'],
  },

  // ── Filme & Serien ────────────────────────────────────────────────────────
  {
    id: 'star-wars',
    kategorie: 'Star Wars',
    begriffe: ['Luke Skywalker', 'Yoda', 'Han Solo', 'Chewbacca', 'R2-D2', 'Prinzessin Leia'],
  },
  {
    id: 'zeichentrickserien',
    kategorie: 'Zeichentrickserien',
    begriffe: ['Die Simpsons', 'SpongeBob', 'Tom und Jerry', 'Familie Feuerstein', 'Scooby-Doo', 'Pokémon'],
  },
  {
    id: 'fantasy-welten',
    kategorie: 'Fantasy-Welten',
    begriffe: ['Herr der Ringe', 'Harry Potter', 'Narnia', 'Game of Thrones', 'Der Hobbit', 'Mittelerde'],
  },

  // ── Tiere ─────────────────────────────────────────────────────────────────
  {
    id: 'raubkatzen',
    kategorie: 'Raubkatzen',
    begriffe: ['Löwe', 'Tiger', 'Leopard', 'Gepard', 'Jaguar', 'Puma'],
  },
  {
    id: 'meerestiere',
    kategorie: 'Meerestiere',
    begriffe: ['Hai', 'Wal', 'Delfin', 'Tintenfisch', 'Qualle', 'Seestern'],
  },
  {
    id: 'voegel',
    kategorie: 'Vögel',
    begriffe: ['Adler', 'Eule', 'Pinguin', 'Papagei', 'Specht', 'Storch'],
  },
  {
    id: 'haustiere',
    kategorie: 'Haustiere',
    begriffe: ['Hund', 'Katze', 'Hamster', 'Wellensittich', 'Kaninchen', 'Meerschweinchen'],
  },
  {
    id: 'insekten',
    kategorie: 'Insekten',
    begriffe: ['Biene', 'Ameise', 'Schmetterling', 'Marienkäfer', 'Libelle', 'Heuschrecke'],
  },

  // ── Essen & Trinken ───────────────────────────────────────────────────────
  {
    id: 'obst',
    kategorie: 'Obst',
    begriffe: ['Apfel', 'Banane', 'Erdbeere', 'Kirsche', 'Ananas', 'Wassermelone'],
  },
  {
    id: 'gemuese',
    kategorie: 'Gemüse',
    begriffe: ['Karotte', 'Tomate', 'Gurke', 'Brokkoli', 'Paprika', 'Zwiebel'],
  },
  {
    id: 'suessigkeiten',
    kategorie: 'Süßigkeiten',
    begriffe: ['Schokolade', 'Gummibärchen', 'Lakritz', 'Bonbon', 'Kaugummi', 'Marshmallow'],
  },
  {
    id: 'heissgetraenke',
    kategorie: 'Heißgetränke',
    begriffe: ['Kaffee', 'Tee', 'Kakao', 'Glühwein', 'Espresso', 'Cappuccino'],
  },
  {
    id: 'backwaren',
    kategorie: 'Backwaren',
    begriffe: ['Brezel', 'Croissant', 'Donut', 'Muffin', 'Baguette', 'Bagel'],
  },

  // ── Orte & Länder ─────────────────────────────────────────────────────────
  {
    id: 'hauptstaedte',
    kategorie: 'Europäische Hauptstädte',
    begriffe: ['Berlin', 'Paris', 'Rom', 'Madrid', 'London', 'Wien'],
  },
  {
    id: 'sehenswuerdigkeiten',
    kategorie: 'Sehenswürdigkeiten',
    begriffe: ['Eiffelturm', 'Kolosseum', 'Pyramiden', 'Freiheitsstatue', 'Big Ben', 'Brandenburger Tor'],
  },
  {
    id: 'inseln',
    kategorie: 'Inseln',
    begriffe: ['Mallorca', 'Sylt', 'Island', 'Hawaii', 'Kreta', 'Bali'],
  },
  {
    id: 'gewaesser',
    kategorie: 'Gewässer',
    begriffe: ['Nordsee', 'Bodensee', 'Rhein', 'Donau', 'Mittelmeer', 'Atlantik'],
  },

  // ── Gegenstände ───────────────────────────────────────────────────────────
  {
    id: 'kuechengeraete',
    kategorie: 'Küchengeräte',
    begriffe: ['Toaster', 'Mixer', 'Wasserkocher', 'Kühlschrank', 'Mikrowelle', 'Herd'],
  },
  {
    id: 'werkzeuge',
    kategorie: 'Werkzeuge',
    begriffe: ['Hammer', 'Schraubenzieher', 'Säge', 'Zange', 'Bohrer', 'Feile'],
  },
  {
    id: 'musikinstrumente',
    kategorie: 'Musikinstrumente',
    begriffe: ['Gitarre', 'Klavier', 'Geige', 'Trompete', 'Schlagzeug', 'Flöte'],
  },
  {
    id: 'sportgeraete',
    kategorie: 'Sportgeräte',
    begriffe: ['Fußball', 'Tennisschläger', 'Skateboard', 'Fahrrad', 'Hantel', 'Ski'],
  },

  // ── Berufe ────────────────────────────────────────────────────────────────
  {
    id: 'handwerksberufe',
    kategorie: 'Handwerksberufe',
    begriffe: ['Bäcker', 'Maurer', 'Tischler', 'Elektriker', 'Klempner', 'Dachdecker'],
  },
  {
    id: 'im-krankenhaus',
    kategorie: 'Im Krankenhaus',
    begriffe: ['Arzt', 'Krankenpfleger', 'Chirurg', 'Hebamme', 'Apotheker', 'Sanitäter'],
  },
  {
    id: 'kreative-berufe',
    kategorie: 'Kreative Berufe',
    begriffe: ['Maler', 'Musiker', 'Schauspieler', 'Schriftsteller', 'Fotograf', 'Tänzer'],
  },
  {
    id: 'uniform-berufe',
    kategorie: 'Berufe in Uniform',
    begriffe: ['Polizist', 'Feuerwehrmann', 'Pilot', 'Soldat', 'Kapitän', 'Briefträger'],
  },
]

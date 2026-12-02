export type ActivityCategory =
  | 'Landmark'
  | 'Museum'
  | 'Dining'
  | 'Neighborhood Walk'
  | 'Market'
  | 'Viewpoint';

export type TimePeriod = 'Morning' | 'Midday' | 'Afternoon' | 'Evening';

export interface ItineraryActivity {
  id: string;
  time: string;
  period: TimePeriod;
  title: string;
  location: string;
  category: ActivityCategory;
  duration: string;
  description: string;
  tip: string;
}

export interface ItineraryDay {
  dayNumber: 1 | 2 | 3;
  title: string;
  neighborhoodFocus: string;
  summary: string;
  activities: ItineraryActivity[];
}

export interface PackingItem {
  id: string;
  name: string;
  category: string;
  reason: string;
}

export interface CityItinerary {
  id: 'rome' | 'paris' | 'tokyo' | 'new-york';
  city: string;
  country: string;
  region: string;
  tagline: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  walkingFocus: string;
  transitNote: string;
  localNote: string;
  days: [ItineraryDay, ItineraryDay, ItineraryDay];
  packingList: [PackingItem, PackingItem, PackingItem, PackingItem, PackingItem];
}

export const BUILT_IN_ITINERARIES: CityItinerary[] = [
  {
    id: 'rome',
    city: 'Rome',
    country: 'Italy',
    region: 'Southern Europe',
    tagline: 'Classical antiquity, Renaissance piazzas, and neighborhood trattorias.',
    summary:
      'Designed around walkable clusters so you cross two millennia of Roman history without rushing across town. Mornings open at major monuments before crowds build; afternoons drift into artisans’ lanes and riverside dining.',
    imageUrl: '/src/assets/images/city_rome_1796218353329.jpg',
    imageAlt: 'Travertine arches of the Roman Forum framed by cypress trees in morning light',
    imageCaption: 'Fig. 1 — Morning light across the Roman Forum and Palatine ruins.',
    walkingFocus: '8–10 km daily on cobblestones',
    transitNote: 'Metro Lines A & B plus tram 8 for Trastevere',
    localNote: 'Carry a refillable bottle for public nasone fountains',
    days: [
      {
        dayNumber: 1,
        title: 'Ancient Foundations & Monti',
        neighborhoodFocus: 'Colosseo · Palatine Hill · Monti',
        summary:
          'Begin with imperial Rome at daybreak, lunch in the village-like lanes of Rione Monti, and climb Capitoline Hill for dusk over the Forum.',
        activities: [
          {
            id: 'rome-d1-1',
            time: '08:30',
            period: 'Morning',
            title: 'Colosseum Arena & Upper Tier',
            location: 'Piazza del Colosseo',
            category: 'Landmark',
            duration: '1h 45m',
            description:
              'Enter with the first morning wave to walk the elliptical travertine walkways and inspect the exposed hypogeum chambers below the arena floor.',
            tip: 'Book timed entry directly via the official Parco Colosseo portal 30 days ahead.',
          },
          {
            id: 'rome-d1-2',
            time: '10:30',
            period: 'Morning',
            title: 'Roman Forum & Palatine Hill',
            location: 'Via Sacra',
            category: 'Landmark',
            duration: '2h 00m',
            description:
              'Trace the Via Sacra past the Arch of Titus and Temple of Vesta, then ascend the cypress-shaded Palatine gardens overlooking Circus Maximus.',
            tip: 'Use the Farnese Gardens terrace on Palatine Hill for the clearest panoramic view of the Forum.',
          },
          {
            id: 'rome-d1-3',
            time: '13:00',
            period: 'Midday',
            title: 'Seasonal Pasta in Rione Monti',
            location: 'Via dei Serpenti',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Step up into Monti’s quiet ivy-draped streets for tonnarelli cacio e pepe or braised artichokes alla romana at a neighborhood osteria.',
            tip: 'Look for daily blackboard specials rather than laminated tourist menus near Via Cavour.',
          },
          {
            id: 'rome-d1-4',
            time: '15:00',
            period: 'Afternoon',
            title: 'San Pietro in Vincoli & Monti Boutiques',
            location: 'Piazza di San Pietro in Vincoli',
            category: 'Neighborhood Walk',
            duration: '1h 30m',
            description:
              'View Michelangelo’s marble Moses inside the quiet basilica, then browse independent leather studios and bookshops along Via del Boschetto.',
            tip: 'The basilica closes briefly at midday; mid-afternoon offers calm lighting inside the nave.',
          },
          {
            id: 'rome-d1-5',
            time: '17:30',
            period: 'Afternoon',
            title: 'Capitoline Museums & Terrace Overlook',
            location: 'Piazza del Campidoglio',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Explore Michelangelo’s trapezoidal square and the world’s oldest public museum, housing the Capitoline Wolf and Marcus Aurelius bronze.',
            tip: 'Walk behind Palazzo Senatorio afterward for a free sunset vantage over the Forum columns.',
          },
          {
            id: 'rome-d1-6',
            time: '20:00',
            period: 'Evening',
            title: 'Evening Passeggiata & Dinner near Campo de’ Fiori',
            location: 'Via dei Giubbonari',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Finish the evening in the historic center with crispy supplì street snacks followed by wood-fired Roman pinsa or saltimbocca.',
            tip: 'Roman dinner service begins around 20:00; arriving at 19:30 secures outdoor seating.',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Vatican Treasures & Historic Center',
        neighborhoodFocus: 'Vatican City · Borgo · Pantheon · Piazza Navona',
        summary:
          'Cross the Tiber early for the Vatican Museums and St. Peter’s Basilica, then wind east through Baroque fountains and the Pantheon.',
        activities: [
          {
            id: 'rome-d2-1',
            time: '08:00',
            period: 'Morning',
            title: 'St. Peter’s Basilica & Dome Climb',
            location: 'Piazza San Pietro',
            category: 'Landmark',
            duration: '1h 45m',
            description:
              'Arrive at opening hour to see Michelangelo’s Pietà and Bernini’s bronze baldachin in near silence before climbing the dome cupola.',
            tip: 'Shoulders and knees must be covered; take the elevator partway up the dome to save 230 steps.',
          },
          {
            id: 'rome-d2-2',
            time: '10:15',
            period: 'Morning',
            title: 'Vatican Museums & Sistine Chapel',
            location: 'Viale Vaticano',
            category: 'Museum',
            duration: '2h 45m',
            description:
              'Move through the Gallery of Maps, Raphael Rooms, and the Bramante staircase leading to the frescoed ceiling of the Sistine Chapel.',
            tip: 'Skip the crowded café inside and save lunch for the Prati neighborhood right outside the walls.',
          },
          {
            id: 'rome-d2-3',
            time: '13:30',
            period: 'Midday',
            title: 'Bakery & Espresso Stop in Prati',
            location: 'Via Cola di Rienzo',
            category: 'Dining',
            duration: '1h 00m',
            description:
              'Recharge in residential Prati with Roman pizza al taglio sold by weight, seasonal salads, and a classic macchiato at the bar.',
            tip: 'Standing at the coffee counter (al banco) is both faster and standard local etiquette.',
          },
          {
            id: 'rome-d2-4',
            time: '15:00',
            period: 'Afternoon',
            title: 'Castel Sant’Angelo & Ponte Sant’Angelo',
            location: 'Lungotevere Castello',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Walk Hadrian’s cylindrical mausoleum-turned-papal-fortress and cross the angel-lined pedestrian bridge back toward the historic core.',
            tip: 'The upper ramparts provide a sweeping view of St. Peter’s dome aligned with the river.',
          },
          {
            id: 'rome-d2-5',
            time: '17:00',
            period: 'Afternoon',
            title: 'Pantheon & Piazza Navona Walk',
            location: 'Piazza della Rotonda',
            category: 'Neighborhood Walk',
            duration: '1h 45m',
            description:
              'Stand beneath the unreinforced concrete oculus of the Pantheon, then wander through San Luigi dei Francesi to see Caravaggio’s canvases.',
            tip: 'Admission to the Pantheon requires a timed ticket; late afternoon sun beams sharply through the oculus.',
          },
          {
            id: 'rome-d2-6',
            time: '19:45',
            period: 'Evening',
            title: 'Trevi Fountain & Osteria Supper',
            location: 'Via delle Muratte',
            category: 'Dining',
            duration: '1h 45m',
            description:
              'Visit the illuminated Baroque cascade at twilight before turning into quieter side streets near Quirinale for rigatoni all’amatriciana.',
            tip: 'Artisanal gelaterias near Piazza della Maddalena use natural fruit and pistachio without bright dyes.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'Galleries, Gardens & Trastevere',
        neighborhoodFocus: 'Villa Borghese · Jewish Ghetto · Trastevere',
        summary:
          'Spend a refined morning among Bernini sculptures, explore Rome’s culinary heart in the Jewish Ghetto, and close in lantern-lit Trastevere.',
        activities: [
          {
            id: 'rome-d3-1',
            time: '09:00',
            period: 'Morning',
            title: 'Galleria Borghese Sculptures',
            location: 'Piazzale Scipione Borghese',
            category: 'Museum',
            duration: '2h 00m',
            description:
              'Admire Bernini’s Apollo and Daphne and Canova’s Pauline Bonaparte inside Cardinal Borghese’s intimate 17th-century villa.',
            tip: 'Strict 2-hour timed slots sell out weeks early; arrive 20 minutes prior to check bags.',
          },
          {
            id: 'rome-d3-2',
            time: '11:15',
            period: 'Morning',
            title: 'Villa Borghese & Pincio Terrace',
            location: 'Viale del Belvedere',
            category: 'Viewpoint',
            duration: '1h 15m',
            description:
              'Stroll beneath umbrella pines to the Pincio balustrade overlooking Piazza del Popolo, then descend the Spanish Steps.',
            tip: 'Keep walking down Via Margutta, a tranquil vine-covered lane historically home to artists.',
          },
          {
            id: 'rome-d3-3',
            time: '13:00',
            period: 'Midday',
            title: 'Lunch in the Historic Jewish Quarter',
            location: 'Via del Portico d’Ottavia',
            category: 'Dining',
            duration: '1h 30m',
            description:
              'Savor crispy carciofi alla giudia (fried artichokes) and stuffed zucchini blossoms beside the ancient Theatre of Marcellus.',
            tip: 'Stop by a kosher bakery nearby for ricotta and sour-cherry tart (crostata di visciole).',
          },
          {
            id: 'rome-d3-4',
            time: '15:00',
            period: 'Afternoon',
            title: 'Tiber Island & Santa Maria in Trastevere',
            location: 'Piazza di Santa Maria in Trastevere',
            category: 'Neighborhood Walk',
            duration: '1h 45m',
            description:
              'Cross the ancient Ponte Fabricio over Tiber Island into Trastevere to inspect 12th-century golden apse mosaics.',
            tip: 'Wander the narrow lanes south of Viale di Trastevere for quieter local workshops.',
          },
          {
            id: 'rome-d3-5',
            time: '17:15',
            period: 'Afternoon',
            title: 'Gianicolo Hill Sunset Overlook',
            location: 'Piazzale Giuseppe Garibaldi',
            category: 'Viewpoint',
            duration: '1h 15m',
            description:
              'Climb the botanical steps up Janiculum Hill for an unhurried panoramic sweep across every Roman dome and bell tower.',
            tip: 'Bus 115 loops up the hill if you prefer to save your legs for the walk back down.',
          },
          {
            id: 'rome-d3-6',
            time: '19:30',
            period: 'Evening',
            title: 'Farewell Trattoria & Aperitivo in Trastevere',
            location: 'Vicolo del Cinque',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Toast the final night with a local Lazio white wine and classic Roman mains in one of Trastevere’s family-run dining rooms.',
            tip: 'Reserve a table a few days ahead, especially Thursday through Sunday.',
          },
        ],
      },
    ],
    packingList: [
      {
        id: 'rome-pack-1',
        name: 'Cushioned flat walking shoes',
        category: 'Footwear',
        reason: 'Protects ankles across uneven sampietrini cobblestones in the Forum and Trastevere.',
      },
      {
        id: 'rome-pack-2',
        name: 'Breathable shawl or light scarf',
        category: 'Attire',
        reason: 'Covers shoulders quickly for entry to St. Peter’s Basilica and historic churches.',
      },
      {
        id: 'rome-pack-3',
        name: 'Refillable water bottle',
        category: 'Essentials',
        reason: 'Refills easily with cold drinking water at Rome’s public nasone stone fountains.',
      },
      {
        id: 'rome-pack-4',
        name: 'Sunglasses and packable sun hat',
        category: 'Sun Protection',
        reason: 'Provides shade during open-air midday walks through the Colosseum and Palatine Hill.',
      },
      {
        id: 'rome-pack-5',
        name: 'Type L / C plug adapter & small daypack',
        category: 'Gear',
        reason: 'Fits Italian outlets and passes museum bag checks smoothly (under 40 × 35 cm).',
      },
    ],
  },
  {
    id: 'paris',
    city: 'Paris',
    country: 'France',
    region: 'Western Europe',
    tagline: 'Riverfront boulevards, Impressionist light, and neighborhood bakeries.',
    summary:
      'Structured along the Seine and distinct arrondissements—balancing iconic collections like the Louvre and Musée d’Orsay with quiet Left Bank bookshops, covered passages, and evening bistro life.',
    imageUrl: '/src/assets/images/city_paris_1796218354328.jpg',
    imageAlt: 'Classic Haussmann limestone facades and stone bridge along the Seine in morning light',
    imageCaption: 'Fig. 2 — Morning light along the Left Bank quays and Pont Neuf.',
    walkingFocus: '7–10 km daily along flat river quays',
    transitNote: 'Metro lines 1 & 4 plus RER C cover every district',
    localNote: 'Boulangeries open early; most museums close Mondays or Tuesdays',
    days: [
      {
        dayNumber: 1,
        title: 'Île de la Cité, Louvre & Palais-Royal',
        neighborhoodFocus: 'Île de la Cité · 1st Arrondissement · Tuileries',
        summary:
          'Start on the historic island cradle of Paris, move through the Louvre’s sunlit sculpture courts, and finish in the 19th-century covered arcades.',
        activities: [
          {
            id: 'paris-d1-1',
            time: '08:30',
            period: 'Morning',
            title: 'Île de la Cité & Sainte-Chapelle',
            location: 'Boulevard du Palais',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Cross Pont Neuf with a warm croissant in hand, inspect the restored facade of Notre-Dame, and step inside Sainte-Chapelle’s jewel-box stained glass.',
            tip: 'Morning sunlight illuminates the eastern stained-glass lancets most vividly.',
          },
          {
            id: 'paris-d1-2',
            time: '10:30',
            period: 'Morning',
            title: 'The Louvre: Curated Masterworks Route',
            location: 'Rue de Rivoli',
            category: 'Museum',
            duration: '2h 30m',
            description:
              'Focus on the Richelieu French sculptures, the Winged Victory of Samothrace, and Italian Renaissance galleries rather than attempting every wing.',
            tip: 'Enter via the Carrousel du Louvre underground entrance to avoid the glass pyramid queue.',
          },
          {
            id: 'paris-d1-3',
            time: '13:15',
            period: 'Midday',
            title: 'Bistro Lunch in Palais-Royal',
            location: 'Rue de Valois',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Dine tucked beside the Palais-Royal colonnade on leek vinaigrette, steak frites, or flaky savory galettes.',
            tip: 'Ask for the prix-fixe formule du midi (weekday lunch menu) for outstanding value.',
          },
          {
            id: 'paris-d1-4',
            time: '15:00',
            period: 'Afternoon',
            title: 'Jardin des Tuileries & Musée de l’Orangerie',
            location: 'Place de la Concorde',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Walk past the octagonal Tuileries fountains to view Monet’s monumental Water Lilies inside two purpose-built oval daylight rooms.',
            tip: 'Book the Orangerie timed ticket alongside your Louvre reservation.',
          },
          {
            id: 'paris-d1-5',
            time: '17:15',
            period: 'Afternoon',
            title: 'Covered Passages: Galerie Vivienne',
            location: 'Rue des Petits-Champs',
            category: 'Neighborhood Walk',
            duration: '1h 15m',
            description:
              'Stroll beneath glass skylights and mosaic floors through Paris’s historic 1820s shopping arcades, antiquarian bookshops, and wine merchants.',
            tip: 'Pair Galerie Vivienne with nearby Passage Choiseul or Passage des Panoramas.',
          },
          {
            id: 'paris-d1-6',
            time: '19:45',
            period: 'Evening',
            title: 'Traditional Brasserie near Bourse',
            location: 'Rue Vivienne',
            category: 'Dining',
            duration: '1h 45m',
            description:
              'Settle onto red velvet banquettes under Art Nouveau mirrors for duck confit, onion soup gratinée, and crème caramel.',
            tip: 'Classic brasseries serve continuously until late evening if you prefer an unhurried schedule.',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Left Bank Museums & Eiffel Twilight',
        neighborhoodFocus: 'Saint-Germain · Musée d’Orsay · Champ de Mars',
        summary:
          'Dedicate the second day to the Left Bank: Impressionist masterworks inside a Beaux-Arts railway station, Luxembourg Gardens, and riverfront twilight.',
        activities: [
          {
            id: 'paris-d2-1',
            time: '09:00',
            period: 'Morning',
            title: 'Musée d’Orsay & Impressionist Gallery',
            location: 'Esplanade Valéry Giscard d’Estaing',
            category: 'Museum',
            duration: '2h 15m',
            description:
              'Head straight to the fifth floor beneath the monumental station clock to see works by Manet, Degas, Renoir, and Van Gogh.',
            tip: 'Step onto the exterior fifth-floor terrace overlooking Sacré-Cœur across the river.',
          },
          {
            id: 'paris-d2-2',
            time: '11:30',
            period: 'Morning',
            title: 'Saint-Germain-des-Prés & Rue Jacob',
            location: 'Boulevard Saint-Germain',
            category: 'Neighborhood Walk',
            duration: '1h 15m',
            description:
              'Browse printmakers, independent patisseries, and historic literary cafés along Rue Bonaparte and Place Furstenberg.',
            tip: 'Sample single-origin chocolates or fruit tarts from the artisan pastry shops on Rue Jacob.',
          },
          {
            id: 'paris-d2-3',
            time: '13:00',
            period: 'Midday',
            title: 'Market Picnic or Café Lunch by Luxembourg',
            location: 'Rue de Seine',
            category: 'Market',
            duration: '1h 30m',
            description:
              'Pick up Comté cheese, crusty baguette tradition, and roasted figs along Rue de Buci to enjoy in the Jardin du Luxembourg.',
            tip: 'Pull two green iron chairs near the Medici Fountain on the eastern side of the park.',
          },
          {
            id: 'paris-d2-4',
            time: '15:00',
            period: 'Afternoon',
            title: 'Musée Rodin & Hôtel des Invalides',
            location: 'Rue de Varenne',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Wander the rose-lined sculpture gardens of Hôtel Biron where The Thinker and The Gates of Hell stand in open air.',
            tip: 'Garden-only tickets cost less and give full access to the major outdoor bronze castings.',
          },
          {
            id: 'paris-d2-5',
            time: '17:30',
            period: 'Afternoon',
            title: 'Pont Alexandre III to Trocadéro View',
            location: 'Quai d’Orsay',
            category: 'Viewpoint',
            duration: '1h 30m',
            description:
              'Walk past gilded Beaux-Arts bridge lamps along the Seine promenade to the Trocadéro esplanade as the Eiffel Tower lights switch on.',
            tip: 'The Eiffel Tower sparkles for five minutes at the top of every hour after sunset.',
          },
          {
            id: 'paris-d2-6',
            time: '19:45',
            period: 'Evening',
            title: 'Rue Cler Bistro Supper',
            location: 'Rue Cler',
            category: 'Dining',
            duration: '1h 45m',
            description:
              'Dine along the pedestrian market street in the 7th arrondissement for seared scallops, seasonal vegetables, and crisp Loire white wine.',
            tip: 'Quiet and residential at night, Rue Cler is an easy 10-minute walk from the Eiffel Tower.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'Le Marais & Montmartre Heights',
        neighborhoodFocus: 'Le Marais · Canal Saint-Martin · Montmartre',
        summary:
          'Explore Renaissance squares and falafel lanes in Le Marais before ascending Montmartre’s hillside vineyards for panoramic city views.',
        activities: [
          {
            id: 'paris-d3-1',
            time: '09:00',
            period: 'Morning',
            title: 'Place des Vosges & Le Marais Mansions',
            location: 'Place des Vosges',
            category: 'Neighborhood Walk',
            duration: '1h 45m',
            description:
              'Begin under the red-brick arcades of Paris’s oldest planned square, visit Maison de Victor Hugo, and wander quiet courtyard streets.',
            tip: 'Continue north onto Rue de Bretagne toward the historic Marché des Enfants Rouges.',
          },
          {
            id: 'paris-d3-2',
            time: '11:00',
            period: 'Morning',
            title: 'Musée Picasso or Carnivalet Museum',
            location: 'Rue de Thorigny',
            category: 'Museum',
            duration: '1h 30m',
            description:
              'Choose between Picasso’s light-filled Hôtel Salé collection or the beautifully restored Musée Carnavalet tracing Parisian history.',
            tip: 'Musée Carnavalet’s permanent collection is free and housed in two linked Renaissance hôtels particuliers.',
          },
          {
            id: 'paris-d3-3',
            time: '12:45',
            period: 'Midday',
            title: 'Marché des Enfants Rouges',
            location: '39 Rue de Bretagne',
            category: 'Market',
            duration: '1h 15m',
            description:
              'Join locals at Paris’s oldest covered market for Moroccan tagines, Japanese bento, or freshly shucked oysters at standing counters.',
            tip: 'Arrive just before 12:30 to beat the neighborhood office lunch rush.',
          },
          {
            id: 'paris-d3-4',
            time: '14:45',
            period: 'Afternoon',
            title: 'Montmartre Backstreets & Vineyard',
            location: 'Rue des Abbesses',
            category: 'Neighborhood Walk',
            duration: '2h 00m',
            description:
              'Take Metro Line 12 to Abbesses and climb past Rue Lepic windmills, the Clos Montmartre vineyard, and quiet cobblestone staircases.',
            tip: 'Skip crowded Place du Tertre’s center and turn down Rue de l’Abreuvoir for postcard-quiet charm.',
          },
          {
            id: 'paris-d3-5',
            time: '17:15',
            period: 'Afternoon',
            title: 'Sacré-Cœur Basilica Steps at Golden Hour',
            location: 'Parvis du Sacré-Cœur',
            category: 'Viewpoint',
            duration: '1h 00m',
            description:
              'Watch the late afternoon light spread across zinc rooftops and the distant Panthéon dome from the highest natural point in Paris.',
            tip: 'The funicular accepts standard Metro tickets if you prefer not to climb the 220 steps.',
          },
          {
            id: 'paris-d3-6',
            time: '19:30',
            period: 'Evening',
            title: 'Farewell Wine Bar & Neo-Bistro in South Pigalle',
            location: 'Rue des Martyrs',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Walk down Rue des Martyrs to celebrate your final night with seasonal small plates, natural Burgundies, and artisanal cheeses.',
            tip: 'Rue des Martyrs stays lively and local well into the evening.',
          },
        ],
      },
    ],
    packingList: [
      {
        id: 'paris-pack-1',
        name: 'Broken-in weather-resistant shoes',
        category: 'Footwear',
        reason: 'Supports 8–10 km days along stone river quays, gravel Tuileries paths, and Montmartre stairs.',
      },
      {
        id: 'paris-pack-2',
        name: 'Compact folding umbrella',
        category: 'Weather',
        reason: 'Fits in a coat pocket or tote for brief, passing Seine-valley showers.',
      },
      {
        id: 'paris-pack-3',
        name: 'Lightweight trench or structured jacket',
        category: 'Attire',
        reason: 'Layers neatly over daytime knits for breezy evening walks and neighborhood bistros.',
      },
      {
        id: 'paris-pack-4',
        name: 'Zippered crossbody bag',
        category: 'Gear',
        reason: 'Keeps museum reservations, transit cards, and market purchases secure on the Metro.',
      },
      {
        id: 'paris-pack-5',
        name: 'Type E European plug adapter',
        category: 'Electronics',
        reason: 'Matches recessed French wall outlets to recharge phones and cameras overnight.',
      },
    ],
  },
  {
    id: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    region: 'East Asia',
    tagline: 'Cedar shrines, cedar-counter sushi, and neon-lit vertical districts.',
    summary:
      'Organized by rail corridors (East historic wards, West forest shrines and Shibuya, Central gardens and Ginza) so you minimize transfers and experience Tokyo’s quiet mornings and vibrant nights.',
    imageUrl: '/src/assets/images/city_tokyo_1796218354674.jpg',
    imageAlt: 'Historic Tokyo machiya wooden street with lanterns and stone pavement in late afternoon',
    imageCaption: 'Fig. 3 — Late afternoon along a traditional wooden machiya lane.',
    walkingFocus: '9–12 km daily across neighborhoods and stations',
    transitNote: 'Add a Suica or PASMO card to your phone wallet for seamless rail taps',
    localNote: 'Carry a small coin pouch for shrines and neighborhood ramen ticket machines',
    days: [
      {
        dayNumber: 1,
        title: 'Asakusa Heritage, Ueno & Yanaka',
        neighborhoodFocus: 'Asakusa · Ueno · Yanaka Ginza',
        summary:
          'Discover old-town Shitamachi Tokyo in the east: Senso-ji temple at dawn, museum pavilions in Ueno Park, and preserved wooden lanes in Yanaka.',
        activities: [
          {
            id: 'tokyo-d1-1',
            time: '08:00',
            period: 'Morning',
            title: 'Senso-ji Temple & Nakamise-dori',
            location: 'Asakusa, Taito',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Pass beneath the Kaminarimon giant lantern before shuttered market stalls open, watching morning incense rise in the courtyard.',
            tip: 'Stalls along Nakamise open around 09:30; visiting at 08:00 lets you photograph the pagoda peacefully.',
          },
          {
            id: 'tokyo-d1-2',
            time: '10:00',
            period: 'Morning',
            title: 'Kappabashi Kitchenware Street',
            location: 'Matsugaya, Taito',
            category: 'Neighborhood Walk',
            duration: '1h 15m',
            description:
              'Browse a half-mile stretch of Japanese forged chef knives, ceramic donburi bowls, and hand-painted noren shop curtains.',
            tip: 'Most knife shops offer complimentary engraving if requested at purchase.',
          },
          {
            id: 'tokyo-d1-3',
            time: '12:00',
            period: 'Midday',
            title: 'Hand-Cut Soba or Tendon Lunch',
            location: 'Ueno / Asakusa',
            category: 'Dining',
            duration: '1h 00m',
            description:
              'Enjoy chilled zaru soba noodles with crisp seasonal vegetable tempura at a century-old wooden noodle house.',
            tip: 'Ask for sobayu (hot noodle broth) at the end of the meal to dilute your dipping sauce.',
          },
          {
            id: 'tokyo-d1-4',
            time: '13:30',
            period: 'Afternoon',
            title: 'Tokyo National Museum in Ueno Park',
            location: 'Ueno Park',
            category: 'Museum',
            duration: '2h 00m',
            description:
              'Tour the Honkan Japanese Gallery for samurai armor, ukiyo-e woodblock prints, lacquerware, and tranquil temple screens.',
            tip: 'Check the garden teahouses behind the main building, which open seasonally.',
          },
          {
            id: 'tokyo-d1-5',
            time: '16:00',
            period: 'Afternoon',
            title: 'Yanaka Ginza & Old-Town Lanes',
            location: 'Yanaka, Taito',
            category: 'Neighborhood Walk',
            duration: '1h 45m',
            description:
              'Wander through one of the few districts spared from wartime firebombing—lined with cedar temples, cat-themed bakeries, and craft cafés.',
            tip: 'Descend the Yuyake Dandan ("Sunset Stairs") at the entrance to Yanaka Ginza shopping street.',
          },
          {
            id: 'tokyo-d1-6',
            time: '19:00',
            period: 'Evening',
            title: 'Izakaya Alley Dining in Yurakucho or Kanda',
            location: 'Under the JR Tracks, Kanda',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Pull up a stool beneath the brick railway arches for charcoal-grilled yakitori skewers, grilled edamame, and crisp draft beer.',
            tip: 'Look for menus displaying skewers individually (tare = sweet soy glaze, shio = sea salt).',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Forest Shrines, Harajuku & Shibuya',
        neighborhoodFocus: 'Meiji Jingu · Omotesando · Shibuya · Daikanyama',
        summary:
          'Move to Tokyo’s creative west side: cedar-framed Meiji Shrine, architectural boulevards in Omotesando, and Shibuya after dark.',
        activities: [
          {
            id: 'tokyo-d2-1',
            time: '08:30',
            period: 'Morning',
            title: 'Meiji Jingu Forest & Shrine',
            location: 'Yoyogi Kamizonocho, Shibuya',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Walk beneath massive hinoki cypress torii gates through 100,000 donated trees into Tokyo’s serene Shinto sanctuary.',
            tip: 'Bow once before entering the torii gate and walk along the sides of the gravel path rather than the center.',
          },
          {
            id: 'tokyo-d2-2',
            time: '10:30',
            period: 'Morning',
            title: 'Nezu Museum & Bamboo Garden',
            location: 'Minami-Aoyama',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Designed by Kengo Kuma, this quiet bamboo-lined gallery houses pre-modern East Asian ceramics and opens onto a moss-covered garden.',
            tip: 'Reserve timed admission online; pause for matcha at the glass-walled NEZUCAFÉ inside the garden.',
          },
          {
            id: 'tokyo-d2-3',
            time: '12:45',
            period: 'Midday',
            title: 'Tonkatsu or Ramen in Aoyama',
            location: 'Omotesando Side Streets',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Step off the main boulevard for crispy panko-breaded Kurobuta pork cutlet or rich yuzu-scented shio ramen.',
            tip: 'Independent coffee roasters in Omotesando’s back lanes serve meticulous pour-overs.',
          },
          {
            id: 'tokyo-d2-4',
            time: '14:30',
            period: 'Afternoon',
            title: 'Daikanyama & Nakameguro Canal Walk',
            location: 'T-Site & Meguro River',
            category: 'Neighborhood Walk',
            duration: '2h 00m',
            description:
              'Browse Daikanyama T-Site’s design bookstore campus, then stroll down the tree-lined Meguro River canal lined with small boutiques.',
            tip: 'Mid-afternoon is ideal for lingering in Nakameguro’s quiet ceramics and stationery shops.',
          },
          {
            id: 'tokyo-d2-5',
            time: '17:15',
            period: 'Afternoon',
            title: 'Shibuya Sky Observation Deck',
            location: 'Shibuya Scramble Square',
            category: 'Viewpoint',
            duration: '1h 15m',
            description:
              'Ascend 229 meters to the open-air rooftop deck for a 360-degree view as Mount Fuji silhouettes against dusk and city neon ignites.',
            tip: 'Book sunset slots exactly four weeks in advance; lockers are required for bags and hats.',
          },
          {
            id: 'tokyo-d2-6',
            time: '19:30',
            period: 'Evening',
            title: 'Shibuya Crossing & Nonbei Yokocho',
            location: 'Shibuya Station North',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Cross the iconic scramble intersection before ducking into cozy side-street dining rooms for miso katsu, gyoza, or sake flights.',
            tip: 'Try Oku-Shibuya (north of Center-Gai) for calmer, chef-driven bistros and listening bars.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'Outer Market, Gardens & Ginza Architecture',
        neighborhoodFocus: 'Tsukiji · Hamarikyu · Imperial Gardens · Ginza',
        summary:
          'Taste fresh seafood at Tsukiji, take tea in a tidal Edo garden, walk the Imperial moat, and end amidst Ginza’s modernist landmarks.',
        activities: [
          {
            id: 'tokyo-d3-1',
            time: '08:30',
            period: 'Morning',
            title: 'Tsukiji Outer Market Grazing',
            location: 'Tsukiji, Chuo',
            category: 'Market',
            duration: '1h 45m',
            description:
              'Sample hot tamagoyaki omelets, grilled scallops, dashi broth, and fresh tuna donburi along Tsukiji’s lively narrow lanes.',
            tip: 'Eat standing near the stalls rather than walking with food in hand, per local custom.',
          },
          {
            id: 'tokyo-d3-2',
            time: '10:30',
            period: 'Morning',
            title: 'Hamarikyu Gardens & Nakajima Teahouse',
            location: 'Hamarikyu Teien',
            category: 'Viewpoint',
            duration: '1h 30m',
            description:
              'Stroll beside seawater tidal ponds framed by Shiodome skyscrapers and sip whisked matcha with seasonal wagashi sweets on the wooden pavilion.',
            tip: 'A 10-minute walk from Tsukiji brings you straight to the Otemon garden gate.',
          },
          {
            id: 'tokyo-d3-3',
            time: '12:30',
            period: 'Midday',
            title: 'Counter Sushi or Department Store Depachika',
            location: 'Ginza',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Reserve a weekday lunch omakase course in Ginza—often half the dinner price—or explore the dazzling basement food hall at Mitsukoshi.',
            tip: 'Ginza Mitsukoshi’s 9th-floor rooftop terrace offers free benches for enjoying depachika bento.',
          },
          {
            id: 'tokyo-d3-4',
            time: '14:30',
            period: 'Afternoon',
            title: 'Imperial Palace East Gardens',
            location: 'Chiyoda',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Walk past massive hand-fitted granite castle walls, watchtowers, and the serene Ninomaru Japanese garden in central Tokyo.',
            tip: 'Closed Mondays and Fridays; entry is free and tickets are handed out at the gate.',
          },
          {
            id: 'tokyo-d3-5',
            time: '16:30',
            period: 'Afternoon',
            title: 'Ginza Design & Stationery Walk',
            location: 'Chuo-dori, Ginza',
            category: 'Neighborhood Walk',
            duration: '1h 45m',
            description:
              'Explore twelve floors of fountain pens and Japanese washi paper at Itoya, plus flagship architecture at Ginza Six and Dover Street Market.',
            tip: 'On weekend afternoons, Chuo-dori closes to cars and becomes a pedestrian promenade.',
          },
          {
            id: 'tokyo-d3-6',
            time: '19:30',
            period: 'Evening',
            title: 'Farewell Kaiseki or Craft Ramen in Nihonbashi',
            location: 'Nihonbashi',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Close out your trip in historic Nihonbashi with a seasonal multi-course washoku dinner or refined duck-broth ramen.',
            tip: 'Visit the illuminated 1911 Nihonbashi stone bridge afterward for a quiet evening walk.',
          },
        ],
      },
    ],
    packingList: [
      {
        id: 'tokyo-pack-1',
        name: 'Slip-on cushioned sneakers',
        category: 'Footwear',
        reason: 'Handles heavy station transfers while slipping off effortlessly at temples and tatami rooms.',
      },
      {
        id: 'tokyo-pack-2',
        name: 'Small coin pouch & cash sleeve',
        category: 'Essentials',
        reason: 'Useful for 5-yen shrine offerings, Tsukiji stalls, and neighborhood ramen ticket machines.',
      },
      {
        id: 'tokyo-pack-3',
        name: 'Pocket hand towel (tenugui)',
        category: 'Essentials',
        reason: 'Many public park and train station restrooms do not provide paper towels or dryers.',
      },
      {
        id: 'tokyo-pack-4',
        name: 'Lightweight breathable layers',
        category: 'Attire',
        reason: 'Adjusts comfortably between warm subway cars, shaded shrine cedar paths, and dusk breezes.',
      },
      {
        id: 'tokyo-pack-5',
        name: 'Slim USB-C power bank',
        category: 'Electronics',
        reason: 'Keeps digital Suica transit cards and offline rail maps powered through late evening.',
      },
    ],
  },
  {
    id: 'new-york',
    city: 'New York',
    country: 'United States',
    region: 'North America',
    tagline: 'Cast-iron neighborhoods, world-class museums, and waterfront skylines.',
    summary:
      'Balanced across Lower Manhattan, Midtown & Central Park, and Brooklyn so you spend your time walking distinct streetscapes instead of zigzagging on the subway.',
    imageUrl: '/src/assets/images/city_new_york_1796218356128.jpg',
    imageAlt: 'Brick brownstones and cast-iron architecture along a sunlit New York street',
    imageCaption: 'Fig. 4 — Morning light on cast-iron facades and brownstone stoops.',
    walkingFocus: '9–12 km daily along avenues and parks',
    transitNote: 'Tap any contactless card or phone at subway OMNY readers',
    localNote: 'Avenues run north-south; streets run east-west across the grid',
    days: [
      {
        dayNumber: 1,
        title: 'Lower Manhattan & Brooklyn Bridge',
        neighborhoodFocus: 'Financial District · Chinatown · DUMBO · Brooklyn Heights',
        summary:
          'Begin at New York’s historic harbor tip, cross the East River on foot via the Brooklyn Bridge, and watch sunset from Brooklyn Heights Promenade.',
        activities: [
          {
            id: 'ny-d1-1',
            time: '08:30',
            period: 'Morning',
            title: 'Brooklyn Bridge Morning Walk (Brooklyn to Manhattan)',
            location: 'Brooklyn Bridge Pedestrian Path',
            category: 'Landmark',
            duration: '1h 15m',
            description:
              'Ride the subway to High Street in Brooklyn and walk west toward Manhattan so the Lower Manhattan skyline stays directly ahead of you.',
            tip: 'Starting before 09:00 avoids heavy foot traffic on the wooden boardwalk.',
          },
          {
            id: 'ny-d1-2',
            time: '10:00',
            period: 'Morning',
            title: '9/11 Memorial Pools & Oculus Transit Hall',
            location: '180 Greenwich Street',
            category: 'Landmark',
            duration: '1h 30m',
            description:
              'Reflect beside the recessed granite memorial waterfalls framed by white oak trees, then step inside Calatrava’s ribbed marble Oculus.',
            tip: 'Trinity Church and Alexander Hamilton’s resting place stand two blocks south on Broadway.',
          },
          {
            id: 'ny-d1-3',
            time: '12:00',
            period: 'Midday',
            title: 'Dumplings & Noodles in Chinatown',
            location: 'Doyers Street & Mott Street',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Walk north to historic curved Doyers Street for hand-pulled noodle soups, pan-fried pork dumplings, and sesame pastries.',
            tip: 'Keep a little cash handy—several classic cash-only Chinatown bakeries remain local icons.',
          },
          {
            id: 'ny-d1-4',
            time: '14:00',
            period: 'Afternoon',
            title: 'Tenement Museum & Lower East Side',
            location: '103 Orchard Street',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Join a guided apartment tour inside a preserved 1863 tenement building detailing the daily lives of New York immigrant families.',
            tip: 'Stop by Essex Market or Russ & Daughters nearby for bagels, smoked fish, or rugelach.',
          },
          {
            id: 'ny-d1-5',
            time: '16:45',
            period: 'Afternoon',
            title: 'DUMBO Waterfront & Brooklyn Heights Promenade',
            location: 'Washington Street & Montague Street',
            category: 'Viewpoint',
            duration: '1h 45m',
            description:
              'Take the NYC Ferry from Pier 11 across to DUMBO, photograph the Manhattan Bridge framing, and stroll up to Brooklyn Heights.',
            tip: 'The promenade along Columbia Heights offers the cleanest sunset angle of Lower Manhattan.',
          },
          {
            id: 'ny-d1-6',
            time: '19:30',
            period: 'Evening',
            title: 'Neighborhood Dinner in Cobble Hill or Carroll Gardens',
            location: 'Court Street, Brooklyn',
            category: 'Dining',
            duration: '1h 45m',
            description:
              'Dine beneath brownstone garden trees on wood-roasted seasonal fare, handmade pasta, or classic Brooklyn brick-oven pizza.',
            tip: 'Book a table along Smith Street or Court Street before hopping the F or G train back.',
          },
        ],
      },
      {
        dayNumber: 2,
        title: 'Museum Mile & Central Park',
        neighborhoodFocus: 'Upper East Side · Central Park · Midtown',
        summary:
          'Immerse yourself in the Metropolitan Museum of Art, cross Central Park’s wooded paths, and walk Fifth Avenue’s architectural landmarks.',
        activities: [
          {
            id: 'ny-d2-1',
            time: '09:00',
            period: 'Morning',
            title: 'Bagel Breakfast & Central Park Ramble',
            location: 'West 72nd Street & Strawberry Fields',
            category: 'Neighborhood Walk',
            duration: '1h 30m',
            description:
              'Pick up a toasted sesame bagel with scallion cream cheese on the Upper West Side and cross Central Park past Bethesda Terrace and Bow Bridge.',
            tip: 'Bethesda Arcade’s Minton tile ceiling looks especially luminous in morning light.',
          },
          {
            id: 'ny-d2-2',
            time: '10:30',
            period: 'Morning',
            title: 'The Metropolitan Museum of Art',
            location: '1000 Fifth Avenue',
            category: 'Museum',
            duration: '2h 45m',
            description:
              'Explore the Temple of Dendur, American Wing courtyard, and European Paintings galleries inside North America’s largest art museum.',
            tip: 'Pick three wings beforehand; the rooftop garden opens seasonally with views over Central Park trees.',
          },
          {
            id: 'ny-d2-3',
            time: '13:30',
            period: 'Midday',
            title: 'Café Lunch off Madison Avenue',
            location: 'Lexington Avenue / East 80s',
            category: 'Dining',
            duration: '1h 15m',
            description:
              'Slip two avenues east of the museum for an Upper East Side diner classic, matzo ball soup, or crisp seasonal bistro salads.',
            tip: 'Walking down Madison Avenue afterward showcases boutique brownstone townhouses.',
          },
          {
            id: 'ny-d2-4',
            time: '15:15',
            period: 'Afternoon',
            title: 'New York Public Library & Grand Central Terminal',
            location: 'Fifth Avenue & 42nd Street',
            category: 'Landmark',
            duration: '1h 45m',
            description:
              'Visit the Rose Main Reading Room’s oak tables and painted clouds before admiring Grand Central’s celestial turquoise concourse ceiling.',
            tip: 'Test the acoustic Guastavino archways in Grand Central’s Whispering Gallery outside the Oyster Bar.',
          },
          {
            id: 'ny-d2-5',
            time: '17:30',
            period: 'Afternoon',
            title: 'Top of the Rock Observation Terrace',
            location: '30 Rockefeller Plaza',
            category: 'Viewpoint',
            duration: '1h 15m',
            description:
              'Step onto the open-air 70th-floor deck positioned directly between Central Park to the north and the Empire State Building to the south.',
            tip: 'Aim for 30 minutes before sunset to see both daylight topography and evening skyline illumination.',
          },
          {
            id: 'ny-d2-6',
            time: '19:45',
            period: 'Evening',
            title: 'Theater District Dinner or Jazz Set',
            location: 'West 46th Street / Hell’s Kitchen',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Enjoy pre-theater or post-sunset dining along Ninth Avenue’s diverse culinary strip or catch a live jazz set in Midtown.',
            tip: 'Walk 9th Avenue between 44th and 54th Streets for authentic independent kitchens away from Times Square chains.',
          },
        ],
      },
      {
        dayNumber: 3,
        title: 'High Line, Chelsea & Greenwich Village',
        neighborhoodFocus: 'Chelsea · Meatpacking · West Village · SoHo',
        summary:
          'Walk elevated rail gardens above Chelsea’s galleries, browse SoHo’s cast-iron blocks, and end in the tree-lined West Village.',
        activities: [
          {
            id: 'ny-d3-1',
            time: '09:00',
            period: 'Morning',
            title: 'The High Line Elevated Park',
            location: 'Hudson Yards to Gansevoort Street',
            category: 'Neighborhood Walk',
            duration: '1h 30m',
            description:
              'Stroll south along the converted 1930s freight viaduct planted with wild grasses, viewing Hudson River piers and contemporary architecture.',
            tip: 'Start at 34th Street and walk south toward the Whitney Museum for a natural downhill-feeling progression.',
          },
          {
            id: 'ny-d3-2',
            time: '10:45',
            period: 'Morning',
            title: 'Whitney Museum of American Art',
            location: '99 Gansevoort Street',
            category: 'Museum',
            duration: '1h 45m',
            description:
              'Explore 20th- and 21st-century American art—including Edward Hopper and Georgia O’Keeffe—with wrap-around outdoor river terraces.',
            tip: 'Step out onto the 5th- and 8th-floor terraces for views down the Meatpacking District cobbles.',
          },
          {
            id: 'ny-d3-3',
            time: '12:45',
            period: 'Midday',
            title: 'Chelsea Market Lunch',
            location: '75 Ninth Avenue',
            category: 'Market',
            duration: '1h 15m',
            description:
              'Step inside the former Nabisco biscuit factory for lobster rolls, tacos al pastor, freshly pulled mozzarella, or artisanal breads.',
            tip: 'Head down to the basement concourse or side corridors for quieter spots to eat.',
          },
          {
            id: 'ny-d3-4',
            time: '14:30',
            period: 'Afternoon',
            title: 'West Village Brownstones & Washington Square',
            location: 'Bleecker Street & Grove Street',
            category: 'Neighborhood Walk',
            duration: '2h 00m',
            description:
              'Lose the numbered street grid in the crooked lanes of Greenwich Village, stopping at indie bookshops and Washington Square Arch.',
            tip: 'Grove Court and St. Luke’s Place preserve some of Manhattan’s finest 1850s rowhouses.',
          },
          {
            id: 'ny-d3-5',
            time: '17:00',
            period: 'Afternoon',
            title: 'SoHo Cast-Iron Historic District',
            location: 'Greene Street & Mercer Street',
            category: 'Neighborhood Walk',
            duration: '1h 30m',
            description:
              'Walk Greene Street’s Belgian-block cobblestones lined with ornate 19th-century cast-iron loft buildings and flagship design studios.',
            tip: 'Look upward at the painted Corinthian columns and fire escapes along Greene between Broome and Spring.',
          },
          {
            id: 'ny-d3-6',
            time: '19:30',
            period: 'Evening',
            title: 'Farewell Candlelit Supper in the West Village',
            location: 'Carmine Street / Cornelia Street',
            category: 'Dining',
            duration: '2h 00m',
            description:
              'Wrap up your three days over handmade pasta or classic American bistro plates in an intimate West Village dining room.',
            tip: 'After dinner, catch late-evening acoustic jazz at Smalls or Village Vanguard on 7th Avenue South.',
          },
        ],
      },
    ],
    packingList: [
      {
        id: 'ny-pack-1',
        name: 'Supportive street sneakers',
        category: 'Footwear',
        reason: 'Absorbs pavement impact across the Brooklyn Bridge, Central Park loops, and avenue grids.',
      },
      {
        id: 'ny-pack-2',
        name: 'Wind-resistant outer layer & light knit',
        category: 'Attire',
        reason: 'Balances breezy Hudson and East River waterfronts with crisp indoor museum air conditioning.',
      },
      {
        id: 'ny-pack-3',
        name: 'Contactless card or mobile wallet',
        category: 'Transit',
        reason: 'Taps straight through subway OMNY readers and NYC Ferry kiosks without buying paper passes.',
      },
      {
        id: 'ny-pack-4',
        name: 'Packable canvas tote bag',
        category: 'Gear',
        reason: 'Carries water, layers, Chelsea Market bites, and West Village bookshop finds.',
      },
      {
        id: 'ny-pack-5',
        name: 'Portable phone charger & short cable',
        category: 'Electronics',
        reason: 'Sustains navigation and museum e-tickets from early morning walks through late jazz sets.',
      },
    ],
  },
];

const CITY_ALIASES: Record<string, CityItinerary['id']> = {
  rome: 'rome',
  roma: 'rome',
  'rome italy': 'rome',
  paris: 'paris',
  'paris france': 'paris',
  tokyo: 'tokyo',
  'tokyo japan': 'tokyo',
  'new york': 'new-york',
  'new york city': 'new-york',
  nyc: 'new-york',
  manhattan: 'new-york',
  'new york us': 'new-york',
  'new york usa': 'new-york',
};

export function normalizeCityQuery(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function findItineraryByCity(input: string): CityItinerary | null {
  const normalized = normalizeCityQuery(input);
  if (!normalized) {
    return null;
  }

  const matchedId = CITY_ALIASES[normalized];
  if (!matchedId) {
    return null;
  }

  return BUILT_IN_ITINERARIES.find((item) => item.id === matchedId) ?? null;
}

const advisorMode = new URLSearchParams(window.location.search).get("advisor") === "1";
const STORAGE_KEY = advisorMode ? "lontz-coleman-journey-v1" : "lontz-coleman-client-draft-v1";
const ADVISOR_EMAIL = "T.hester@cruiseplanners.com";

const DATA_VERSION = "2026-12-03-basel-breakaways";
// Sections replaced once when a browser still holds an earlier plan. Guest choices, notes and budgets are kept.
const CURATED_KEYS = ["legs", "decisions", "confirmations", "known", "work", "prep", "scenicConfirmed"];

const defaultData = {
  version: DATA_VERSION,
  legs: [
    {
      id: "switzerland",
      number: "01",
      title: "Switzerland by Rail",
      kicker: "THE ALPINE LOOP",
      window: "July 17–24 · Basel to Basel",
      note: "Mountain railways, lakeside pauses, and one suitcase that stays put in Basel.",
      image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=80",
      position: "center 55%",
      stops: [
        { id: "basel-arrive", name: "Basel · arrival", detail: "Sat Jul 17 · you land at EuroAirport at 9:55 AM from Paris. Bus 50 reaches the station in about 20 minutes, and a hotel confirmation works as the ticket. Ask the Basel Marriott for an early room or a bag drop. One suitcase stays here for the whole loop.", status: "Planned" },
        { id: "sunday", name: "Sunday, July 18 · your call", detail: "The Gotthard Panorama Express from Lucerne to Lugano (it runs Tuesday through Sunday), or an easy Sunday in Zürich or Lucerne. See choice 05 below.", status: "Decision" },
        { id: "gotthard", name: "Gotthard route · lake steamer and panoramic rail", detail: "Lake Lucerne by steamer to Flüelen, then rail through the Gotthard to Lugano, about 5½ hours. The branded Gotthard Panorama Express (first class only, reserved seats, a host aboard) runs April to October, Tuesday through Sunday, so it fits a Sunday but not a Monday. 2027 times are not published yet.", status: "To Book" },
        { id: "lugano", name: "Lugano", detail: "Hotel Pestalozzi was your pick. One night, or two if the Gotthard is Sunday: the free day holds Alprose chocolate in Caslano and a slow lake stroll.", status: "Planned" },
        { id: "bernina", name: "Bernina Express · Tue Jul 20", detail: "Bernina Express bus Lugano to Tirano (listed daily from March 25 to October 3, 2027; about 3 hours), then the UNESCO rail line over the Brusio spiral viaduct to Pontresina. Seat reservations are required on bus and train.", status: "To Book" },
        { id: "pontresina", name: "Pontresina", detail: "Hotel Müller Mountain Lodge was your pick. One night; ask about the free shuttle timing against your train.", status: "Planned" },
        { id: "glacier", name: "Glacier Express · Wed Jul 21", detail: "Pontresina to St. Moritz, then the Glacier Express to Brig (roughly 7 hours on earlier years’ timetables), then regular rail to Lausanne (about two hours). Plan on reaching Lausanne around 6 PM. Excellence Class or First Class: see choice 07.", status: "Decision" },
        { id: "lausanne", name: "Lausanne · two nights", detail: "Wed Jul 21 and Thu Jul 22 at a lake-view hotel in Ouchy, with no Marriott, as you asked. Thursday is your Lausanne day, and a natural laundry stop. See choice 08.", status: "Decision" },
        { id: "goldenpass", name: "GoldenPass or direct · Fri Jul 23", detail: "Either the GoldenPass Express in Prestige from Montreux to Interlaken and on to Bern (about five hours of rail), or the direct train from Lausanne to Bern in about 1¼ hours. See choice 09.", status: "Decision" },
        { id: "bern", name: "Bern · daytime stop", detail: "Lunch and a flat stroll under the arcades, then about an hour by train to Basel. You carry day bags only because the big suitcase is waiting in Basel; station lockers or a driver can bridge a few hours.", status: "Decided" },
        { id: "basel-eve", name: "Basel · night before boarding", detail: "Fri Jul 23, ideally the same hotel as Saturday. Viking announces the exact pier about two weeks before sailing; we will arrange the transfer.", status: "Planned" }
      ]
    },
    {
      id: "rhine",
      number: "02",
      title: "Viking Rhine Getaway",
      kicker: "THE RIVER CHAPTER",
      window: "July 24–31 · Booking 7723079",
      note: "A week on the Rhine, with the Middle Rhine in the spotlight.",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
      position: "center 48%",
      stops: [
        { id: "ship-basel", name: "Basel · embarkation", detail: "Sat Jul 24. Basel has three possible docks (St. Johann, Klybeck, Dreiländereck), and Viking confirms yours about two weeks before sailing.", status: "Confirm" },
        { id: "breisach", name: "Breisach", detail: "Choose the included Black Forest coach tour or a coach-based excursion to Colmar.", status: "Planned" },
        { id: "strasbourg", name: "Strasbourg", detail: "Grande Île and Petite France; choose a canal boat or coach option to keep walking light.", status: "Planned" },
        { id: "speyer", name: "Speyer", detail: "Choose the cathedral or Heidelberg; favor the town-and-coach version over castle slopes and steps.", status: "Planned" },
        { id: "rudesheim", name: "Rüdesheim & Middle Rhine", detail: "Scenic highlight: Drosselgasse, then castle-lined Rhine and Lorelei views from the ship deck or lounge, no walking required.", status: "Confirm" },
        { id: "cologne", name: "Cologne", detail: "Cathedral and old town beside the ship; flat and central.", status: "Planned" },
        { id: "kinderdijk", name: "Kinderdijk", detail: "Nineteen UNESCO windmills on flat paths, with a canal boat option to reduce walking.", status: "Planned" },
        { id: "amsterdam", name: "Amsterdam · disembarkation", detail: "Sat Jul 31. Your flight leaves at 11:25 AM, so we are confirming the earliest off-ship time and the airport transfer with Viking.", status: "Confirm" }
      ]
    },
    {
      id: "homeward",
      number: "03",
      title: "Home by Way of Boston",
      kicker: "THE LONG WAY HOME",
      window: "July 31 · onward dates still to set",
      note: "Landing in Boston at 1:18 PM, with room to rest, and maybe an island, before Phoenix.",
      image: "https://images.unsplash.com/photo-1501979376754-2ff867a4f659?auto=format&fit=crop&w=1000&q=80",
      position: "center 50%",
      stops: [
        { id: "ams-bos", name: "Amsterdam to Boston", detail: "Delta, Sat Jul 31, 11:25 AM to 1:18 PM, arranged through Viking Air.", status: "Planned" },
        { id: "boston", name: "Boston · one or two nights", detail: "Three Bonvoy options below. Standard check-in is around 4 PM at the Long Wharf, so we will ask about early arrival or a bag hold. See choice 11.", status: "Decision" },
        { id: "nantucket", name: "Nantucket · optional", detail: "Yours to decide with your daughter. About an hour by air from Boston, or by high-speed ferry from Hyannis. Main Street is cobblestone, which is hard on a mobility-limited walker, so a harborside hotel matters.", status: "Option" },
        { id: "home", name: "Home to Phoenix", detail: "No flight home is booked yet. Once Boston and Nantucket are settled, we price it inside Viking’s booking or separately.", status: "Confirm" }
      ]
    }
  ],
  decisions: [
    { id: "start-basel", number: "01", title: "Start & finish", question: "Basel at both ends.", status: "decided", context: "You land in Basel on Saturday, July 17 at 9:55 AM and finish the rail loop in Basel on Friday, July 23, so one suitcase waits in one hotel while you ride the trains with light bags. You board Viking in Basel on Saturday, July 24.", options: ["Basel at both ends", "Rethink"], selected: "Basel at both ends" },
    { id: "lausanne", number: "02", title: "Lausanne", question: "Two nights, by the lake.", status: "decided", context: "Two nights stay. You asked for lakeside or lake-view rather than a Marriott, so the Lausanne list has been rebuilt around Ouchy and the water.", options: ["Two nights", "One night"], selected: "Two nights" },
    { id: "bern", number: "03", title: "Bern", question: "A stop, not a stay.", status: "decided", context: "Lunch and a flat stroll under the arcades on the way to Basel. No Bern hotel, and the day ends in Basel.", options: ["Stop in Bern, sleep in Basel", "Stay overnight in Bern"], selected: "Stop in Bern, sleep in Basel" },
    { id: "air", number: "04", title: "Your flights", question: "Through Viking.", status: "decided", context: "Phoenix to New York to Paris to Basel on July 16–17, and Amsterdam to Boston on Delta on July 31 (11:25 AM to 1:18 PM). We are confirming the Amsterdam transfer time and the flight from Boston home.", options: ["Through Viking", "Book separately"], selected: "Through Viking" },
    {
      id: "sunday", number: "05", title: "Sunday, July 18", question: "Which kind of Sunday?", status: "open", when: "Sunday, July 18",
      context: "One fact reshapes the first days: the Gotthard Panorama Express runs Tuesday through Sunday, and the old plan put it on a Monday. You can take it on Sunday, or ease into Switzerland and take the regular boat-and-train version on Monday.",
      options: ["Gotthard on Sunday", "Easy Sunday, Gotthard on Monday"], selected: "",
      branches: {
        "Gotthard on Sunday": { recommended: true, summary: "Train Basel to Lucerne (about an hour), then the lake steamer and first-class panoramic train to Lugano, about 5½ hours. Two nights in Lugano.", gain: "The full premium Gotthard, with a reserved seat and a host aboard. No Zürich or Lucerne hotel, and a free Monday in Lugano for Alprose chocolate and the lake.", catch: "An earlier start the morning after a long flight; you would leave Basel around 9 AM. 2027 times are not out yet, so this rests on the usual timetable pattern.", changes: "Lugano becomes two nights. Choice 06 falls away." },
        "Easy Sunday, Gotthard on Monday": { summary: "Sleep in, then a short train to Zürich or Lucerne for a gentle Sunday. On Monday take the same lake-and-mountain route on the regular steamer and a standard train.", gain: "A slower day after the flight, plus a night in Zürich or Lucerne. Lindt Home of Chocolate in Zürich is open Sundays.", catch: "The branded Gotthard Panorama Express does not run on Mondays, so you get the scenery without the reserved panoramic coach or the host.", changes: "Adds a Zürich or Lucerne hotel (choice 06). Lugano stays one night." }
      }
    },
    {
      id: "sunday-city", number: "06", title: "If Sunday is easy", question: "Zürich or Lucerne?", status: "open", when: "Only if you choose the easy Sunday", onlyIf: { id: "sunday", option: "Easy Sunday, Gotthard on Monday" },
      context: "Your Oct 7 pick was Courtyard by Marriott Zurich North. Lucerne is the other natural place to sleep, because the lake steamer leaves from there on Monday.",
      options: ["Zürich", "Lucerne"], selected: "",
      branches: {
        "Zürich": { summary: "Your earlier pick. Courtyard Zurich North earns Bonvoy, three minutes from Oerlikon station.", gain: "Lindt Home of Chocolate in Kilchberg is open every day, 10 AM to 7 PM, and listed as wheelchair accessible; Sprüngli’s café on Paradeplatz is open Sunday 9 to 5.", catch: "Saturday’s guided chocolate walk, at 11 AM, cannot happen because you land in Basel at 9:55 that morning. Sprüngli’s Paradeplatz shop is closed on Sundays.", changes: "Monday starts with a short train from Zürich to Lucerne." },
        "Lucerne": { summary: "A lake-and-old-town Sunday, with the Gotthard boats leaving from the same harbor on Monday.", gain: "No extra leg on Monday; you step straight onto the steamer. Lake views from the hotel are easy to find.", catch: "We have not shortlisted a Bonvoy hotel in Lucerne, and it is one of Switzerland’s pricier towns in July.", changes: "Monday begins on the lake. No Zürich night." }
      }
    },
    {
      id: "glacier-class", number: "07", title: "Glacier Express", question: "Excellence Class or First Class?", status: "open", when: "Wednesday, July 21",
      context: "A long, beautiful day: roughly seven hours on the Glacier Express to Brig, then about two more by regular train, reaching Lausanne around 6 PM. Both classes have panoramic windows.",
      options: ["Excellence Class", "First Class"], selected: "",
      branches: {
        "Excellence Class": { summary: "Panoramic single seats, a five-course menu with wine, and a concierge. One coach of about 20 seats, not on every departure.", gain: "The celebration version, and the seat is guaranteed.", catch: "For 2027 the reservation supplement is listed at CHF 590 per person per journey, the same whatever the distance, so a ride to Brig costs as much as the full route. You also need a first-class ticket.", changes: "Book as early as possible; Excellence seats can be reserved for the whole season." },
        "First Class": { summary: "The same panoramic windows with a seat reservation, meals at your seat.", gain: "A reservation listed at CHF 54 per person in 2027, which leaves room in the budget for the hotels and the private cars.", catch: "No dedicated host, and seats release only about 93 days ahead, in mid-April 2027.", changes: "Reserve the day seats open." }
      }
    },
    {
      id: "lausanne-day", number: "08", title: "Your Lausanne day", question: "Thursday, July 22: what should it be?", status: "open", when: "Thursday, July 22",
      context: "You asked what the Lausanne days would be. Wednesday evening is arrival, and Friday you leave, so Thursday is the one full day. A private car keeps it easy; all three also fit laundry.",
      options: ["Cheese & chocolate", "Lake & vineyards", "Slow Ouchy day"], selected: "",
      branches: {
        "Cheese & chocolate": { recommended: true, summary: "By car to Gruyères: La Maison du Gruyère, lunch, then Maison Cailler in Broc.", gain: "Frank’s chocolate and the hands-on cheese in one day. La Maison du Gruyère and Maison Cailler both list wheelchair access, and Cailler runs hands-on chocolate workshops.", catch: "About an hour each way by car, to be confirmed. The Chocolate Train from Montreux is charming, but its Belle Époque coaches are not wheelchair accessible and its 2027 days are not out.", changes: "Needs a private car for the day." },
        "Lake & vineyards": { summary: "Château de Chillon and the Lavaux vineyard terraces, with lunch among the vines.", gain: "The most scenic day, with the lake in every view and wine as an option.", catch: "Chillon is a castle, so expect steps and uneven floors; we would confirm a step-free route. A tasting walk in Lavaux was listed at roughly US$560 for two, not a quote.", changes: "A car or lake boat, and a lunch booking." },
        "Slow Ouchy day": { summary: "The Olympic Museum, the lakeside promenade and a long lunch, with a food tour if you like.", gain: "The easiest day on energy and the best for laundry. A three-and-a-half-hour food tour, Taste Lausanne, was listed from about US$208 per person, and a private food tour from about US$340.", catch: "Fewer headline moments, and the food tours involve walking in a group, so we would check the pace.", changes: "Nothing to book beyond the tour." }
      }
    },
    {
      id: "friday-route", number: "09", title: "Friday, July 23", question: "How scenic a finish?", status: "open", when: "Friday, July 23",
      context: "Either way the day ends in Basel. The GoldenPass in Prestige is the scenic finale, about five hours of rail to Bern. The direct train reaches Bern in about 1¼ hours and leaves more time in the old town. GoldenPass trains list low-floor entrances, but the Belle Époque and chalet coaches are not wheelchair accessible; we will confirm Prestige step-free boarding.",
      options: ["GoldenPass, then Bern", "Direct to Bern"], selected: ""
    },
    {
      id: "suitcase", number: "10", title: "Basel hotel", question: "Where does the suitcase wait?", status: "open", when: "Saturday, July 17 and Friday, July 23",
      context: "The Basel Marriott for both nights gives the suitcase one home and gives us one hotel to ask for early check-in on Saturday and a written bag hold. Hotel guests in Basel also ride local transport free, and your confirmation covers the trip from the airport or station on arrival day.",
      options: ["Same hotel both nights", "Different hotels"], selected: ""
    },
    {
      id: "boston-nantucket", number: "11", title: "From Amsterdam", question: "Boston, and then?", status: "open", when: "Saturday, July 31 onward",
      context: "You land in Boston at 1:18 PM. You said you would decide with your daughter whether to stop on Nantucket and how to get home.",
      options: ["Boston, then home", "Boston, then Nantucket", "Straight home"], selected: "",
      branches: {
        "Boston, then home": { summary: "Two nights in Boston to recover, then fly to Phoenix.", gain: "Flat, easy, close to the airport. The Boston Marriott Long Wharf is the strongest accessibility fit and sits by the harbor.", catch: "No island, and Boston in summer is busy at the waterfront.", changes: "No Nantucket hotel or island travel." },
        "Boston, then Nantucket": { summary: "One night in Boston, then fly to Nantucket (about an hour) or ferry from Hyannis, then home.", gain: "An island stop that fits the birthday spirit. Flying from Boston skips the drive to Hyannis; Nantucket’s airport is listed as fully wheelchair accessible.", catch: "July is peak season, so rooms are scarce and expensive. Main Street is cobblestone and many shops have steps. Flights are small commuter planes, so check luggage limits.", changes: "Adds a Nantucket hotel and island flights. Sets the return date." },
        "Straight home": { summary: "Fly Boston to Phoenix the same afternoon or the next morning.", gain: "The shortest route home.", catch: "A very long day after a week on the river and an early start in Amsterdam.", changes: "No Boston hotel needed, or only one night." }
      }
    },
    {
      id: "food", number: "12", title: "Food experience", question: "Which food outing tempts you?", status: "open", when: "Anywhere on the loop",
      context: "You like food tours and cooking schools. Listings we found, none checked for July 2027: a Basel private food tour (2 hours, from about US$182) or chocolate tasting city tour (2 hours, from about US$110), the Taste Lausanne food tour (about 3½ hours, from about US$208 per person), and a private cooking class with a Lugano lake cruise (5 hours, from about US$827 for the group). These are research, not offers.",
      options: ["Basel", "Lausanne", "Lugano cruise & cook", "None this trip"], selected: ""
    }
  ],
  confirmations: [
    { id: "viking-dates", title: "Embarkation & disembarkation", detail: "Basel, July 24 (exact dock about two weeks ahead) · Amsterdam, July 31", done: false },
    { id: "viking-disembark", title: "Amsterdam disembarkation time", detail: "Earliest off-ship time and airport transfer against the 11:25 AM Delta flight", done: false },
    { id: "viking-bed", title: "Viking Explorer bed setup", detail: "Queen or split twins; river staterooms do not have a king or two doubles", done: false },
    { id: "viking-dining", title: "Dining preferences", detail: "Clean eating · dinner by 7 pm", done: false },
    { id: "viking-air", title: "Flight home", detail: "Confirm Boston onward to Phoenix (or Nantucket) and lock the date", done: false }
  ],
  scenicConfirmed: false,
  prep: [
    { id: "send-questions", label: "Send Annmarie and Frank the open questions (Boston and Nantucket, flight home, Lausanne hotel, Basel bag hold)", checked: false },
    { id: "price-hotels", label: "Price the hotel shortlist for July 2027 dates", checked: false },
    { id: "basel-bag", label: "Ask the Basel Marriott, in writing, for a bag hold July 18–23 and early check-in July 17", checked: false },
    { id: "gotthard-times", label: "Confirm 2027 Gotthard Panorama Express times and seat-release dates", checked: false },
    { id: "prestige-access", label: "Confirm GoldenPass Prestige and Glacier Express step-free boarding for Frank", checked: false },
    { id: "disembark", label: "Confirm Viking’s Amsterdam disembarkation time against the 11:25 AM flight", checked: false },
    { id: "budget-talk", label: "Discuss budget range per leg", checked: false }
  ],
  budgets: { alpine: "", rhine: "", homeward: "" },
  notes: "",
  known: [
    { title: "Chocolate, re-plotted", detail: "Zürich’s guided Saturday chocolate walk (11 AM) is out now that you land in Basel that morning. In its place: Lindt Home of Chocolate (open daily, listed wheelchair accessible), Alprose in Caslano, and Maison Cailler in Broc (wheelchair accessible), plus a Basel chocolate tasting if you like." },
    { title: "Gruyère, done properly", detail: "La Maison du Gruyère lists easy access for people with reduced mobility, with demos and live vats. Plan a private car timed to the make." },
    { title: "One suitcase, one home", detail: "The big bag waits in Basel while you travel the loop with day bags. We will ask the hotel in writing to hold it from July 18 to 23." },
    { title: "Showers", detail: "Walk-in shower, not a tub combination. Adapted accessible rooms can have counters too low for Frank, so we ask hotels for a standard room with a walk-in shower instead." },
    { title: "Lausanne by the lake", detail: "No Marriott, as you asked. Five lakeside and lake-view options are in the hotel list." },
    { title: "Getting around Basel", detail: "Basel hotel guests ride local buses and trams free for the stay, and a hotel confirmation covers the ride from the airport or station on arrival day." },
    { title: "Laundry", detail: "Lausanne, where two nights make it natural, and aboard the ship. Confirm Viking’s river-ship laundry service, as self-service varies by ship." }
  ],
  work: [
    { icon: "↗", title: "Rail reservations", items: ["Gotthard Panorama Express (if Sunday)", "Bernina Express bus and train", "Glacier Express · Excellence or First", "GoldenPass · Prestige (if chosen)"] },
    { icon: "→", title: "Private transfers", items: ["EuroAirport to Basel hotel", "Gruyères and Broc day (if chosen)", "Basel hotel to Viking pier", "Bern station bag help"] },
    { icon: "◇", title: "Hotel pricing", items: ["Basel · two nights", "Lugano · one or two nights", "Pontresina", "Lausanne · two nights", "Boston", "Nantucket (if chosen)"] },
    { icon: "⌁", title: "Air & Viking", items: ["Amsterdam disembarkation vs 11:25 AM flight", "Boston to Phoenix", "Nantucket flights (if chosen)"] }
  ],
  hotels: [
    {
      id: "basel",
      number: "01",
      area: "Basel",
      timing: "Two nights · Sat Jul 17 and Fri Jul 23",
      note: "You picked the Basel Marriott and asked whether it is far from the arrival train and the Viking port. It sits at Messeplatz 25 in Kleinbasel; listings put it about 25 minutes on foot from the station, so plan on a tram or a car. Viking names the exact dock about two weeks before sailing (St. Johann, Klybeck or Dreiländereck); guest reports say Viking often ties up on the Kleinbasel side, but that is not Viking’s word. The same hotel both nights gives the suitcase one home.",
      options: [
        { id: "basel-marriott", tier: "balanced", name: "Basel Marriott Hotel", type: "Bonvoy", role: "Bonvoy pick · M Club", detail: "Basel's only Marriott, fully renovated and reopened in late 2022. It connects to the Congress Center, sits within walking distance of the old town, and has an M Club lounge.", why: "The natural Bonvoy choice for the night before the ship: a reliable full-service Marriott, with an M Club rate for lounge breakfast. The first shortlist did not include a Bonvoy hotel in Basel; this one fills that gap.", tradeoff: "Gold status alone does not include the lounge, so price an M Club rate. It is in Kleinbasel by the exhibition grounds rather than the old town; confirm the transfer to Viking's pier and the check-in window.", guestFit: "Request a king or two doubles. Confirm an accessible room, the M Club rate and breakfast, and the tram or car transfer to the ship.", url: "https://www.marriott.com/en-us/hotels/bslmc-basel-marriott-hotel/overview/" },
        { id: "basel-schweizerhof", tier: "save", name: "Hotel Schweizerhof Basel", type: "Non-Bonvoy", role: "Value pick · beside the station", detail: "A hotel family-owned for four generations, two minutes' walk from Basel SBB station, with a heritage breakfast buffet, a 24-hour hotel bar and free public transport with the BaselCard.", why: "The easiest arrival: a two-minute walk from the train, barrier-free rooms offered, and breakfast built in, at a gentle price.", tradeoff: "An 1864 building described as a little dated, with a narrow lift (about 79 cm) and no mini-fridge reported. No Bonvoy points.", guestFit: "Ask for a barrier-free king or twin. Confirm the lift route, breakfast included, and the transfer to Viking's pier; the BaselCard covers local trams.", url: "https://www.schweizerhof-basel.ch/" }
      ]
    },
    {
      id: "sunday",
      number: "02",
      area: "Zürich or Lucerne",
      timing: "Only if Sunday is the easy day · 1 night",
      note: "Skip this stop if you take the Gotthard on Sunday. Courtyard by Marriott Zurich North was your Oct 7 pick for Zürich. For Lucerne, two options sit on the lake by the station.",
      options: [
        { id: "zurich-courtyard-north", tier: "save", name: "Courtyard by Marriott Zurich North", type: "Bonvoy", role: "Your Oct 7 pick", detail: "A modern Marriott in Oerlikon, a three-minute walk from Zürich Oerlikon station and about seven minutes by train from the main station.", why: "The clearest way to keep earning Bonvoy points while stepping well down from the Zürich Marriott's price. You are travelling by train anyway, so the short hop in suits this journey.", tradeoff: "A business-district hotel, not the river-and-old-town feel of the original pick, and it adds one short train ride with luggage on arrival day. A Bonvoy review site notes it has no executive lounge, so don't plan on lounge breakfast; price a breakfast-included rate.", guestFit: "Ask for a king or two doubles on a quiet floor. Confirm an accessible room, the step-free route from Oerlikon station, and what breakfast costs. SBB luggage forwarding or a private car smooths the arrival hop." },
        { id: "zurich-glockenhof", tier: "balanced", name: "Hotel Glockenhof", type: "Non-Bonvoy", role: "Central, a notch below the Park Hyatt", detail: "A central hotel on Sihlstrasse, under ten minutes' walk from the main station and close to Bahnhofstrasse and the old town.", why: "A walkable, central stay with a lift, wheelchair-accessible rooms listed and a proper breakfast, so arrival day stays easy and the Saturday chocolate walk is close.", tradeoff: "No Bonvoy points or elite credit. Listings show a lift and accessible rooms but not which rooms, or how wide the lift is; confirm the step-free route from the station before pricing.", guestFit: "Request a king or two doubles on the quieter side. Confirm an accessible room, a breakfast-included rate, and a comfortable station transfer." },
        { id: "lucerne-radisson", tier: "balanced", name: "Radisson Blu Hotel, Lucerne", type: "Non-Bonvoy", role: "Lake and station in one", detail: "A glass-fronted design hotel on the lakefront beside the train station and the KKL culture centre, with lake and mountain views.", why: "The easiest Lucerne arrival: step off the train and you are there, with the lake outside and the Gotthard steamers a short walk away.", tradeoff: "A booking listing shows a bathtub among the room features, so ask specifically for a walk-in shower. Rooms face the lake or the mountains, not all lake. Not Bonvoy.", guestFit: "Request a king or two doubles with a walk-in shower on a lake-view floor. A tourism listing shows it wheelchair accessible; confirm the route to the room and the counter height.", url: "https://www.myswitzerland.com/en-ch/accommodations/radisson-blu-hotel-lucerne/" },
        { id: "lucerne-schweizerhof", tier: "splurge", name: "Hotel Schweizerhof Luzern", type: "Non-Bonvoy", role: "Grand lakefront stay", detail: "A family-owned five-star on the lake in Lucerne’s old town, with a spa and elegant rooms, listed about 1,550 feet from the station.", why: "The classic Lucerne evening: the lake at the door, the old town steps away, and real hospitality.", tradeoff: "The priciest of the four; a booking listing showed rooms from roughly US$600 a night at one point, which is not a July 2027 rate. Not Bonvoy.", guestFit: "Confirm a walk-in shower, the step-free route from the station, and a king or two doubles." }
      ]
    },
    {
      id: "lugano",
      number: "03",
      area: "Lugano",
      timing: "One night, or two if the Gotthard is Sunday",
      note: "Hotel Pestalozzi was your Oct 7 pick: central, flat and steps from the lake, with a lift and a restaurant serving Ticino and vegetarian dishes. If you take the Gotthard on Sunday you spend two nights here, so a quiet room and an easy dinner matter more. We found no Marriott in Lugano.",
      options: [
        { id: "lugano-pestalozzi", tier: "save", name: "Hotel Pestalozzi Lugano", type: "Non-Bonvoy", role: "Your Oct 7 pick", detail: "A central hotel on Piazza Indipendenza, steps from the lakeshore, with a lift, a restaurant serving Ticino and vegetarian dishes, and a small gym.", why: "A flat, central base for an easy evening stroll to the lake, with wheelchair-accessible rooms listed and a menu that suits clean eating.", tradeoff: "A simple, modest hotel without lakefront drama. Listings are unclear whether breakfast is included in every rate, so price it both ways. It is about 0.9 km from the station, so plan a short car or taxi hop.", guestFit: "Confirm an accessible king or twin room, breakfast included, and a quiet side. Guests are listed as receiving a free Ticino public-transport pass." },
        { id: "lugano-federale", tier: "save", name: "Hotel Federale", type: "Non-Bonvoy", role: "Value pick · three minutes from the station", detail: "Family-run since 1923, in a quiet, leafy spot a three-minute walk from Lugano's station. Rooms were renovated in 2019 and 2023, and the San Lorenzo restaurant serves breakfast and dinner, on the terrace in warm months.", why: "Real hospitality at a gentler price: quiet rooms, air conditioning in all rooms, wheelchair access listed with Lugano Region, and a restaurant on site that makes an early dinner easy.", tradeoff: "The hotel sits partway up a hill, so the walk from the station is short but steep. Plan a taxi or a private transfer with luggage. It is not lakefront; a lake view isn't the point here.", guestFit: "Ask for a king or two doubles on the city side, which listings describe as quieter. Confirm the step-free route, breakfast and dinner timing, and the car to Caslano. Guests are listed as receiving free Ticino public transport." },
        { id: "lugano-splendide", tier: "splurge", name: "Hotel Splendide Royal", type: "Non-Bonvoy", role: "Original roadmap pick", detail: "Lakefront grande-dame comfort with broad views across Lake Lugano.", why: "Pick the classic, polished lakefront stay if that grand-hotel feeling is part of the Swiss experience.", tradeoff: "No Marriott in Lugano, so this night will not earn Bonvoy points. Compare the breakfast-included rate and transfer timing.", guestFit: "The roadmap calls for step-free access and a lake-view king. Confirm both directly, plus the private car to Alprose in Caslano.", url: "https://www.splendide.ch/" },
        { id: "lugano-villa-castagnola", tier: "splurge", name: "Villa Castagnola", type: "Non-Bonvoy", role: "Original alternative", detail: "An intimate lakeside villa atmosphere, still close to Lugano's city stops.", why: "Choose it for a quieter, more personal-feeling lake stay rather than the grand-dame style.", tradeoff: "Also non-Bonvoy. Check the exact room location and car transfer so the private setting stays convenient.", guestFit: "Confirm step-free access, a lake-view king, breakfast inclusion, and the Caslano transfer.", url: "https://www.villacastagnola.com/" }
      ]
    },
    {
      id: "pontresina",
      number: "04",
      area: "Pontresina",
      timing: "1 night · Mon Jul 19 or Tue Jul 20, depending on Sunday",
      note: "Hotel Müller Mountain Lodge was your Oct 7 pick: a lift, breakfast included and a free shuttle listed. Check the shuttle time against the Bernina arrival. We found no Marriott in Pontresina.",
      options: [
        { id: "pontresina-mueller", tier: "save", name: "Hotel Müller Mountain Lodge", type: "Non-Bonvoy", role: "Your Oct 7 pick", detail: "A 23-room lodge in Pontresina with a spa and a restaurant, a lift to the upper floors, and breakfast included.", why: "The practical way to keep the Pontresina night: breakfast included, a lift, a free shuttle listed, and a smaller, quieter feel than the grand hotels.", tradeoff: "It is about a nine-minute walk from the station, so the shuttle matters, and it does not have the grounds or historic setting of the Kronenhof. Confirm the shuttle's timing against your Bernina Express arrival.", guestFit: "Request a king or two doubles. Confirm step-free access from the entrance, an accessible room, dinner timing, and the free shuttle." },
        { id: "pontresina-rosatsch", tier: "balanced", name: "Hotel Rosatsch", type: "Non-Bonvoy", role: "Station-pickup pick", detail: "A Pontresina hotel with a spa and indoor pool, a breakfast buffet, and a train-station pickup service.", why: "A comfortable step down from the Kronenhof, with a lift, a pool for a restful evening, and a station shuttle that suits Frank's easy-transfer rule.", tradeoff: "Listings describe the station pickup as a pre-booked service that may carry a surcharge; without it the station is a nine-minute walk. It is larger than the Müller, so ask for a quiet room.", guestFit: "Confirm the lift route, a king or two doubles, pickup timing against your Bernina Express train, and breakfast included." },
        { id: "pontresina-kronenhof", tier: "splurge", name: "Grand Hotel Kronenhof", type: "Non-Bonvoy", role: "Original roadmap pick", detail: "A landmark historic hotel with spa, gardens, and a restful alpine setting.", why: "Best aligned with the planned Pontresina overnight and a quiet pause before the Glacier Express.", tradeoff: "Non-Bonvoy. Keep the hotel in Pontresina to avoid changing the rail base just to stay in St. Moritz.", guestFit: "The roadmap describes this stay as step-free. Confirm the specific room, lift route, and breakfast rate.", url: "https://www.kronenhof.com/" },
        { id: "pontresina-badrutt", tier: "splurge", name: "Badrutt's Palace", type: "Non-Bonvoy", role: "Nearby alternative · St. Moritz", detail: "A grand luxury alternative in nearby St. Moritz rather than Pontresina.", why: "Consider it if the St. Moritz setting and hotel experience are more compelling than staying in Pontresina.", tradeoff: "Changing towns adds transfer and timing questions around the Glacier Express departure; it is not a like-for-like swap.", guestFit: "Confirm step-free room details, breakfast, and the transfer to the planned train before considering the change.", url: "https://www.badruttspalace.com/" }
      ]
    },
    {
      id: "lausanne",
      number: "05",
      area: "Lausanne",
      timing: "Two nights · Wed Jul 21 and Thu Jul 22",
      note: "You said neither Marriott felt right and asked for lakeside or lake-view, so this list is rebuilt around Ouchy, the lakefront district. Beau-Rivage Palace and Hôtel Angleterre & Résidence sit on the water, and Mövenpick is on the bay; the Royal Savoy is a short walk up the avenue. Lausanne is steep, so a metro ride from Ouchy to the station, or a car, matters. Tiers are our read, not quotes.",
      options: [
        { id: "lausanne-beaurivage", tier: "splurge", name: "Beau-Rivage Palace · Ouchy", type: "Non-Bonvoy", role: "Original roadmap pick", detail: "A lakefront palace hotel with gardens and a spa, right on Lake Geneva.", why: "The most natural match for the recommended two-night pause, lakefront evenings, and laundry mid-journey.", tradeoff: "Non-Bonvoy and a quieter Ouchy location rather than central Lausanne. Compare the total two-night rate.", guestFit: "The roadmap specifies step-free access and lake-view rooms. Confirm breakfast, bed setup, and the route to transport.", url: "https://www.brp.ch/" },
        { id: "lausanne-royal-savoy", tier: "splurge", name: "Royal Savoy Hotel & Spa", type: "Non-Bonvoy", role: "Five-star · lake-view king, a short walk from the water", detail: "A five-star hotel of 196 rooms at Avenue d’Ouchy 40, with a spa, indoor and outdoor pools and a rooftop bar, and lake-view executive rooms with king beds.", why: "A palace-level stay for less than the lakefront palaces, with lake-view king rooms and an easy walk to the water.", tradeoff: "It sits on the avenue, not the shore: listings say about 5 minutes to the lake, 7 to the Ouchy metro and 9 to the station. An older guide notes small bathrooms and no porter and says it is not wheelchair accessible, while a recent guest reported a lift to the room door. Ask directly.", guestFit: "Ask for a Savoy Lake View Executive Room with a king and a walk-in shower, and confirm the bathroom layout and the lift route with luggage." },
        { id: "lausanne-angleterre", tier: "balanced", name: "Hôtel Angleterre & Résidence", type: "Non-Bonvoy", role: "On the water in Ouchy · Preferred Hotels", detail: "A four-star lakefront hotel of 75 rooms on Place du Port, overlooking Ouchy’s marina, with lake-view rooms, a restaurant and a garden terrace. It belongs to Preferred Hotels & Resorts.", why: "The most literally lakeside option below the palaces: the marina outside, the Ouchy metro two minutes away, and a smaller-hotel feel.", tradeoff: "It is about a 17-minute walk from the main station, uphill on the way back, so plan the metro or a car. Smaller rooms can mean tighter bathrooms. A Preferred listing showed rates from about US$298, an undated starting rate and not a July 2027 quote.", guestFit: "Ask for a lake-view king with a walk-in shower. Confirm the lift, the bathroom layout and luggage help.", url: "https://preferredhotels.com/hotels/switzerland/hotel-angleterre" },
        { id: "lausanne-movenpick", tier: "save", name: "Mövenpick Hotel Lausanne", type: "Non-Bonvoy", role: "Lakefront value · walk-in showers in Premium rooms", detail: "A 337-room four-star on Avenue de Rhodanie in Ouchy, on the bay, with views toward the Alps. Roughly a third of rooms face the lake, and listings show a free local area shuttle.", why: "The practical lakefront choice. Mövenpick says its Premium rooms all have a balcony and a walk-in rain shower, which answers Frank’s shower request, and the price feel sits well below the palaces.", tradeoff: "Deluxe lake-view rooms are listed with shower-bath combinations, so the walk-in shower and the lake view may not come in the same room; ask which Premium rooms face the lake. It is larger and more business-like than the boutique options, and about 17 minutes’ walk from the station.", guestFit: "Request a Premium room with a walk-in shower, a king or twin, on the lake side if possible. Confirm the lift, the step-free route and breakfast.", url: "https://www.movenpick.com/lausanne" },
        { id: "lausanne-paix", tier: "balanced", name: "Hôtel de la Paix", type: "Non-Bonvoy", role: "Lake-view step-down", detail: "A four-star hotel in central Lausanne with views toward Lake Geneva and the Alps, accessible rooms and a breakfast buffet.", why: "Central, calm and lake-facing without palace pricing, with wheelchair-accessible rooms and a lift listed, which keeps the two-night plan comfortable.", tradeoff: "It sits in the city rather than on the Ouchy waterfront, and Lausanne is hilly: expect about a ten-to-twelve-minute walk from the station, so plan a taxi. Not Bonvoy.", guestFit: "Request a lake-side king or two doubles. Confirm the accessible-room route, breakfast, and car pickup for the Gruyère day." }
      ]
    },
    {
      id: "boston",
      number: "06",
      area: "Boston",
      timing: "Sat Jul 31 · one or two nights",
      note: "You land at 1:18 PM after a week on the river and a transatlantic flight, so flat, easy and close to the airport matters most. Three Bonvoy options. The Long Wharf lists check-in at 4 PM, so ask about early arrival or a bag hold.",
      options: [
        { id: "boston-long-wharf", tier: "balanced", name: "Boston Marriott Long Wharf", type: "Bonvoy", role: "Harborfront · M Club · accessibility reputation", detail: "Marriott’s waterfront hotel at 296 State Street, steps from the New England Aquarium and Faneuil Hall, about 3.4 miles from Logan. Marriott lists mobility-accessible rooms, roll-in showers and an M Club lounge, and an independent wheelchair-travel review put it at the top of the Boston hotels it visited for accessibility.", why: "The easiest Boston for Frank: a flat waterfront, harbor-view rooms and strong accessibility credentials, with Bonvoy points.", tradeoff: "The accessible rooms are the adapted kind with roll-in showers, and you have said those can have low counters, so ask for a standard harbor-view king with a walk-in shower instead. There is no airport shuttle.", guestFit: "Ask for early check-in or a bag hold; Logan is about a 10-minute drive. Confirm a king or two doubles and a quiet floor.", url: "https://www.marriott.com/en-us/hotels/boslw-boston-marriott-long-wharf/overview/" },
        { id: "boston-copley", tier: "balanced", name: "Boston Marriott Copley Place", type: "Bonvoy", role: "Back Bay · indoor link to shops and dining", detail: "A large Marriott in Back Bay, connected to Copley Place and the Prudential Center, so restaurants and a covered walk sit inside the same complex.", why: "Good for a rest day: dinner and a stroll without crossing a street, and Back Bay’s brick sidewalks are flatter than the harbor’s cobbles.", tradeoff: "A big convention-style hotel, farther from the water and from Logan. We have not checked the airport ride or the walk-in shower layout.", guestFit: "Ask for a king with a walk-in shower on a quiet floor, and confirm the covered route to dinner." },
        { id: "boston-renaissance", tier: "balanced", name: "Renaissance Boston Seaport Hotel", type: "Bonvoy", role: "Seaport waterfront · roll-in showers shown", detail: "A Marriott-family hotel in the Seaport district. Marriott’s photo gallery shows accessible bathrooms with roll-in showers and standard bathrooms with a vanity and tub or shower.", why: "A newer-feeling Bonvoy stay near the water, with a regular bathroom type to ask for.", tradeoff: "The Seaport is an office-and-restaurant district, a taxi from the old-town sights, and the gallery shows tubs in some standard bathrooms, so ask for the shower-only room type.", guestFit: "Confirm a walk-in shower king, early check-in and the ride from Logan." }
      ]
    },
    {
      id: "nantucket",
      number: "07",
      area: "Nantucket",
      timing: "Only if you choose the island · 2 to 3 nights",
      note: "July is peak season, so book early. The island chamber lists Nantucket’s airport as fully wheelchair accessible, and the high-speed ferries from Hyannis take about an hour. Main Street is cobblestone and many shops have steps; brick sidewalks on side streets are easier. No Bonvoy hotel here. We reviewed three; none has been priced for your dates.",
      options: [
        { id: "nantucket-white-elephant", tier: "splurge", name: "White Elephant Nantucket", type: "Non-Bonvoy", role: "Harborfront · accessible rooms listed", detail: "A landmark harborfront hotel at 50 Easton Street with a seasonal pool, a spa and two restaurants. Listings show accessible suites and a free area and beach shuttle.", why: "The most comfortable base for walking limits: on the harbor, with shuttles and accessible rooms offered.", tradeoff: "Luxury pricing in July, and the accessible rooms are the adapted type, so ask for a standard king with a walk-in shower. Town is a walk or short ride away, over cobbles.", guestFit: "Ask for a lift-served or ground-level room, the shuttle times and the walking route to dinner." },
        { id: "nantucket-hotel", tier: "balanced", name: "The Nantucket Hotel & Resort", type: "Non-Bonvoy", role: "Near town · ADA rooms listed by a local guide", detail: "A larger resort-style hotel near town with a pool and beach proximity, described by island guides as the family-friendly choice.", why: "A simpler, less formal option, close to town, with ADA rooms and accessible common areas listed by an unofficial local guide.", tradeoff: "The accessibility detail comes from an unofficial guide, so confirm directly. Not Bonvoy, and July pricing is high.", guestFit: "Confirm a walk-in shower king, step-free routes to dining and a lift-served room." },
        { id: "nantucket-wauwinet", tier: "splurge", name: "The Wauwinet", type: "Non-Bonvoy", role: "Remote Relais & Châteaux inn", detail: "A 32-room inn between the ocean and Nantucket Bay, with accessible queen rooms and roll-in showers listed on its own site.", why: "Quiet and romantic, with excellent dining, if the island is meant to feel like an escape.", tradeoff: "It is a drive from town, so every dinner out needs a car or transfer, and one guide describes limited accessibility while the hotel lists accessible rooms. Call before choosing.", guestFit: "Ask about a standard room with a walk-in shower and the transfers into town." }
      ]
    }
  ],
  hotelSelections: ["basel-marriott", "zurich-courtyard-north", "lugano-pestalozzi", "pontresina-mueller"],
  clientDraft: { name: "", email: "", hotelBed: "", vikingBed: "", notes: "" },
  extraStops: []
};

/* ---- Illustrated trip map and day-by-day ribbon (added Dec 3) ---- */
const TRIP_DAYS = [
  { date: "Jul 16", place: "Fly out", note: "Phoenix to New York to Paris", kind: "air" },
  { date: "Jul 17", place: "Basel", note: "Land 9:55 AM · suitcase stays here", kind: "stay" },
  { date: "Jul 18", place: "Sunday fork", note: "Gotthard to Lugano, or an easy Sunday", kind: "fork", fork: "sunday", num: "05" },
  { date: "Jul 19", place: "Lugano", note: "Free day, or Gotthard if Sunday was easy", kind: "stay" },
  { date: "Jul 20", place: "Pontresina", note: "Bernina Express, bus and rail", kind: "rail" },
  { date: "Jul 21", place: "Lausanne", note: "Glacier Express, then lake views", kind: "fork", fork: "glacier-class", num: "07" },
  { date: "Jul 22", place: "Lausanne day", note: "Cheese, lake, or a slow Ouchy day", kind: "fork", fork: "lausanne-day", num: "08" },
  { date: "Jul 23", place: "Bern to Basel", note: "GoldenPass or direct", kind: "fork", fork: "friday-route", num: "09" },
  { date: "Jul 24", place: "Board Viking", note: "Basel, sail the Rhine", kind: "ship" },
  { date: "Jul 25–30", place: "The Rhine", note: "Breisach to Kinderdijk", kind: "ship" },
  { date: "Jul 31", place: "To Boston", note: "Amsterdam 11:25 AM, land 1:18 PM", kind: "fork", fork: "boston-nantucket", num: "11" }
];

function mapProject(lon, lat, box) {
  return [ (lon - box.lon0) * box.kx + box.padX, (box.lat0 - lat) * box.ky + box.padY ];
}

function mapCurve(a, b, bend = 0.12) {
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${(mx - dy * bend).toFixed(1)} ${(my + dx * bend).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

function mapNode(p, n, label, opts = {}) {
  const { dx = 12, dy = 4, anchor = "start", dashed = false, sub = "" } = opts;
  return `<g class="map-node${dashed ? " is-optional" : ""}">
    <circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="11"/>
    <text class="map-num" x="${p[0].toFixed(1)}" y="${(p[1] + 4).toFixed(1)}" text-anchor="middle">${escapeHtml(n)}</text>
    <text class="map-label" x="${(p[0] + dx).toFixed(1)}" y="${(p[1] + dy).toFixed(1)}" text-anchor="${anchor}">${escapeHtml(label)}</text>
    ${sub ? `<text class="map-sub" x="${(p[0] + dx).toFixed(1)}" y="${(p[1] + dy + 13).toFixed(1)}" text-anchor="${anchor}">${escapeHtml(sub)}</text>` : ""}
  </g>`;
}

function renderMap() {
  const host = document.querySelector("#tripMap");
  if (!host) return;
  // Switzerland panel
  const sw = { lon0: 5.9, lat0: 47.85, kx: 80, ky: 130, padX: 14, padY: 14 };
  const P = (lon, lat) => mapProject(lon, lat, sw);
  const border = [[6.1,46.2],[6.4,46.5],[6.4,46.75],[6.9,47.3],[7.0,47.5],[7.55,47.6],[8.6,47.65],[8.7,47.78],[9.5,47.55],[9.6,47.1],[10.1,46.85],[10.45,46.55],[10.2,46.3],[9.3,46.5],[9.0,45.83],[8.7,46.0],[8.4,46.3],[8.0,46.1],[7.0,45.9],[6.8,46.0]].map(([lo, la]) => P(lo, la).map((v) => v.toFixed(1)).join(",")).join(" ");
  const brig = P(7.99, 46.32), basel = P(7.59, 47.56), lucerne = P(8.31, 47.05), zurich = P(8.54, 47.37), lugano = P(8.95, 46.01), pont = P(9.90, 46.49), laus = P(6.63, 46.52), bern = P(7.45, 46.95);
  const swissSvg = `<svg viewBox="0 0 380 330" role="img" aria-label="Illustrated map of the Swiss rail loop from Basel and back">
    <polygon class="map-land" points="${border}"/>
    <path class="map-route" d="${mapCurve(basel, lucerne, .08)} ${mapCurve(lucerne, lugano, .1).replace(/^M[^Q]+/, "")}"/>
    <path class="map-route" d="${mapCurve(lugano, pont, .12)}"/>
    <path class="map-route" d="${mapCurve(pont, brig, .1)} ${mapCurve(brig, laus, .1).replace(/^M[^Q]+/, "")}"/>
    <text class="map-sub" x="${(brig[0] + 6).toFixed(1)}" y="${(brig[1] + 16).toFixed(1)}">Glacier Express</text>
    <path class="map-route" d="${mapCurve(laus, bern, .1)}"/>
    <path class="map-route is-return" d="${mapCurve(bern, basel, .08)}"/>
    <path class="map-route is-optional" d="${mapCurve(basel, zurich, -.1)} ${mapCurve(zurich, lucerne, .1).replace(/^M[^Q]+/, "")}"/>
    ${mapNode(basel, "1", "Basel", { dx: -16, dy: -4, anchor: "end", sub: "Jul 17 and Jul 23" })}
    ${mapNode(zurich, "·", "Zürich", { dx: 14, dy: -6, dashed: true, sub: "only if easy Sunday" })}
    ${mapNode(lucerne, "2", "Lucerne", { dx: 16, dy: 18, sub: "lake steamer" })}
    ${mapNode(lugano, "3", "Lugano", { dx: 16, dy: 4, sub: "Gotthard · 1–2 nights" })}
    ${mapNode(pont, "4", "Pontresina", { dx: 4, dy: -20, anchor: "end", sub: "Bernina Express" })}
    ${mapNode(laus, "5", "Lausanne", { dx: 0, dy: 30, anchor: "middle", sub: "2 nights · lake view" })}
    ${mapNode(bern, "6", "Bern", { dx: -16, dy: 4, anchor: "end", sub: "daytime stop" })}
  </svg>`;
  // Rhine panel
  const rh = { lon0: 3.9, lat0: 52.7, kx: 36, ky: 66, padX: 14, padY: 14 };
  const R = (lon, lat) => mapProject(lon, lat, rh);
  const stops = [["Basel", 7.59, 47.56, "board Jul 24"], ["Breisach", 7.58, 48.03, ""], ["Strasbourg", 7.75, 48.58, ""], ["Speyer", 8.44, 49.32, ""], ["Rüdesheim", 7.93, 49.98, "Middle Rhine"], ["Cologne", 6.96, 50.94, ""], ["Kinderdijk", 4.64, 51.88, "windmills"], ["Amsterdam", 4.90, 52.37, "off Jul 31"]];
  const pts = stops.map(([, lo, la]) => R(lo, la));
  const rhinePath = pts.map((p, i) => (i === 0 ? `M${p[0].toFixed(1)} ${p[1].toFixed(1)}` : `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join(" ");
  const rhineSvg = `<svg viewBox="0 0 300 380" role="img" aria-label="Illustrated map of the Viking Rhine sailing from Basel to Amsterdam">
    <path class="map-river" d="${rhinePath}"/>
    ${stops.map(([name, , , sub], i) => mapNode(pts[i], String(i + 1), name, { dx: 16, dy: 4, anchor: "start", sub })).join("")}
  </svg>`;
  // Homeward panel
  const homeSvg = `<svg viewBox="0 0 300 380" role="img" aria-label="Illustrated route from Amsterdam to Boston, with Nantucket as an option">
    <path class="map-route is-air" d="M40 70 Q150 -10 240 150"/>
    ${mapNode([40, 70], "A", "Amsterdam", { dx: 16, dy: 4, sub: "Jul 31 · 11:25 AM" })}
    ${mapNode([240, 150], "B", "Boston", { dx: -16, dy: 4, anchor: "end", sub: "land 1:18 PM" })}
    <path class="map-route is-optional" d="M240 150 Q262 205 238 262"/>
    ${mapNode([238, 262], "N", "Nantucket", { dx: -16, dy: 4, anchor: "end", dashed: true, sub: "optional · your call" })}
    <path class="map-route is-return" d="M240 150 Q290 250 260 340"/>
    ${mapNode([260, 340], "⌂", "Home to Phoenix", { dx: -16, dy: 4, anchor: "end", sub: "date to be set" })}
  </svg>`;
  host.innerHTML = `
    <div class="map-panels">
      <figure class="map-panel"><figcaption><span>01</span> Switzerland by rail <small>Jul 17–24 · loop from Basel</small></figcaption>${swissSvg}</figure>
      <figure class="map-panel"><figcaption><span>02</span> Viking Rhine <small>Jul 24–31 · Basel to Amsterdam</small></figcaption>${rhineSvg}</figure>
      <figure class="map-panel"><figcaption><span>03</span> Home by Boston <small>Jul 31 on</small></figcaption>${homeSvg}</figure>
    </div>
    <p class="map-legend"><i class="lg-solid"></i> Planned route <i class="lg-dash"></i> Depends on your choice <i class="lg-air"></i> Flight. Illustrative sketch, not to scale.</p>`;
  document.querySelector("#tripDays").innerHTML = TRIP_DAYS.map((day) => `
    <li class="day day-${escapeHtml(day.kind)}">
      <span class="day-date">${escapeHtml(day.date)}</span>
      <strong>${escapeHtml(day.place)}</strong>
      <small>${escapeHtml(day.note)}</small>
      ${day.fork ? `<a class="day-fork" href="#choice-${escapeHtml(day.fork)}">Choice ${escapeHtml(day.num)} ↓</a>` : ""}
    </li>`).join("");
}

let data = loadData();
let editMode = advisorMode;
let toastTimeout;
const hotelCarouselIndex = new Map();
let hotelTierFilter = "all";
const TIER_LABELS = { save: "Fine to save", balanced: "Balanced", splurge: "Worth the splurge" };

function tierOf(hotel) { return hotel.tier || "balanced"; }

// Which options to show for a stop under the current price-feel filter.
function visibleOptions(stay) {
  if (hotelTierFilter === "all") return stay.options;
  const match = stay.options.filter((hotel) => tierOf(hotel) === hotelTierFilter);
  return match.length ? match : stay.options;
}

// Official site when we have a verified one; otherwise a search for it.
function hotelLink(hotel, stay) {
  return hotel.url || "https://www.google.com/search?q=" + encodeURIComponent(hotel.name + " " + stay.area + " official site");
}

document.body.classList.toggle("advisor-mode", advisorMode);
document.body.classList.toggle("edit-mode", advisorMode);
document.querySelector("#editToggle").hidden = !advisorMode;
document.querySelector("#editToggle").textContent = advisorMode ? "Done editing" : "Advisor edit";
document.querySelector("#saveStatus").textContent = advisorMode ? "Advisor changes save in this browser" : "Your choices save in this browser";

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return mergeData(JSON.parse(saved));
  } catch (error) {
    console.warn("Could not load the saved roadmap.", error);
  }
  return structuredClone(defaultData);
}

function mergeData(saved) {
  const merged = structuredClone(defaultData);
  if (!saved || typeof saved !== "object") return merged;
  const stale = saved.version !== DATA_VERSION;
  for (const key of Object.keys(merged)) {
    if (stale && CURATED_KEYS.includes(key)) continue;   // the decided plan replaces the old saved copy once
    if (Array.isArray(merged[key]) && Array.isArray(saved[key])) merged[key] = saved[key];
    else if (merged[key] && typeof merged[key] === "object" && !Array.isArray(merged[key]) && saved[key] && typeof saved[key] === "object") merged[key] = { ...merged[key], ...saved[key] };
    else if (key in saved) merged[key] = saved[key];
  }
  // Hotels are curated by Triniti, not edited in the browser: always use the current list,
  // so returning visitors see new options. Keep only selections that still exist.
  merged.hotels = structuredClone(defaultData.hotels);
  merged.hotelSelections = (Array.isArray(saved.hotelSelections) ? saved.hotelSelections : [])
    .filter((id) => merged.hotels.some((stay) => stay.options.some((hotel) => hotel.id === id)));
  // A hotel the guests already chose with Triniti stays chosen unless they picked another for that stay.
  merged.hotels.forEach((stay) => {
    const decided = stay.options.find((hotel) => hotel.decided);
    if (decided && !stay.options.some((hotel) => merged.hotelSelections.includes(hotel.id))) merged.hotelSelections.push(decided.id);
  });
  merged.version = DATA_VERSION;
  if (stale) return merged;
  const savedStops = (saved.legs || []).flatMap((leg) => leg.stops || []);
  for (const [id, update] of Object.entries(swissStopUpdates)) {
    const stop = merged.legs.flatMap((leg) => leg.stops).find((item) => item.id === id);
    const savedStop = savedStops.find((item) => item.id === id);
    if (!stop || !savedStop) continue;
    if (savedStop.detail === update.previousDetail) stop.detail = update.detail;
    if (update.status && savedStop.status === update.previousStatus) stop.status = update.status;
  }
  return merged;
}

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    document.querySelector("#saveStatus").textContent = advisorMode ? "Advisor changes saved here" : "Your choices saved here";
    document.querySelector("#noteSaveLabel").textContent = "Autosaved locally";
  } catch (error) {
    document.querySelector("#saveStatus").textContent = "Could not save locally";
    showToast("Browser storage is unavailable. Export a copy to keep these changes.");
  }
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2700);
}

function decisionVisible(decision) {
  if (!decision.onlyIf) return true;
  const parent = data.decisions.find((item) => item.id === decision.onlyIf.id);
  return !parent || !parent.selected || parent.selected === decision.onlyIf.option;
}

function renderDecisions() {
  const settled = data.decisions.filter((decision) => decision.status === "decided");
  document.querySelector("#decisionGrid").innerHTML = settled.map((decision) => `
    <article class="decision-card">
      <span class="decision-no">${escapeHtml(decision.number)}</span><span class="decision-tag decided">Decided</span>
      <h3>${escapeHtml(decision.title)}<br><span>${escapeHtml(decision.question)}</span></h3>
      <p>${escapeHtml(decision.context)}</p>
    </article>`).join("");
  const open = data.decisions.filter((decision) => decision.status !== "decided");
  const answered = open.filter((decision) => decision.selected).length;
  const counter = document.querySelector("#breakawayCount");
  if (counter) counter.textContent = `${answered} of ${open.length} chosen`;
  document.querySelector("#breakawayList").innerHTML = open.map((decision) => {
    const branches = decision.branches || null;
    const hidden = !decisionVisible(decision);
    const optionButtons = decision.options.map((option) => `<button type="button" class="choice-button${decision.selected === option ? " selected" : ""}" data-decision="${escapeHtml(decision.id)}" data-option="${escapeHtml(option)}" aria-pressed="${decision.selected === option}">${escapeHtml(option)}</button>`).join("");
    const branchCards = branches ? `<div class="branch-grid branch-count-${decision.options.length}">${decision.options.map((option) => {
      const branch = branches[option];
      if (!branch) return "";
      const on = decision.selected === option;
      return `<article class="branch-card${on ? " selected" : ""}${branch.recommended ? " recommended" : ""}">
        <div class="branch-top"><h4>${escapeHtml(option)}</h4>${branch.recommended ? `<span class="branch-flag">Triniti leans here</span>` : ""}</div>
        <p class="branch-summary">${escapeHtml(branch.summary)}</p>
        <dl><dt>What you gain</dt><dd>${escapeHtml(branch.gain)}</dd><dt>The catch</dt><dd>${escapeHtml(branch.catch)}</dd><dt>What changes</dt><dd>${escapeHtml(branch.changes)}</dd></dl>
        <button type="button" class="choice-button${on ? " selected" : ""}" data-decision="${escapeHtml(decision.id)}" data-option="${escapeHtml(option)}" aria-pressed="${on}">${on ? "Your choice ✓" : "Choose this"}</button>
      </article>`;
    }).join("")}</div>` : "";
    return `<article class="breakaway${hidden ? " is-dormant" : ""}" id="choice-${escapeHtml(decision.id)}">
      <header class="breakaway-head"><span class="breakaway-no">${escapeHtml(decision.number)}</span><div><p class="breakaway-when">${escapeHtml(decision.when || "")}${decision.selected ? ` <span class="decision-tag decided">Chosen</span>` : ` <span class="decision-tag open">Needs your call</span>`}</p><h3>${escapeHtml(decision.title)}: <em>${escapeHtml(decision.question)}</em></h3></div></header>
      <p class="breakaway-context">${escapeHtml(decision.context)}</p>
      ${hidden ? `<p class="breakaway-dormant">Only matters if you choose “${escapeHtml(decision.onlyIf.option)}” in choice ${escapeHtml(data.decisions.find((item) => item.id === decision.onlyIf.id)?.number || "")}.</p>` : ""}
      ${branchCards}
      ${branches ? "" : `<div class="decision-choice" role="group" aria-label="Choice: ${escapeHtml(decision.title)}">${optionButtons}</div>`}
    </article>`;
  }).join("");
}

function statusClass(status) {
  if (["Decided", "Planned"].includes(status)) return "decided";
  if (["Option", "Decision"].includes(status)) return "option";
  if (["Confirm", "Research"].includes(status)) return "open";
  return "";
}

function renderLegs() {
  const legs = [...data.legs, ...(data.extraStops.length ? [{ id: "extra", number: "04", title: "More to come", kicker: "OPEN ROAD", window: "To be placed", note: "Stops added during the call.", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80", stops: data.extraStops }] : [])];
  document.querySelector("#journeyRail").innerHTML = legs.map((leg) => `
    <article class="leg-card" id="leg-${escapeHtml(leg.id)}">
      <div class="leg-visual" style="background-image:url('${escapeHtml(leg.image)}');background-position:${escapeHtml(leg.position || "center")}">
        <span class="leg-number">${escapeHtml(leg.number)}</span>
        <div><p class="leg-kicker">${escapeHtml(leg.kicker)}</p><h3>${escapeHtml(leg.title)}</h3><p class="leg-window">${escapeHtml(leg.window)}</p></div>
      </div>
      <div class="leg-stops">
        <div class="leg-stops-header"><p>${escapeHtml(leg.note)}</p><span>${leg.stops.length} ${leg.stops.length === 1 ? "stop" : "stops"}</span></div>
        ${leg.id === "switzerland" ? `<aside class="travel-pass-note" aria-labelledby="travelPassTitle"><h4 id="travelPassTitle">Swiss Travel Pass · a heads-up</h4><p>The pass covers the national network: trains, most lake boats, city trams and buses, plus free entry to 500+ museums, including the Olympic Museum and La Maison du Gruyère. For the Gotthard Panorama, Bernina, Glacier and GoldenPass routes, budget separately for required seat reservations and premium-class supplements such as Excellence and Prestige.</p><p><strong>Bottom line:</strong> It covers most of this route; scenic reservations and upgrades cost extra. Once the nights are set, we’ll compare a consecutive-day pass with point-to-point tickets. With this much scenic rail, it’s a strong contender.</p></aside>` : ""}
        ${leg.stops.length ? `<div class="stop-list">${leg.stops.map((stop, index) => `
          <div class="stop-row" data-stop-row="${escapeHtml(stop.id)}">
            <span class="stop-dot" aria-hidden="true"></span>
            <div class="stop-copy"><strong>${escapeHtml(stop.name)}</strong><small>${escapeHtml(stop.detail || "Add a note in Edit mode")}</small></div>
            <span class="stop-status ${statusClass(stop.status)}">${escapeHtml(stop.status || "Planned")}</span>
            <div class="stop-edit-controls" aria-label="Edit ${escapeHtml(stop.name)}">
              <button type="button" data-action="up" data-stop="${escapeHtml(stop.id)}" data-leg="${escapeHtml(leg.id)}" aria-label="Move ${escapeHtml(stop.name)} up" ${index === 0 ? "disabled" : ""}>↑</button>
              <button type="button" data-action="down" data-stop="${escapeHtml(stop.id)}" data-leg="${escapeHtml(leg.id)}" aria-label="Move ${escapeHtml(stop.name)} down" ${index === leg.stops.length - 1 ? "disabled" : ""}>↓</button>
              <button type="button" data-action="edit" data-stop="${escapeHtml(stop.id)}" data-leg="${escapeHtml(leg.id)}" aria-label="Edit ${escapeHtml(stop.name)}">Edit</button>
            </div>
          </div>`).join("")}</div>` : `<p class="empty-leg">No stops here yet. Add one when the route takes shape.</p>`}
      </div>
    </article>`).join("");
  const count = data.legs.reduce((sum, leg) => sum + leg.stops.length, 0) + data.extraStops.length;
  document.querySelector(".overview-stat:nth-child(2) strong").textContent = String(count).padStart(2, "0");
  document.querySelector(".overview-stat:nth-child(2) span").innerHTML = "stops named";
}

function renderKnown() {
  document.querySelector("#knownList").innerHTML = data.known.map((item) => `
    <article class="known-item"><span class="known-check" aria-hidden="true">✓</span><div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.detail)}</p></div></article>`).join("");
}

function renderWork() {
  document.querySelector("#workGrid").innerHTML = data.work.filter((group) => group.title !== "Hotels").map((group) => `
    <article class="work-card"><span class="work-icon" aria-hidden="true">${escapeHtml(group.icon)}</span><h3>${escapeHtml(group.title)}</h3><ul>${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></article>`).join("");
}

function renderHotels() {
  document.querySelector("#hotelGrid").innerHTML = data.hotels.map((stay) => {
    const options = visibleOptions(stay);
    const noMatch = hotelTierFilter !== "all" && !stay.options.some((hotel) => tierOf(hotel) === hotelTierFilter);
    const chosenId = data.hotelSelections.find((id) => options.some((hotel) => hotel.id === id));
    const savedIndex = hotelCarouselIndex.get(stay.id);
    const chosenIndex = options.findIndex((hotel) => hotel.id === chosenId);
    const activeIndex = Math.max(0, Math.min(savedIndex ?? (chosenIndex >= 0 ? chosenIndex : 0), options.length - 1));
    const hotel = options[activeIndex];
    const selected = chosenId === hotel.id;
    const tier = tierOf(hotel);
    return `
      <section class="stay-group" aria-labelledby="stay-${escapeHtml(stay.id)}">
        <div class="stay-heading"><span class="stay-number">${escapeHtml(stay.number)}</span><div><h3 id="stay-${escapeHtml(stay.id)}">${escapeHtml(stay.area)}</h3><p>${escapeHtml(stay.timing)}</p></div></div>
        <p class="stay-note">${escapeHtml(stay.note)}</p>
        ${noMatch ? `<p class="tier-empty">No “${escapeHtml(TIER_LABELS[hotelTierFilter])}” option for this stop yet, so every option is showing.</p>` : ""}
        <div class="hotel-carousel" aria-label="${escapeHtml(stay.area)} hotel choices">
          <div class="hotel-carousel-header"><span class="eyebrow">COMPARE YOUR STAYS</span><div class="carousel-controls"><button type="button" data-hotel-step="-1" data-stay="${escapeHtml(stay.id)}" aria-label="Previous ${escapeHtml(stay.area)} hotel" ${activeIndex === 0 ? "disabled" : ""}>←</button><span aria-live="polite">${activeIndex + 1} of ${options.length}</span><button type="button" data-hotel-step="1" data-stay="${escapeHtml(stay.id)}" aria-label="Next ${escapeHtml(stay.area)} hotel" ${activeIndex === options.length - 1 ? "disabled" : ""}>→</button></div></div>
          <article class="hotel-slide">
            <div class="hotel-poster hotel-poster-${escapeHtml(stay.id)}"><span class="hotel-poster-place">${escapeHtml(stay.area)} <i>·</i> ${escapeHtml(hotel.type)}</span><strong>${escapeHtml(hotel.name)}</strong><span class="hotel-poster-role">${escapeHtml(hotel.role)}</span></div>
            <div class="hotel-slide-copy">
              <div class="hotel-option-top"><span class="hotel-type ${hotel.type === "Bonvoy" ? "bonvoy" : "independent"}">${escapeHtml(hotel.type)}</span><span class="hotel-tier tier-${escapeHtml(tier)}">${escapeHtml(TIER_LABELS[tier])}</span>${hotel.decided ? `<span class="hotel-tier tier-decided">Chosen with Triniti</span>` : ""}<span class="hotel-role">${escapeHtml(hotel.role)}</span></div>
              <h4>${escapeHtml(hotel.name)}</h4>
              <p class="hotel-overview">${escapeHtml(hotel.detail)}</p>
              <div class="hotel-comparison"><section><h5>Why choose it</h5><p>${escapeHtml(hotel.why || hotel.detail)}</p></section><section><h5>What to weigh</h5><p>${escapeHtml(hotel.tradeoff || "Compare room, access, breakfast, location, and total price before deciding.")}</p></section></div>
              <p class="hotel-fit"><strong>For your stay:</strong> ${escapeHtml(hotel.guestFit || "Confirm the bed setup, step-free route, breakfast, and transfer details directly with the hotel.")}</p>
              <div class="hotel-actions"><button type="button" class="hotel-details-button" data-hotel-details="${escapeHtml(hotel.id)}" data-stay="${escapeHtml(stay.id)}">More about this hotel</button><a href="${escapeHtml(hotelLink(hotel, stay))}" target="_blank" rel="noreferrer">${hotel.url ? "Explore official site ↗" : "Find the official site ↗"}</a><button type="button" data-hotel-choice="${escapeHtml(hotel.id)}" data-stay="${escapeHtml(stay.id)}" aria-pressed="${selected}" class="hotel-shortlist${selected ? " selected" : ""}">${selected ? "Chosen for this stay ✓" : "Choose this hotel"}</button></div>
            </div>
          </article>
          ${options.length > 1 ? `<div class="hotel-dots" role="group" aria-label="Choose a ${escapeHtml(stay.area)} hotel to compare">${options.map((option, index) => `<button type="button" data-hotel-slide="${index}" data-stay="${escapeHtml(stay.id)}" aria-label="Show ${escapeHtml(option.name)}" aria-pressed="${activeIndex === index}">${index + 1}</button>`).join("")}</div>` : ""}
        </div>
      </section>`;
  }).join("");
}

function chooseHotel(stayId, hotelId) {
  const stay = data.hotels.find((item) => item.id === stayId);
  if (!stay || !stay.options.some((hotel) => hotel.id === hotelId)) return;
  data.hotelSelections = data.hotelSelections.filter((id) => !stay.options.some((hotel) => hotel.id === id));
  data.hotelSelections.push(hotelId);
  hotelCarouselIndex.set(stayId, Math.max(0, visibleOptions(stay).findIndex((hotel) => hotel.id === hotelId)));
  saveData();
  renderHotels();
}

function openHotelDetails(stayId, hotelId) {
  const stay = data.hotels.find((item) => item.id === stayId);
  const hotel = stay?.options.find((item) => item.id === hotelId);
  if (!stay || !hotel) return;
  document.querySelector("#hotelDialogMeta").textContent = `${stay.area} · ${hotel.type} · ${TIER_LABELS[tierOf(hotel)]} · ${stay.timing}`;
  document.querySelector("#hotelDialogTitle").textContent = hotel.name;
  document.querySelector("#hotelDialogSummary").textContent = hotel.detail;
  document.querySelector("#hotelDialogWhy").textContent = hotel.why || hotel.detail;
  document.querySelector("#hotelDialogTradeoff").textContent = hotel.tradeoff || "Compare room, access, breakfast, location, and total price before deciding.";
  document.querySelector("#hotelDialogFit").textContent = hotel.guestFit || "Confirm the bed setup, step-free route, breakfast, and transfer details directly with the hotel.";
  document.querySelector("#hotelOfficialLink").href = hotelLink(hotel, stay);
  document.querySelector("#hotelOfficialLink").textContent = hotel.url ? "Explore official site ↗" : "Find the official site ↗";
  const chooseButton = document.querySelector("#chooseHotelFromDialog");
  chooseButton.dataset.stay = stayId;
  chooseButton.dataset.hotel = hotelId;
  chooseButton.textContent = data.hotelSelections.includes(hotelId) ? "Chosen for this stay" : "Choose this hotel";
  document.querySelector("#hotelDialog").showModal();
}

function renderConfirmations() {
  document.querySelector("#confirmList").innerHTML = data.confirmations.map((item) => `
    <div class="confirm-row"><label><input type="checkbox" data-confirm="${escapeHtml(item.id)}" ${item.done ? "checked" : ""}><span><strong>${escapeHtml(item.title)}</strong><small>${escapeHtml(item.detail)}</small></span></label></div>`).join("");
  const done = data.confirmations.filter((item) => item.done).length;
  document.querySelector("#confirmCount").textContent = `${done} / ${data.confirmations.length} done`;
  document.querySelector("#scenicConfirmed").checked = data.scenicConfirmed;
}

function renderPrep() {
  document.querySelector("#prepList").innerHTML = data.prep.map((item) => `
    <label class="prep-row${item.checked ? " done" : ""}"><input type="checkbox" data-prep="${escapeHtml(item.id)}" ${item.checked ? "checked" : ""}><span>${escapeHtml(item.label)}</span></label>`).join("");
  const done = data.prep.filter((item) => item.checked).length;
  document.querySelector("#prepCount").textContent = `${done} / ${data.prep.length} done`;
}

function render() {
  renderMap();
  renderDecisions();
  renderLegs();
  renderKnown();
  renderHotels();
  renderWork();
  renderConfirmations();
  renderPrep();
  for (const key of ["alpine", "rhine", "homeward"]) document.querySelector(`#budget${key[0].toUpperCase()}${key.slice(1)}`).value = data.budgets[key] || "";
  document.querySelector("#callNotesInput").value = data.notes || "";
  document.querySelector("#guestName").value = data.clientDraft.name || "";
  document.querySelector("#guestEmail").value = data.clientDraft.email || "";
  document.querySelector("#guestNotes").value = data.clientDraft.notes || "";
  for (const field of ["hotelBed", "vikingBed"]) {
    const choice = [...document.querySelectorAll(`input[name="${field}"]`)].find((input) => input.value === data.clientDraft[field]);
    if (choice) choice.checked = true;
  }
}

function locateStop(stopId, legId) {
  const leg = legId === "extra" ? { id: "extra", stops: data.extraStops } : data.legs.find((item) => item.id === legId);
  const stop = leg?.stops.find((item) => item.id === stopId);
  return leg && stop ? { leg, stop, list: leg.stops, index: leg.stops.indexOf(stop) } : null;
}

function openStopDialog(stopId = "", legId = "switzerland") {
  const found = stopId ? locateStop(stopId, legId) : null;
  document.querySelector("#dialogTitle").textContent = found ? "Edit a stop" : "Add a stop";
  document.querySelector("#stopId").value = stopId;
  document.querySelector("#stopName").value = found?.stop.name || "";
  document.querySelector("#stopDetail").value = found?.stop.detail || "";
  document.querySelector("#stopLeg").value = legId === "extra" ? "switzerland" : legId;
  document.querySelector("#deleteStop").hidden = !found;
  document.querySelector("#stopDialog").showModal();
  document.querySelector("#stopName").focus();
}

function makeId() {
  return `stop-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

document.querySelector("#editToggle").addEventListener("click", (event) => {
  if (!advisorMode) return;
  editMode = !editMode;
  document.body.classList.toggle("edit-mode", editMode);
  event.currentTarget.setAttribute("aria-pressed", String(editMode));
  event.currentTarget.textContent = editMode ? "Done editing" : "Advisor edit";
  showToast(editMode ? "Edit mode is on. Add, move, or update stops." : "Changes saved in this browser.");
});

document.querySelector("#decisionGrid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-decision]");
  if (!button) return;
  const decision = data.decisions.find((item) => item.id === button.dataset.decision);
  if (decision) decision.selected = decision.selected === button.dataset.option ? "" : button.dataset.option;
  saveData();
  renderDecisions();
});

document.querySelector("#hotelGrid").addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-hotel-details]");
  if (detailsButton) return openHotelDetails(detailsButton.dataset.stay, detailsButton.dataset.hotelDetails);
  const choiceButton = event.target.closest("[data-hotel-choice]");
  if (choiceButton) return chooseHotel(choiceButton.dataset.stay, choiceButton.dataset.hotelChoice);
  const slideButton = event.target.closest("[data-hotel-slide]");
  if (slideButton) {
    hotelCarouselIndex.set(slideButton.dataset.stay, Number(slideButton.dataset.hotelSlide));
    return renderHotels();
  }
  const stepButton = event.target.closest("[data-hotel-step]");
  if (stepButton) {
    const stay = data.hotels.find((item) => item.id === stepButton.dataset.stay);
    if (!stay) return;
    const options = visibleOptions(stay);
    const currentIndex = hotelCarouselIndex.get(stay.id) ?? Math.max(0, options.findIndex((hotel) => data.hotelSelections.includes(hotel.id)));
    hotelCarouselIndex.set(stay.id, Math.max(0, Math.min(currentIndex + Number(stepButton.dataset.hotelStep), options.length - 1)));
    renderHotels();
  }
});

const tierFilter = document.querySelector("#tierFilter");
if (tierFilter) tierFilter.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tier-filter]");
  if (!button) return;
  hotelTierFilter = button.dataset.tierFilter;
  hotelCarouselIndex.clear();
  tierFilter.querySelectorAll("[data-tier-filter]").forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
  renderHotels();
});

document.querySelector("#closeHotelDialog").addEventListener("click", () => document.querySelector("#hotelDialog").close());
document.querySelector("#hotelDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#chooseHotelFromDialog").addEventListener("click", (event) => {
  chooseHotel(event.currentTarget.dataset.stay, event.currentTarget.dataset.hotel);
  document.querySelector("#hotelDialog").close();
});

document.querySelector("#guestSubmission").addEventListener("input", (event) => {
  if (event.target.name === "name") data.clientDraft.name = event.target.value;
  if (event.target.name === "email") data.clientDraft.email = event.target.value;
  if (event.target.name === "notes") data.clientDraft.notes = event.target.value;
  saveData();
});
document.querySelector("#guestSubmission").addEventListener("change", (event) => {
  if (["hotelBed", "vikingBed"].includes(event.target.name)) {
    data.clientDraft[event.target.name] = event.target.value;
    saveData();
  }
});
document.querySelector("#guestSubmission").addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedDecisions = data.decisions.filter((decision) => decision.status !== "decided").map((decision) => `${decision.number} ${decision.title} (${decision.when || ""}): ${decision.selected || "No selection yet"}`).join("\n");
  const hotelChoices = data.hotels.map((stay) => {
    const selected = stay.options.find((hotel) => data.hotelSelections.includes(hotel.id));
    return `${stay.area}: ${selected?.name || "No selection yet"}`;
  });
  const body = [
    `Journey Roadmap update for ${data.clientDraft.name}`,
    "Booking #7723079 · Lontz & Coleman",
    "",
    "DECISIONS",
    selectedDecisions,
    `Hotel room preference: ${data.clientDraft.hotelBed || "Not specified"}`,
    `Viking stateroom preference: ${data.clientDraft.vikingBed || "Not specified"} (queen or split twins)`,
    "",
    "HOTEL PICKS BY STAY",
    hotelChoices.join("\n"),
    "",
    "NOTES",
    data.clientDraft.notes || "No additional notes",
    "",
    "Please review these choices and update the master roadmap."
  ].join("\n");
  const subject = `Journey choices · Lontz & Coleman · ${data.clientDraft.name}`;
  const email = data.clientDraft.email.trim();
  const mailto = `mailto:${ADVISOR_EMAIL}?subject=${encodeURIComponent(subject)}${email ? `&cc=${encodeURIComponent(email)}` : ""}&body=${encodeURIComponent(body)}`;
  const blob = new Blob([body], { type: "text/plain;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(blob);
  const downloadLink = document.querySelector("#downloadRequest");
  downloadLink.href = downloadUrl;
  downloadLink.download = "lontz-coleman-journey-update.txt";
  downloadLink.hidden = false;
  document.querySelector("#submissionStatus").textContent = "Email draft prepared. Review the choices and press Send. If no email app opens, download the request below.";
  window.location.href = mailto;
});

document.querySelector("#journeyRail").addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const found = locateStop(button.dataset.stop, button.dataset.leg);
  if (!found) return;
  if (button.dataset.action === "edit") openStopDialog(button.dataset.stop, button.dataset.leg);
  if (["up", "down"].includes(button.dataset.action)) {
    const direction = button.dataset.action === "up" ? -1 : 1;
    const nextIndex = found.index + direction;
    if (nextIndex < 0 || nextIndex >= found.list.length) return;
    [found.list[found.index], found.list[nextIndex]] = [found.list[nextIndex], found.list[found.index]];
    saveData();
    renderLegs();
  }
});

document.querySelector("#addStopTop").addEventListener("click", () => openStopDialog());
document.querySelector("#stopDialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
document.querySelector("#closeDialog").addEventListener("click", () => document.querySelector("#stopDialog").close());
document.querySelector("#stopForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const stopId = document.querySelector("#stopId").value;
  const legId = document.querySelector("#stopLeg").value;
  const name = document.querySelector("#stopName").value.trim();
  const detail = document.querySelector("#stopDetail").value.trim();
  if (!name) return;
  const targetLeg = data.legs.find((item) => item.id === legId);
  const found = stopId ? locateStop(stopId, data.legs.some((item) => item.stops.some((stop) => stop.id === stopId)) ? legId : "extra") : null;
  if (found) {
    found.stop.name = name;
    found.stop.detail = detail;
    if (found.leg.id !== legId) {
      found.list.splice(found.index, 1);
      targetLeg.stops.push(found.stop);
    }
  } else {
    targetLeg.stops.push({ id: makeId(), name, detail, status: "Planned" });
  }
  saveData();
  renderLegs();
  document.querySelector("#stopDialog").close();
  showToast("Stop saved.");
});

document.querySelector("#deleteStop").addEventListener("click", () => {
  const stopId = document.querySelector("#stopId").value;
  const inMainLeg = data.legs.find((leg) => leg.stops.some((stop) => stop.id === stopId));
  const found = locateStop(stopId, inMainLeg?.id || "extra");
  if (found && window.confirm(`Remove ${found.stop.name} from the roadmap?`)) {
    found.list.splice(found.index, 1);
    saveData();
    renderLegs();
    document.querySelector("#stopDialog").close();
    showToast("Stop removed.");
  }
});

document.querySelector("#confirmList").addEventListener("change", (event) => {
  const item = data.confirmations.find((confirmation) => confirmation.id === event.target.dataset.confirm);
  if (!item) return;
  item.done = event.target.checked;
  saveData();
  renderConfirmations();
});
document.querySelector("#scenicConfirmed").addEventListener("change", (event) => {
  data.scenicConfirmed = event.target.checked;
  saveData();
});
document.querySelector("#prepList").addEventListener("change", (event) => {
  const item = data.prep.find((task) => task.id === event.target.dataset.prep);
  if (!item) return;
  item.checked = event.target.checked;
  saveData();
  renderPrep();
});
for (const key of ["alpine", "rhine", "homeward"]) {
  const input = document.querySelector(`#budget${key[0].toUpperCase()}${key.slice(1)}`);
  input.addEventListener("input", () => {
    data.budgets[key] = input.value;
    saveData();
  });
}
document.querySelector("#callNotesInput").addEventListener("input", (event) => {
  data.notes = event.target.value;
  document.querySelector("#noteSaveLabel").textContent = "Saving…";
  saveData();
});

document.querySelector("#exportData").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "lontz-coleman-journey-roadmap.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Roadmap exported. Import this file to carry changes forward.");
});
document.querySelector("#importDataButton").addEventListener("click", () => document.querySelector("#importData").click());
document.querySelector("#importData").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    data = mergeData(JSON.parse(await file.text()));
    saveData();
    render();
    showToast("Roadmap changes imported.");
  } catch (error) {
    showToast("That file could not be read as a roadmap export.");
  }
  event.target.value = "";
});

render();

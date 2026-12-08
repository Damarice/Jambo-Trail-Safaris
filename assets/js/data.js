/* ==========================================================================
   Jambo Trail Safaris - site content
   ==========================================================================

   Single source of truth for everything the site displays. Nothing here is
   markup; the renderer in render.js turns these records into the template's
   cards. Edit content in this file only.

   This stands in for the database until the admin panel lands. The shape of
   each record is the shape a Firestore document should have, so the swap is
   a change of source and not a change of data:

       JTS.source = function () {
         return firebase.firestore().collection('packages').get()
                  .then(toRecords);
       };

   See the "Loading" note at the foot of this file for how to wire that up
   without the sliders initialising against an empty page.

   Prices are stored as numbers, durations as day counts. Anything the page
   shows as text - "KSh 42,500", "3 Days - 2 Nights", "18% off" - is derived
   at render time, so a package cannot show one duration on the packages page
   and a different one on the home page.
   ========================================================================== */

(function (window) {
  "use strict";

  /* ------------------------------------------------------------------
     Company
     From the corporate profile (assets/docs/Jambo Trail Safari-
     Corporate Profile.pdf).
     ------------------------------------------------------------------ */

  var site = {
    name: "Jambo Trail Safaris Limited",
    shortName: "Jambo Trail Safaris",
    tagline: "Journey Into the Wild",
    strapline: "Unforgettable Trails, Timeless Memories",
    phone: "+254 711 163 396",
    phoneHref: "tel:+254711163396",
    whatsapp: "+254711163396",
    email: "info@jambotrailsafaris.com",
    website: "www.jambotrailsafaris.com",
    address: {
      building: "Applewood",
      street: "Ngong Road",
      landmark: "",
      city: "Nairobi",
      country: "Kenya"
    },
    intro:
      "Jambo Trail Safaris Limited is a tours and travel consultancy company " +
      "offering customized travel solutions across Kenya and East Africa. We " +
      "specialize in delivering seamless and memorable travel experiences for " +
      "both corporate and individual clients, with a strong focus on " +
      "international travelers.",
    vision:
      "To be a leading and globally recognized provider of authentic African travel.",
    mission:
      "To deliver reliable, customer-focused, and innovative travel solutions " +
      "that exceed client expectations.",
    social: [
      { network: "facebook", icon: "fa-brands fa-facebook-f", url: "#" },
      { network: "twitter", icon: "fa-brands fa-x-twitter", url: "#" },
      { network: "instagram", icon: "fa-brands fa-instagram", url: "#" },
      { network: "linkedin", icon: "fa-brands fa-linkedin-in", url: "#" }
    ]
  };

  /* addressLine and map are derived in JTS.derive() below, so that records
     loaded from Firestore get them too. */

  /* ------------------------------------------------------------------
     Core business
     The six lines from the corporate profile, plus work permit and visa
     applications.
     ------------------------------------------------------------------ */

  var services = [
    {
      id: "safari-tour-planning",
      title: "Safari & Tour Planning",
      summary:
        "Tailor-made safari experiences including wildlife tours, game drives " +
        "and beach holidays.",
      icon: "fa-solid fa-binoculars",
      link: "/tours"
    },
    {
      id: "corporate-travel",
      title: "Corporate Travel Services",
      summary: "Travel planning and coordination for corporate clients.",
      icon: "fa-solid fa-briefcase",
      link: "/contact"
    },
    {
      id: "accommodation",
      title: "Accommodation & Bookings",
      summary: "Hotel and lodge reservations through trusted partners.",
      icon: "fa-solid fa-bed",
      link: "/contact"
    },
    {
      id: "travel-consultancy",
      title: "Travel Consultancy",
      summary: "Professional guidance in planning itineraries.",
      icon: "fa-solid fa-map-location-dot",
      link: "/contact"
    },
    {
      id: "cultural-adventure",
      title: "Cultural & Adventure Tours",
      summary: "Cultural experiences and adventure activities.",
      icon: "fa-solid fa-drum",
      link: "/activities"
    },
    {
      id: "travel-support",
      title: "Travel Support Services",
      summary: "Visa advisory and travel documentation assistance.",
      icon: "fa-solid fa-passport",
      link: "/contact"
    },
    {
      id: "work-permit-visa",
      title: "Work Permit & Visa Applications",
      summary:
        "End-to-end handling of work permit and visa applications, from " +
        "assembling supporting documents to lodging and following up the file.",
      icon: "fa-solid fa-file-signature",
      link: "/contact"
    }
  ];

  /* Competitive advantage, from the corporate profile. The ids are what the
     Firestore documents are named, so they have to be here even though
     nothing on the page reads them. */
  var advantages = [
    { id: "customized-solutions", title: "Customized travel solutions", icon: "fa-solid fa-sliders" },
    { id: "competitive-pricing", title: "Competitive pricing", icon: "fa-solid fa-tags" },
    { id: "destination-knowledge", title: "In-depth destination knowledge", icon: "fa-solid fa-map" },
    { id: "industry-partnerships", title: "Strong industry partnerships", icon: "fa-solid fa-handshake" },
    { id: "reliable-service", title: "Professional and reliable service", icon: "fa-solid fa-shield-check" }
  ];

  /* ------------------------------------------------------------------
     Leadership and team
     Photos supplied by the client in assets/img/team/.
     ------------------------------------------------------------------ */

  var team = [
    {
      id: "denis-omondi-odares",
      name: "Denis Omondi Odares",
      role: "Managing Director",
      bio:
        "Provides overall strategic direction, oversees operations and drives " +
        "business growth.",
      image: "assets/img/team/denis-omondi-odares.jpeg",
      alt: "Denis Omondi Odares, Managing Director"
    },
    {
      id: "wendy-obuya",
      name: "Wendy Obuya",
      role: "Director, Marketing",
      bio:
        "Leads marketing strategy, brand positioning and client engagement.",
      image: "assets/img/team/wendy-abuya.jpeg",
      alt: "Wendy Obuya, Director of Marketing"
    },
    {
      id: "liz-juma",
      name: "Liz Juma",
      role: "Operations & Safari Consultant",
      bio:
        "Plans itineraries end to end and coordinates the driver-guides, " +
        "camps and lodges behind every departure.",
      image: "assets/img/team/liz-juma.jpeg",
      alt: "Liz Juma, Operations and Safari Consultant"
    }
  ];

  /* ------------------------------------------------------------------
     Destinations
     `featured` selects the four that appear on the home page.

     `mapQuery` is what the embedded map drops its pin on, so a page about
     Watamu shows Watamu and not the Mara. `detail` drives the destination
     page the cards link to; its shape matches a package's `detail` minus
     the itinerary and costing, which belong to a trip rather than a place.

     The write-ups below were drafted from public information about each
     park and should be read through by the office before launch - the
     seasons and access notes are the parts most worth a second pair of
     eyes.
     ------------------------------------------------------------------ */

  var destinations = [
    {
      id: "maasai-mara", name: "Maasai Mara", region: "Narok",
      strapline: "The Great Migration", featured: true,
      fromPriceKes: 42500, durationText: '3 days',
      url: '/destination-details?destination=maasai-mara',
      image: "assets/img/jts/wildebeest-migration.jpg",
      alt: "Wildebeest on the Maasai Mara",
      mapQuery: "Maasai Mara National Reserve, Kenya", mapZoom: 9,
      detail: {
        heroTitle: "Maasai Mara",
        facts: [
          { label: "Best Season", value: "Jul, Aug, Sep & Oct" },
          { label: "Getting there", value: "5-6 hrs by road from Nairobi" },
          { label: "Park Size", value: "1,510 sq km" },
          { label: "Known for", value: "Great Migration, big cats" },
          { label: "Park Altitude", value: "1,500 - 2,180 metres" },
          { label: "Main Gates", value: "Sekenani, Talek, Oloololo" }
        ],
        overview: {
          paragraphs: [
            "The Maasai Mara National Reserve sits in the south-west of Kenya, " +
            "running up against the Serengeti across the Tanzanian border. Its " +
            "1,510 square kilometres of open plain, riverine forest and rolling " +
            "grassland hold one of the densest concentrations of game in Africa, " +
            "and they hold it all year rather than only in season.",
            "Between July and October the reserve takes on the wildebeest, zebra " +
            "and antelope of the Great Migration, and the Mara River crossings " +
            "draw visitors from all over the world. Outside those months the Mara " +
            "is quieter and cheaper, and the resident lion, leopard, cheetah, " +
            "elephant and buffalo are no harder to find.",
            "Most journeys from Nairobi take around five to six hours by road, " +
            "so a three-day visit allows time for the drive and at least two " +
            "game-drive days. Early mornings and late afternoons are rewarding " +
            "times to be out, but wildlife sightings are never guaranteed; guides " +
            "use recent reports to decide where to look.",
            "Places to stay range from full-service lodges to smaller tented " +
            "camps inside the reserve and in neighbouring conservancies. Staying " +
            "near the river can suit migration-focused trips, while conservancies " +
            "often offer a quieter experience and activities such as guided walks " +
            "or night drives where local rules allow them."
          ],
          highlights: [
            "River crossings on the Mara River, July to October",
            "Lion, leopard, cheetah, elephant and buffalo in one reserve",
            "Hot-air balloon safaris at first light",
            "Maasai village visits in the surrounding conservancies"
          ]
        },
        faqs: [
          {
            question: "How many days should I spend in the Mara?",
            answer:
              "Two full days in the reserve is the sensible minimum, which makes " +
              "a three-day trip by road. One quiet morning should not be able to " +
              "cost you the whole safari."
          },
          {
            question: "Should I stay in the reserve or a conservancy?",
            answer:
              "The reserve puts you closest to the river crossings. The " +
              "surrounding conservancies cap visitor numbers and allow night " +
              "drives and walking safaris, so they are quieter but cost more."
          }
        ]
      }
    },
    {
      id: "amboseli", name: "Amboseli", region: "Kajiado",
      strapline: "Elephants & Kilimanjaro", featured: true,
      fromPriceKes: 49000, durationText: '4 days',
      url: '/destination-details?destination=amboseli',
      image: "assets/img/jts/acacia-park.jpg",
      alt: "Acacia country in Amboseli",
      mapQuery: "Amboseli National Park, Kenya", mapZoom: 10,
      detail: {
        heroTitle: "Amboseli",
        facts: [
          { label: "Best Season", value: "Jun - Oct, Jan & Feb" },
          { label: "Getting there", value: "4 hrs by road from Nairobi" },
          { label: "Park Size", value: "392 sq km" },
          { label: "Known for", value: "Big elephant herds" },
          { label: "Backdrop", value: "Mount Kilimanjaro" },
          { label: "Terrain", value: "Dry lake bed and swamps" }
        ],
        overview: {
          paragraphs: [
            "Amboseli lies on the Kenyan side of the border directly beneath " +
            "Kilimanjaro, and on a clear morning the mountain fills the whole " +
            "southern horizon. It is a small park by Kenyan standards at 392 " +
            "square kilometres, which makes the game easy to find in a short stay.",
            "Meltwater from Kilimanjaro feeds swamps in the middle of an " +
            "otherwise dry lake bed, and those swamps hold the elephants Amboseli " +
            "is known for - some of the largest and most studied herds in Africa. " +
            "The open ground means very little is hidden from view.",
            "The mountain is often clearest around sunrise, before clouds gather " +
            "over the summit. Observation Hill gives visitors a broad view across " +
            "the basin, while the park's tracks pass between open plains, seasonal " +
            "lake bed and permanent swamps. The scenery changes noticeably between " +
            "the dry country and the green wetlands.",
            "A two- or three-night stay leaves room for more than one game drive " +
            "and avoids turning the visit into a rushed stop. Camps and lodges sit " +
            "both inside and outside the park, so check gate access when choosing " +
            "where to stay. Amboseli also combines naturally with Tsavo for a " +
            "longer southern Kenya safari."
          ],
          highlights: [
            "Large elephant herds against the Kilimanjaro backdrop",
            "Observation Hill for a view over the whole basin",
            "Swamps that hold game through the dry months",
            "Short enough drive from Nairobi for a two-night trip"
          ]
        },
        faqs: [
          {
            question: "When can I actually see Kilimanjaro?",
            answer:
              "Early morning and late afternoon give the best chance. The " +
              "mountain clouds over through the middle of the day for most of the " +
              "year, and it is clearest between June and October."
          },
          {
            question: "Is Amboseli good for a first safari?",
            answer:
              "Yes. It is close to Nairobi, the park is compact and the open " +
              "terrain means you see a lot in a short visit."
          }
        ]
      }
    },
    {
      id: "diani-beach", name: "Diani Beach", region: "Kwale",
      strapline: "White sand & reef", featured: true,
      fromPriceKes: 28900, durationText: '3 days',
      url: '/destination-details?destination=diani-beach',
      image: "assets/img/jts/sea-cliff.jpg",
      alt: "The Diani coast",
      mapQuery: "Diani Beach, Kwale County, Kenya", mapZoom: 12,
      detail: {
        heroTitle: "Diani Beach",
        facts: [
          { label: "Best Season", value: "Dec - Mar, Jul - Oct" },
          { label: "Getting there", value: "1 hr flight or 8 hrs by road" },
          { label: "Nearest airstrip", value: "Ukunda (Diani)" },
          { label: "Known for", value: "White sand and reef" },
          { label: "Beach length", value: "About 17 km" },
          { label: "Nearby", value: "Shimba Hills, Wasini Island" }
        ],
        overview: {
          paragraphs: [
            "Diani runs for roughly seventeen kilometres of white sand south of " +
            "Mombasa, protected by an offshore reef that keeps the water flat and " +
            "clear. It has the widest choice of hotels on the Kenyan coast, from " +
            "small guest houses to full resorts, which is why it is usually the " +
            "first coast trip we recommend.",
            "The reef makes for easy snorkelling and diving, and the steady " +
            "afternoon wind has made Diani one of the better kitesurfing spots in " +
            "the region. Colobus monkeys live in the coastal forest behind the " +
            "beach, and Shimba Hills National Reserve is close enough for a day trip.",
            "The reef and tides shape the day's activities. Swimming and boat " +
            "trips can be better at different points in the tide, so ask a local " +
            "operator about conditions before setting out. Visitors can choose " +
            "between relaxed beach time, snorkelling, diving, kite sports and " +
            "short excursions inland.",
            "Diani has accommodation for a range of budgets, from small guest " +
            "houses to larger beach resorts, with restaurants and services along " +
            "the coast. Three or four nights makes a restful beach stay; travellers " +
            "with more time often pair it with a wildlife safari or a visit to " +
            "Mombasa's historic Old Town."
          ],
          highlights: [
            "Reef-protected swimming and snorkelling",
            "Kitesurfing through the windy months",
            "Colobus monkeys in the coastal forest",
            "Day trips to Wasini Island and Shimba Hills"
          ]
        },
        faqs: [
          {
            question: "Fly or drive from Nairobi?",
            answer:
              "Flying to Ukunda takes about an hour and costs more. The road trip " +
              "runs eight hours or so and is cheaper, which is what our Diani " +
              "package is built around."
          },
          {
            question: "Can I combine Diani with a safari?",
            answer:
              "Yes, and most people do. A Mara or Tsavo safari followed by three " +
              "or four nights at the coast is the most common shape of trip we plan."
          }
        ]
      }
    },
    {
      id: "samburu", name: "Samburu", region: "Isiolo",
      strapline: "The Special Five", featured: true,
      fromPriceKes: 38000, durationText: '3 days',
      url: '/destination-details?destination=samburu',
      image: "assets/img/jts/Samburu_National_Reserve_Kenya.jpg",
      alt: "Camel country in Samburu",
      mapQuery: "Samburu National Reserve, Kenya", mapZoom: 10,
      detail: {
        heroTitle: "Samburu",
        facts: [
          { label: "Best Season", value: "Jun - Oct, Dec - Mar" },
          { label: "Getting there", value: "6 hrs by road from Nairobi" },
          { label: "Park Size", value: "165 sq km" },
          { label: "Known for", value: "The Samburu Special Five" },
          { label: "Lifeline", value: "Ewaso Ng'iro river" },
          { label: "Terrain", value: "Semi-arid scrub and doum palm" }
        ],
        overview: {
          paragraphs: [
            "Samburu National Reserve sits north of Mount Kenya in dry, broken " +
            "country along the Ewaso Ng'iro river. The river is what makes the " +
            "reserve work: it draws game out of the surrounding scrub and keeps " +
            "a band of doum palm and riverine forest green through the dry season.",
            "The draw here is the species you do not see further south. The " +
            "Samburu Special Five - Grevy's zebra, reticulated giraffe, Beisa " +
            "oryx, gerenuk and Somali ostrich - are all northern specialists, and " +
            "Samburu is the most reliable place in Kenya to find them together.",
            "Game viewing centres on the river and the open ground nearby, where " +
            "animals come to drink and feed. The dry-country scenery, doum palms " +
            "and rocky hills give the reserve a very different feel from the " +
            "southern savannah parks. Birdlife is also rich, with many species " +
            "adapted to the northern landscape.",
            "A three-day trip gives time for several drives without spending the " +
            "whole visit on the road. Samburu can be reached overland from Nairobi " +
            "or by a scheduled flight to a local airstrip. Some itineraries include " +
            "the neighbouring reserves of Buffalo Springs and Shaba, creating a " +
            "broader northern circuit."
          ],
          highlights: [
            "Grevy's zebra and reticulated giraffe",
            "Gerenuk browsing upright on their hind legs",
            "Elephant and big cats along the Ewaso Ng'iro",
            "Samburu cultural visits in the surrounding group ranches"
          ]
        },
        faqs: [
          {
            question: "What are the Samburu Special Five?",
            answer:
              "Grevy's zebra, reticulated giraffe, Beisa oryx, gerenuk and Somali " +
              "ostrich. All five are northern dry-country species you will not " +
              "find in the Mara."
          },
          {
            question: "Is the drive north difficult?",
            answer:
              "No. The road is tarmac most of the way and the drive takes about " +
              "six hours from Nairobi. Flying into Samburu airstrip is an option " +
              "if you would rather not spend the day on the road."
          }
        ]
      }
    },
    {
      id: "lake-nakuru", name: "Lake Nakuru", region: "Nakuru",
      strapline: "Flamingos & rhino",
      fromPriceKes: 25000, durationText: '2–3 days',
      url: '/destination-details?destination=lake-nakuru',
      image: "assets/img/jts/rhino-scenery-tree-tsavo-west-national-park.jpg",
      alt: "Grassland at Lake Nakuru",
      mapQuery: "Lake Nakuru National Park, Kenya", mapZoom: 11,
      detail: {
        heroTitle: "Lake Nakuru",
        facts: [
          { label: "Best Season", value: "Year round" },
          { label: "Getting there", value: "2.5 hrs by road from Nairobi" },
          { label: "Park Size", value: "188 sq km" },
          { label: "Known for", value: "Rhino and flamingos" },
          { label: "Lake type", value: "Alkaline soda lake" },
          { label: "Terrain", value: "Lake shore, acacia and yellow fever trees" }
        ],
        overview: {
          paragraphs: [
            "Lake Nakuru National Park is built around a shallow alkaline lake in " +
            "the floor of the Rift Valley, fenced and patrolled as one of Kenya's " +
            "main rhino sanctuaries. Both black and white rhino are here in good " +
            "numbers, which makes it one of the easier places in the country to " +
            "see them.",
            "The lake was once famous for flamingos in their hundreds of " +
            "thousands. Water levels have risen over the past decade and many of " +
            "the birds have moved to other soda lakes, so flamingo numbers now " +
            "vary from year to year. The park's Rothschild's giraffe, buffalo, " +
            "lion and leopard do not.",
            "The compact park is well suited to game drives between the lakeshore, " +
            "woodland and open grassland. The changing habitats support a wide " +
            "range of birds, while viewpoints above the lake offer a chance to " +
            "take in the Rift Valley scenery. Wildlife sightings vary, so allow " +
            "time for more than a quick drive through.",
            "Lake Nakuru is an easy addition to a road itinerary from Nairobi and " +
            "works well as a one- or two-night stop between Lake Naivasha and the " +
            "Maasai Mara. Staying nearby makes it possible to enter early and " +
            "spend a full day in the park rather than rushing back to the city."
          ],
          highlights: [
            "Black and white rhino in a protected sanctuary",
            "Rothschild's giraffe, found in few other parks",
            "Baboon Cliff and Out of Africa viewpoints",
            "Close enough to Nairobi for a one-night trip"
          ]
        },
        faqs: [
          {
            question: "Will I see the flamingos?",
            answer:
              "It depends on the year. Rising water has pushed many of the birds " +
              "to Lake Bogoria and Lake Elementaita, so we would rather you came " +
              "for the rhino and treated flamingos as a bonus."
          }
        ]
      }
    },
    {
      id: "tsavo", name: "Tsavo", region: "Taita-Taveta",
      strapline: "Red elephants",
      fromPriceKes: 35000, durationText: '3–4 days',
      url: '/destination-details?destination=tsavo',
      image: "assets/img/jts/T-East.jpg",
      alt: "Arid country in Tsavo",
      mapQuery: "Tsavo East National Park, Kenya", mapZoom: 9,
      detail: {
        heroTitle: "Tsavo",
        facts: [
          { label: "Best Season", value: "Jun - Oct, Jan & Feb" },
          { label: "Getting there", value: "4-6 hrs by road from Nairobi" },
          { label: "Park Size", value: "About 22,000 sq km" },
          { label: "Known for", value: "Red elephants and space" },
          { label: "Split into", value: "Tsavo East and Tsavo West" },
          { label: "Landmarks", value: "Mzima Springs, Lugard Falls" }
        ],
        overview: {
          paragraphs: [
            "Tsavo East and Tsavo West together make up the largest protected " +
            "area in Kenya, covering roughly 22,000 square kilometres either side " +
            "of the Nairobi-Mombasa road. The scale is the point: you can drive " +
            "for an hour here without meeting another vehicle.",
            "Tsavo's elephants take their colour from the red volcanic dust they " +
            "throw over themselves, which is where the red elephants come from. " +
            "Tsavo East is flatter and drier, with the Yatta Plateau and Lugard " +
            "Falls; Tsavo West is hillier and greener, with Mzima Springs and its " +
            "underwater hippo viewing chamber.",
            "Because the protected area is so large, the best route depends on " +
            "which side you want to explore and where you are travelling from. " +
            "East offers broad open country and long views; West adds volcanic " +
            "landscapes, springs and thicker vegetation. Lodges are spread across " +
            "both parks, so distances between activities can be significant.",
            "Give Tsavo at least two nights if you want time for game drives and " +
            "a visit to one of its landmarks. It also makes a practical link " +
            "between Nairobi and the coast, or can be paired with Amboseli for a " +
            "longer southern circuit. Your route and accommodation location matter " +
            "more here than in a compact park."
          ],
          highlights: [
            "Red-dusted elephant herds",
            "Mzima Springs and the underwater viewing chamber",
            "Lugard Falls on the Galana river",
            "An easy stop between Nairobi and the coast"
          ]
        },
        faqs: [
          {
            question: "Tsavo East or Tsavo West?",
            answer:
              "East is flatter, drier and better for open plains game. West is " +
              "greener and more scenic with Mzima Springs and the volcanic hills. " +
              "Our four-day Amboseli trip takes in Tsavo West."
          }
        ]
      }
    },
    {
      id: "lamu-island", name: "Lamu Island", region: "Lamu",
      strapline: "Swahili heritage",
      fromPriceKes: 45000, durationText: '3–5 days',
      url: '/destination-details?destination=lamu-island',
      image: "assets/img/jts/camel-caravan.jpg",
      alt: "The coast at Lamu",
      mapQuery: "Lamu Old Town, Lamu Island, Kenya", mapZoom: 12,
      detail: {
        heroTitle: "Lamu Island",
        facts: [
          { label: "Best Season", value: "Dec - Mar, Jul - Oct" },
          { label: "Getting there", value: "Fly to Manda, then boat" },
          { label: "Known for", value: "Swahili old town" },
          { label: "Status", value: "UNESCO World Heritage Site" },
          { label: "Transport", value: "Dhow and donkey, almost no cars" },
          { label: "Beach", value: "Shela, 12 km of sand" }
        ],
        overview: {
          paragraphs: [
            "Lamu Old Town is the oldest continuously inhabited Swahili " +
            "settlement in East Africa and a UNESCO World Heritage Site. Coral " +
            "stone houses, carved doors and narrow lanes run back from the " +
            "waterfront, and there are almost no cars on the island - people move " +
            "by dhow and by donkey.",
            "Shela, a short walk or boat ride from the town, has twelve " +
            "kilometres of open beach and most of the island's guest houses. Lamu " +
            "is a slower trip than Diani or Watamu and it suits travellers who " +
            "want the culture as much as the sand.",
            "The old town is best explored on foot through its narrow lanes, " +
            "waterfront and small courtyards. A dhow trip offers a different view " +
            "of the channel and nearby islands, while Shela is the place for long " +
            "beach walks and open sea. The pace is unhurried, with the day often " +
            "built around the tide, meals and time on the water.",
            "Visitors usually fly to Manda Island and continue by boat, then rely " +
            "on walking and local boats rather than cars. Give the island several " +
            "nights to enjoy both the heritage and the coast. Lamu has a strong " +
            "Swahili and Muslim culture; dressing respectfully in town and asking " +
            "before photographing people helps make visits considerate."
          ],
          highlights: [
            "Lamu Old Town, a UNESCO World Heritage Site",
            "Sunset dhow sailing in the channel",
            "Twelve kilometres of empty beach at Shela",
            "Swahili architecture, food and carved doors"
          ]
        },
        faqs: [
          {
            question: "How do I get to Lamu?",
            answer:
              "Fly to Manda Island from Nairobi or Mombasa, then take a short " +
              "boat across the channel to Lamu town or Shela. There is no road " +
              "access to the island itself."
          }
        ]
      }
    },
    {
      id: "mount-kenya", name: "Mount Kenya", region: "Nyeri",
      strapline: "Trekking & peaks",
      fromPriceKes: 32000, durationText: '4–5 days',
      url: '/destination-details?destination=mount-kenya',
      image: "assets/img/jts/acacia-park.jpg",
      alt: "Mount Kenya",
      mapQuery: "Mount Kenya National Park, Kenya", mapZoom: 10,
      detail: {
        heroTitle: "Mount Kenya",
        facts: [
          { label: "Best Season", value: "Jan - Mar, Jun - Oct" },
          { label: "Getting there", value: "3 hrs by road from Nairobi" },
          { label: "Highest point", value: "Batian, 5,199 metres" },
          { label: "Trekking peak", value: "Point Lenana, 4,985 metres" },
          { label: "Main routes", value: "Sirimon, Chogoria, Naro Moru" },
          { label: "Typical trek", value: "4 - 5 days" }
        ],
        overview: {
          paragraphs: [
            "Mount Kenya is the second highest mountain in Africa and the country " +
            "it is named after. Batian, the true summit at 5,199 metres, is a " +
            "technical climb, but Point Lenana at 4,985 metres is a trekking peak " +
            "that fit walkers reach in four to five days.",
            "The routes up pass through bamboo forest, then open moorland full of " +
            "giant lobelia and groundsel, then bare rock and glacier. Sirimon and " +
            "Chogoria are the most scenic and give the best acclimatisation; Naro " +
            "Moru is the fastest and the hardest on the body.",
            "The landscape changes with altitude, from forest and bamboo to " +
            "moorland, rocky ridges and high-altitude lakes. Point Lenana is " +
            "normally reached before sunrise, when clear conditions can reveal " +
            "the surrounding peaks. Weather can shift quickly on the mountain, " +
            "so a flexible itinerary and proper cold-weather layers are important.",
            "Most trekking itineraries take four or five days to build in time " +
            "for acclimatisation. Route choice affects both the scenery and the " +
            "effort involved, and a qualified mountain crew helps with navigation, " +
            "camp logistics and a steady pace. Travellers should plan for the " +
            "altitude as well as the distance, even on the non-technical route."
          ],
          highlights: [
            "Point Lenana at 4,985 metres without technical climbing",
            "Giant lobelia and groundsel on the moorland",
            "Sirimon and Chogoria routes for the best acclimatisation",
            "Equatorial glaciers and tarns near the summit"
          ]
        },
        faqs: [
          {
            question: "Do I need climbing experience?",
            answer:
              "Not for Point Lenana. It is a walk at altitude rather than a climb, " +
              "though you should be in good condition and take the longer routes " +
              "to acclimatise. Batian and Nelion are technical and need a guide " +
              "qualified for them."
          }
        ]
      }
    },
    {
      id: "watamu", name: "Watamu", region: "Kilifi",
      strapline: "Marine park",
      fromPriceKes: 22000, durationText: '3 days',
      url: '/destination-details?destination=watamu',
      image: "assets/img/jts/sea-cliff.jpg",
      alt: "The reef at Watamu",
      mapQuery: "Watamu Marine National Park, Kenya", mapZoom: 12,
      detail: {
        heroTitle: "Watamu",
        facts: [
          { label: "Best Season", value: "Oct - Mar" },
          { label: "Getting there", value: "2 hrs by road from Mombasa" },
          { label: "Known for", value: "Marine park and snorkelling" },
          { label: "Protected since", value: "1968, one of Kenya's first" },
          { label: "Nearby", value: "Mida Creek, Gede Ruins" },
          { label: "Wildlife", value: "Turtles, whale sharks in season" }
        ],
        overview: {
          paragraphs: [
            "Watamu sits north of Mombasa on a stretch of coast protected as one " +
            "of Kenya's first marine national parks. The reef comes close enough " +
            "to shore that you can snorkel good coral straight off the beach, " +
            "which is unusual on this coast and the main reason people come.",
            "It is quieter than Diani and better suited to a second coast trip. " +
            "Mida Creek behind the village is a mangrove system worth a morning " +
            "for the birdlife, and the Gede Ruins - an abandoned Swahili town in " +
            "the forest - are a short drive inland.",
            "Time on the water can include snorkelling, diving and guided trips " +
            "through the marine park. Conditions depend on tide and sea state, " +
            "so arrange activities with a local operator and check what is " +
            "suitable on the day. On shore, Mida Creek's mangroves and the nearby " +
            "Gede Ruins add variety to a beach-focused stay.",
            "Watamu suits visitors looking for a quieter coast break with nature " +
            "close at hand. A few nights allow time for the reef, a creek visit " +
            "and a slow day on the beach without packing every hour. It also " +
            "combines well with Malindi or a short inland safari, depending on " +
            "how much time you have."
          ],
          highlights: [
            "Snorkelling and diving in the marine national park",
            "Turtle nesting beaches and local conservation work",
            "Mida Creek mangroves and boardwalk",
            "The Gede Ruins, a Swahili town lost to the forest"
          ]
        },
        faqs: [
          {
            question: "Diani or Watamu?",
            answer:
              "Diani has more hotels, nightlife and water sports and is the " +
              "easier first trip. Watamu is quieter with better snorkelling off " +
              "the beach. If you have done the coast before, go to Watamu."
          }
        ]
      }
    },
    {
      id: "lake-naivasha", name: "Lake Naivasha", region: "Nakuru",
      strapline: "Boats & Crescent Island",
      fromPriceKes: 16500, durationText: '2 days',
      url: '/destination-details?destination=lake-naivasha',
      image: "assets/img/jts/acacia-park.jpg",
      alt: "Acacia country at Lake Naivasha",
      mapQuery: "Lake Naivasha, Kenya", mapZoom: 11,
      detail: {
        heroTitle: "Lake Naivasha",
        facts: [
          { label: "Best Season", value: "Year round" },
          { label: "Getting there", value: "2 hrs by road from Nairobi" },
          { label: "Lake type", value: "Freshwater Rift Valley lake" },
          { label: "Known for", value: "Hippo and birdlife" },
          { label: "On foot", value: "Crescent Island walking safari" },
          { label: "Nearby", value: "Hell's Gate National Park" }
        ],
        overview: {
          paragraphs: [
            "Naivasha is the freshwater lake of the Kenyan Rift, ringed with " +
            "fever trees and papyrus and full of hippo. A boat ride at either end " +
            "of the day is the standard way to see it, and the birdlife along the " +
            "shore is some of the best within easy reach of Nairobi.",
            "Crescent Island, joined to the shore by a narrow spit, has no " +
            "predators, so you can walk among giraffe, zebra and waterbuck on " +
            "foot. Hell's Gate National Park next door is one of the few Kenyan " +
            "parks you may cycle through, and its gorge walk is the other reason " +
            "people come.",
            "Boat trips are a good way to see hippos and waterbirds, especially " +
            "in the cooler parts of the day. On land, Crescent Island offers a " +
            "guided walking experience among plains animals, while Hell's Gate " +
            "has cycling routes, cliffs and a gorge. These activities make " +
            "Naivasha different from a conventional vehicle-only safari.",
            "The lake is about two hours from Nairobi, making it a popular " +
            "weekend escape and a useful stop on a Rift Valley road trip. Lakeside " +
            "lodges provide easy access to boat operators, and a two-night stay " +
            "can include the lake, Crescent Island and Hell's Gate without " +
            "rushing. It also pairs naturally with nearby Lake Nakuru."
          ],
          highlights: [
            "Boat rides among the hippo and fish eagles",
            "Walking safari on Crescent Island",
            "Cycling through Hell's Gate National Park",
            "The Hell's Gate gorge walk with a local guide"
          ]
        },
        faqs: [
          {
            question: "Can I really walk with the animals?",
            answer:
              "On Crescent Island, yes. There are no large predators there, so " +
              "you walk with a ranger among giraffe, zebra, wildebeest and " +
              "waterbuck. It is the closest most visitors get on foot."
          }
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------
     Packages
     `days` drives both "3 - Days" and "3 Days - 2 Nights"; `was` and
     `price` drive the "% off" badge. Set `was` to null for no discount.
     ------------------------------------------------------------------ */

  var packages = [
    {
      id: "maasai-mara-migration-3d",
      mapQuery: "Maasai Mara National Reserve, Kenya", mapZoom: 9,
      title: "3 Days Maasai Mara Great Migration Safari",
      destinationId: "maasai-mara", location: "Maasai Mara, Narok",
      days: 3, price: 42500, was: 52000, featured: true,
      priceChild: 34000, wasChild: 42000,
      image: "assets/img/jts/wildebeest-migration.jpg",
      alt: "3 Days Maasai Mara Great Migration Safari",
      /* This is the only package with a day-by-day itinerary and inclusion
         list. Other packages use their own overview and FAQs. */
      detail: {
        "heroTitle": "Maasai Mara Safari",
        "facts": [
          {
            "label": "Transportation",
            "value": "4x4 Land Cruiser"
          },
          {
            "label": "Departure from",
            "value": "Nairobi"
          },
          {
            "label": "Group Size",
            "value": "2-6 guests"
          },
          {
            "label": "Accommodation",
            "value": "Mara tented camp"
          },
          {
            "label": "Best Season",
            "value": "Jul, Aug, Sep & Oct"
          },
          {
            "label": "Minimum Age",
            "value": "5 years"
          },
          {
            "label": "Park Altitude",
            "value": "1,900 metres"
          },
          {
            "label": "Tour type",
            "value": "Wildlife, Photography"
          },
          {
            "label": "Maximum Age",
            "value": "80 years"
          }
        ],
        "overview": {
          "paragraphs": [
            "The Maasai Mara National Reserve sits in the south-west of Kenya and covers 1,510 square kilometres of open plain, riverine forest and rolling grassland. It holds an exceptional year-round concentration of game, and between July and October it takes on the wildebeest, zebra and antelope of the Great Migration.",
            "Elephant, buffalo, giraffe, lion and cheetah are common here. Leopards are seen often, black rhino keep to the dense thickets, and the Mara River holds large pods of hippo and very big crocodile. For photographers and birders it is among the best three days in East Africa.",
            "This three-day road safari is designed to give you time in the reserve as well as the journey from Nairobi. The first afternoon and final morning can include game viewing when timing allows, with the full day in between reserved for exploring further afield with your guide.",
            "The Migration is a natural movement, not a scheduled event, so river crossings cannot be promised on a particular date. Your guide follows recent wildlife reports and adjusts the route to conditions. Balloon flights and cultural visits are optional extras; ask us to confirm their availability and cost for your dates."
          ],
          "highlights": [
            "Depart Nairobi by road and enter through Sekenani Gate",
            "Wildebeest river crossings on the Mara River, July to October",
            "Lion, leopard, cheetah, elephant and buffalo in one reserve"
          ]
        },
        "itinerary": [
          {
            "day": "Day 01",
            "title": "Nairobi to the Maasai Mara",
            "body": "Pick-up from your Nairobi hotel or residence at 07:30, then west through the Rift Valley escarpment and Narok, arriving at camp for lunch. An afternoon game drive runs until sunset, dinner and overnight at your Mara camp."
          },
          {
            "day": "Day 02",
            "title": "Full day in the reserve and along the Mara River",
            "body": "A full day in the reserve with a picnic lunch in the bush. Depending on the season your guide will work the Mara River crossing points, the Musiara marsh and the Talek plains. Dinner and overnight at your Mara camp."
          },
          {
            "day": "Day 03",
            "title": "Sunrise game drive and return to Nairobi",
            "body": "An early game drive while the cats are still moving, breakfast back at camp, then depart around 10:00 for the drive back to Nairobi. Drop-off in the city centre or at the airport in the late afternoon."
          }
        ],
        "includes": [
          "Park entry fees for the Maasai Mara National Reserve",
          "Transport in a 4x4 Land Cruiser with a pop-up roof",
          "A professional English-speaking Kenyan driver-guide",
          "Full board accommodation at your Mara tented camp",
          "Bottled drinking water throughout the safari",
          "All government taxes and levies"
        ],
        "excludes": [
          "International and domestic flights",
          "Kenyan visa fees and travel insurance",
          "Balloon safari and Maasai village visits",
          "Alcoholic and soft drinks",
          "Tips for your guide and camp staff",
          "Anything not listed under inclusions"
        ],
        "faqs": [
          {
            "question": "What is the best time to see the Great Migration?",
            "answer": "The herds are usually in the Mara between July and October, with river crossings most likely in August and September. Game viewing is good all year, so if you are not chasing crossings the quieter months are cheaper and just as rewarding."
          },
          {
            "question": "Do I need a 4x4, or will a van do?",
            "answer": "We use 4x4 Land Cruisers with pop-up roofs. Mara tracks turn to mud in the rains and a van will limit where your guide can take you, so we do not offer them on this route."
          },
          {
            "question": "Is the safari suitable for young children?",
            "answer": "Yes. Our minimum age on this package is five years. Children under twelve travel at a reduced rate and most camps we use have family tents."
          },
          {
            "question": "How do I pay, and what deposit do you need?",
            "answer": "A deposit holds your dates and the balance is due before departure. We accept M-Pesa and bank transfer in Kenyan Shillings, and card or SWIFT for international bookings."
          },
          {
            "question": "Can you collect me from the airport?",
            "answer": "Yes. Jomo Kenyatta and Wilson airport transfers can be added to any package. Tell us your flight numbers when you enquire and we will build them into the quote."
          }
        ]
      }
    },
    {
      id: "diani-beach-escape-3d",
      mapQuery: "Diani Beach, Kwale County, Kenya", mapZoom: 12,
      title: "3 Days Diani Beach Escape by Road",
      destinationId: "diani-beach", location: "Diani, Kwale",
      days: 3, price: 28900, was: 34500, featured: true,
      image: "assets/img/jts/sea-cliff.jpg",
      alt: "3 Days Diani Beach Escape by Road",
      detail: {
        heroTitle: "Diani Beach Escape",
        facts: [
          { label: "Best Season", value: "Dec - Mar, Jul - Oct" },
          { label: "Getting there", value: "About 8 hrs by road from Nairobi" },
          { label: "Beach length", value: "About 17 km" }
        ],
        overview: {
          paragraphs: [
            "This three-day package is a road-based coast break in Diani, on Kenya's south coast. The drive from Nairobi takes most of a day, so the trip suits travellers who want a beach stay without taking a domestic flight and are happy to make the journey part of the experience.",
            "Diani's long white-sand shoreline is protected by an offshore reef, with warm Indian Ocean water and coastal forest behind the beach. The area has a wide choice of places to stay, from smaller guest houses to full-service resorts, and a relaxed pace that contrasts with a busy safari itinerary.",
            "Snorkelling, diving and kitesurfing are popular ways to spend time on the water. Conditions change with the tide, wind and season, so activities are best arranged locally after checking the day's conditions. Beach walks and time at the resort are easy alternatives when you want a slower day.",
            "There is more to explore beyond the shoreline: Shimba Hills is inland, while Wasini Island and the Kisite area are reached by boat from the south coast. These are possible add-on excursions rather than assumed inclusions; tell us what interests you and we can confirm options and costs."
          ],
          highlights: [
            "Three-day coast break reached by road",
            "Long, reef-protected Diani shoreline",
            "Optional snorkelling, diving and kitesurfing",
            "Possible day trips to Shimba Hills or Wasini"
          ]
        },
        faqs: [
          {
            question: "How long is the drive from Nairobi?",
            answer: "The drive is around eight hours in typical conditions, but traffic and stops can change the total time. We will confirm the pickup plan and expected journey for your travel date."
          },
          {
            question: "Are water sports included in the package price?",
            answer: "The package is listed as a beach escape by road; individual water sports and excursions may cost extra. Ask us to confirm what is included in the current quote before booking."
          }
        ]
      }
    },
    {
      id: "naivasha-hells-gate-2d",
      mapQuery: "Hell's Gate National Park, Naivasha, Kenya", mapZoom: 11,
      title: "2 Days Naivasha & Hell's Gate Getaway",
      destinationId: "lake-naivasha", location: "Naivasha, Nakuru",
      days: 2, price: 16500, was: 21000, featured: true,
      image: "assets/img/jts/acacia-park.jpg",
      alt: "2 Days Naivasha and Hell's Gate Getaway",
      detail: {
        heroTitle: "Naivasha & Hell's Gate Getaway",
        facts: [
          { label: "Best Season", value: "Year round" },
          { label: "Getting there", value: "About 2 hrs by road from Nairobi" },
          { label: "Setting", value: "Lake, cliffs and Rift Valley floor" }
        ],
        overview: {
          paragraphs: [
            "This two-day getaway combines Lake Naivasha's freshwater scenery with a visit to Hell's Gate National Park. It is an easy escape from Nairobi, with a shorter road journey than most wildlife safaris and a mix of lake, open country and dramatic Rift Valley cliffs.",
            "A boat trip on the lake is a relaxed way to see the shoreline, waterbirds and hippos from the water. The lake is known for its birdlife, and its fever-tree edges create a very different landscape from the open savannah parks.",
            "Hell's Gate is one of the few Kenyan parks where visitors can explore parts of the park by bicycle or on foot, subject to park rules and local conditions. Its cliffs, geothermal features and gorge make the visit active and scenic rather than a vehicle-only game drive.",
            "The two days are best used at an unhurried pace: allow time for the road, the lake and the park instead of trying to fit in every nearby attraction. Crescent Island is another possible activity in the area; confirm availability and any additional costs when planning."
          ],
          highlights: [
            "A short road escape from Nairobi",
            "Boat trips and birdlife on Lake Naivasha",
            "Cycling or walking options at Hell's Gate",
            "Rift Valley cliffs and geothermal scenery"
          ]
        },
        faqs: [
          {
            question: "Can I cycle inside Hell's Gate?",
            answer: "Cycling is a popular way to explore parts of the park, subject to park rules and conditions on the day. Bike hire and other activity costs should be confirmed when you enquire."
          },
          {
            question: "Is the boat trip included?",
            answer: "The package listing does not specify every activity inclusion. Ask us to confirm whether the lake boat trip, park fees and equipment are included in your current quote."
          }
        ]
      }
    },
    {
      id: "samburu-special-five-3d",
      mapQuery: "Samburu National Reserve, Kenya", mapZoom: 10,
      title: "3 Days Samburu Special Five Safari",
      destinationId: "samburu", location: "Samburu, Isiolo",
      days: 3, price: 38000, was: 45000, featured: true,
      image: "assets/img/jts/Samburu_National_Reserve_Kenya.jpg",
      alt: "3 Days Samburu Special Five Safari",
      detail: {
        heroTitle: "Samburu Special Five Safari",
        facts: [
          { label: "Best Season", value: "Jun - Oct, Dec - Mar" },
          { label: "Getting there", value: "About 6 hrs by road from Nairobi" },
          { label: "Known for", value: "The Samburu Special Five" }
        ],
        overview: {
          paragraphs: [
            "This three-day safari heads north to Samburu, a dry-country reserve shaped by the Ewaso Ng'iro River. The river draws wildlife into a narrow band of greener vegetation, while the surrounding scrub, rocky hills and doum palms give the landscape a distinctive northern Kenya character.",
            "Samburu is especially known for the Special Five: Grevy's zebra, reticulated giraffe, Beisa oryx, gerenuk and Somali ostrich. These species are adapted to the arid north and make the reserve a strong choice for travellers who have already seen the southern parks or want a different wildlife experience.",
            "Game drives follow the river and nearby plains, where elephants, big cats and other wildlife are also found. Sightings depend on the season and animal movement, but the contrast between riverine habitat and dry scrub makes each drive varied even when the Special Five are not all seen.",
            "The reserve is around six hours from Nairobi by road, and flights to the area can shorten the journey. Three days gives time for the transfer and several drives. Stays are available in and around the reserve; neighbouring Buffalo Springs and Shaba can also be added to a wider northern circuit."
          ],
          highlights: [
            "Search for the Samburu Special Five",
            "Game drives beside the Ewaso Ng'iro River",
            "Distinctive northern Kenya landscapes",
            "Possible extensions to Buffalo Springs and Shaba"
          ]
        },
        faqs: [
          {
            question: "What are the Samburu Special Five?",
            answer: "They are Grevy's zebra, reticulated giraffe, Beisa oryx, gerenuk and Somali ostrich. They are northern dry-country species, and sightings are never guaranteed on a particular drive."
          },
          {
            question: "Can I fly to Samburu instead of driving?",
            answer: "Flights serve the area and can reduce the time spent travelling overland. Availability and transfers depend on your dates and camp, so ask us to include the options in your quote."
          }
        ]
      }
    },
    {
      id: "amboseli-tsavo-west-4d",
      mapQuery: "Amboseli National Park, Kenya", mapZoom: 9,
      title: "4 Days Amboseli & Tsavo West Safari",
      destinationId: "amboseli", location: "Amboseli, Tsavo West",
      days: 4, price: 49000, was: 58000, featured: true,
      image: "assets/img/jts/acacia-park.jpg",
      alt: "4 Days Amboseli and Tsavo West Safari",
      detail: {
        heroTitle: "Amboseli & Tsavo West Safari",
        facts: [
          { label: "Best Season", value: "Jun - Oct, Jan & Feb" },
          { label: "Duration", value: "4 days" },
          { label: "Parks", value: "Amboseli and Tsavo West" }
        ],
        overview: {
          paragraphs: [
            "This four-day safari links Amboseli's open basin with the varied terrain of Tsavo West. The two parks offer a strong contrast: Amboseli is known for elephant herds and views towards Mount Kilimanjaro, while Tsavo West is hillier, with volcanic scenery, springs and thicker vegetation.",
            "In Amboseli, game viewing centres on the wetlands and open plains. Elephants are a major draw, and the mountain can be a striking backdrop when the weather is clear. Clouds often gather later in the day, so early morning is usually the best time to look for an unobstructed view.",
            "Tsavo West adds a different set of landscapes and landmarks, including Mzima Springs and the park's volcanic hills. The springs are known for clear water and wildlife around the pools; the park's size means the route and lodge location matter when planning each day's drives.",
            "Four days allows the trip to include both parks without treating either as a quick roadside stop. The exact order of visits and time in each park depends on the route and accommodation selected. Ask us to confirm the proposed itinerary, park fees and inclusions for your dates."
          ],
          highlights: [
            "Two contrasting parks in one four-day safari",
            "Amboseli elephants and possible Kilimanjaro views",
            "Mzima Springs and volcanic scenery in Tsavo West",
            "Game drives across wetlands, plains and hills"
          ]
        },
        faqs: [
          {
            question: "Will I definitely see Mount Kilimanjaro?",
            answer: "No. The mountain is often covered by cloud, especially later in the day. Early morning offers a better chance of a clear view, but visibility depends on the weather."
          },
          {
            question: "What is the difference between the two parks?",
            answer: "Amboseli is known for elephants, open plains and its Kilimanjaro backdrop. Tsavo West is more varied and hilly, with volcanic features and Mzima Springs. This package visits Tsavo West rather than Tsavo East."
          }
        ]
      }
    },
    {
      id: "dubai-low-season-5d",
      mapQuery: "Dubai, United Arab Emirates", mapZoom: 10,
      title: "5 Days Dubai Low Season Package",
      destinationId: null, location: "Dubai, UAE",
      days: 5, price: 165000, was: 195000, featured: true,
      image: "assets/img/jts/dubai-marina.jpg",
      alt: "5 Days Dubai Low Season Package",
      detail: {
        heroTitle: "Dubai Low Season Holiday",
        facts: [
          { label: "Duration", value: "5 days" },
          { label: "Destination", value: "Dubai, UAE" },
          { label: "Package type", value: "Low-season holiday" }
        ],
        overview: {
          paragraphs: [
            "This five-day Dubai break is advertised as a low-season package and " +
            "starts from KSh 165,000 per person. Travel dates, availability, " +
            "airfare and hotel arrangements need to be confirmed in a dated quote.",
            "Dubai combines modern districts and landmark architecture with " +
            "older neighbourhoods around Dubai Creek. Depending on your interests " +
            "and schedule, time in the city can be planned around landmarks, " +
            "shopping, museums, beaches or guided tours.",
            "Desert excursions, attraction tickets and transfers may be options " +
            "to discuss, but they are not assumed to be included in the listed " +
            "starting price. What fits depends on flight times and the hotel " +
            "selected.",
            "The package listing does not specify an airline, hotel category, " +
            "meals, visa support or transfer arrangements. Before booking, ask " +
            "for a written itinerary and itemized inclusions and exclusions for " +
            "your exact dates."
          ],
          highlights: [
            "Plan time around Dubai's skyline and landmark districts",
            "Explore historic neighbourhoods around Dubai Creek",
            "Choose shopping, beach or cultural stops to suit your trip",
            "Ask about desert excursions and attraction tickets as options"
          ]
        },
        faqs: [
          {
            question: "What does the starting price include?",
            answer: "The listing shows a starting price only; it does not specify flights, hotel category, meals, transfers, visa support or attraction tickets. Request an itemized quote for your dates before booking."
          },
          {
            question: "Are the desert safari and attraction tickets included?",
            answer: "They are not confirmed as included in the listing. Ask which activities are available and whether they are included or separately priced in your quote."
          },
          {
            question: "Which dates count as low season?",
            answer: "The dates and availability can vary. Ask for the exact travel dates and price validity in your quote rather than assuming a fixed low-season period."
          },
          {
            question: "Do I need a visa for Dubai?",
            answer: "Entry requirements depend on your passport and can change. Check current UAE entry requirements for your nationality before booking."
          }
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------
     Journal
     `date` is ISO so it can be sorted and formatted; the cards show
     "12 July 2026" and the compact badge shows "12 JUL".
     ------------------------------------------------------------------ */

  var posts = [
    {
      id: "great-migration-timing",
      title: "When to see the Great Migration in the Mara",
      author: "Jambo Trail",
      date: "2026-07-12",
      comments: 6,
      image: "assets/img/jts/wildebeest-migration.jpg",
      alt: "Wildebeest crossing the Mara",
      excerpt:
        "The herds usually reach the Maasai Mara in July and stay through " +
        "October. River crossings are the part everyone wants to see, and they " +
        "are most likely on the Mara River in August and September. Book camp " +
        "early for those two months, and give yourself at least two full days " +
        "in the reserve so a quiet morning does not cost you the whole trip.",
      /* Blocks render in order on blog-details.html. Posts without a
         body fall back to their excerpt. */
      body: [
        {
          "type": "heading",
          "text": "When to see the Great Migration in the Mara"
        },
        {
          "type": "text",
          "text": "Every year around two million wildebeest, zebra and antelope move north out of the Serengeti and into the Maasai Mara. It is the busiest wildlife event in East Africa, and it is why July to October is our peak season."
        },
        {
          "type": "text",
          "text": "The herds usually cross the Sand River into the Mara from early July. Through August and September they work the northern plains and the Mara River, which is where the famous crossings happen. By late October most of the animals have started back south. None of this runs to a timetable, so treat any date you read as a guide rather than a promise."
        },
        {
          "type": "quote",
          "text": "Give yourself two full days in the reserve. One quiet morning should not cost you the whole trip.",
          "author": "Jambo Trail"
        },
        {
          "type": "text",
          "text": "If your dates are fixed, book camp early. If your budget is fixed, come in the shoulder months instead and spend the difference on an extra night in the reserve."
        },
        {
          "type": "heading",
          "text": "Book camp early for August"
        },
        {
          "type": "text",
          "text": "Rates in the Mara move with the herds. A tented camp that costs KSh 12,000 per person in May can be three times that in late August, and the good properties are booked out long before then."
        },
        {
          "type": "image",
          "src": "assets/img/jts/acacia-park.jpg",
          "alt": "Acacia country in the reserve"
        },
        {
          "type": "image",
          "src": "assets/img/jts/dining-table.jpg",
          "alt": "Full board at a Mara camp"
        },
        {
          "type": "text",
          "text": "Mara camps sell out for August and September months in advance, and rates roughly double against the March to June low season. Booking early is the difference between the camp you want and the camp that still had space."
        }
      ]
    },
    {
      id: "packing-for-a-kenyan-safari",
      title: "Packing for a Kenyan safari: what actually matters",
      author: "Jambo Trail",
      date: "2026-05-28",
      comments: 4,
      image: "assets/img/jts/flight-window.jpg",
      alt: "Packing for a Kenyan safari",
      excerpt:
        "Neutral colours, a warm fleece for the 06:00 game drive, and a soft " +
        "bag rather than a hard case if you are flying into an airstrip. Skip " +
        "the safari costume. What you will actually miss is sunscreen, a spare " +
        "camera battery, a power bank and cash in shillings for tips at camp."
    },
    {
      id: "diani-or-watamu",
      title: "Diani or Watamu? Choosing your Kenyan beach",
      author: "Jambo Trail",
      date: "2026-04-09",
      comments: 2,
      image: "assets/img/jts/pool-coast.jpg",
      alt: "Diani or Watamu",
      excerpt:
        "Diani is the easier trip from Nairobi and has the wider choice of " +
        "hotels, water sports and nightlife. Watamu is quieter, with the " +
        "marine national park, Mida Creek and better snorkelling straight off " +
        "the beach. If it is your first coast trip go to Diani; if you have " +
        "been before, go north."
    }
  ];

  /* ------------------------------------------------------------------
     Activities
     ------------------------------------------------------------------ */

  var activities = [
    {
      id: "game-drives", title: "Game drives", strapline: "In 12 parks",
      image: "assets/img/jts/wildebeest-migration.jpg", alt: "Game drives"
    },
    {
      id: "balloon-safaris", title: "Balloon safaris", strapline: "Over the Mara",
      image: "assets/img/jts/flight-wing.jpg", alt: "Balloon safaris"
    },
    {
      id: "snorkelling-diving", title: "Snorkelling & diving",
      strapline: "Watamu & Diani",
      image: "assets/img/jts/sea-cliff.jpg", alt: "Snorkelling and diving"
    },
    {
      id: "bush-walks", title: "Guided bush walks", strapline: "Conservancies",
      image: "assets/img/jts/acacia-park.jpg", alt: "Guided bush walks"
    },
    {
      id: "cultural-visits", title: "Cultural visits", strapline: "Maasai & Samburu",
      image: "assets/img/jts/guides.jpg", alt: "Cultural visits"
    }
  ];

  /* ------------------------------------------------------------------
     FAQs
     ------------------------------------------------------------------ */

  var faqs = [
    {
      id: "how-to-book",
      question: "How do I book a safari with you?",
      answer:
        "Send us an enquiry through the contact form, or call and WhatsApp us " +
        "on " + site.phone + ". We will come back with a written quote and " +
        "hold your dates once a deposit is paid."
    },
    {
      id: "whats-included",
      question: "What does a package price actually include?",
      answer:
        "Park entry fees, transport in a 4x4 with a driver-guide, " +
        "accommodation on the stated board basis, drinking water and all " +
        "government taxes. Flights, visas, insurance, drinks and tips are " +
        "quoted separately."
    },
    {
      id: "payment",
      question: "Can I pay in Kenyan Shillings by M-Pesa?",
      answer:
        "Yes. All our Kenya packages are priced in Kenyan Shillings and we " +
        "accept M-Pesa and bank transfer. International bookings can pay by " +
        "card or SWIFT."
    },
    {
      id: "best-time-mara",
      question: "When is the best time to visit the Maasai Mara?",
      answer:
        "July to October for the Great Migration and the river crossings. " +
        "January and February are dry, green and quieter. The long rains in " +
        "April and May are the cheapest time to go and the game viewing is " +
        "still good."
    },
    {
      id: "outside-kenya",
      question: "Do you run trips outside Kenya?",
      answer:
        "Yes. Alongside our Kenyan safaris we run a 5-day Dubai low season " +
        "package, and we arrange trips into Tanzania, Uganda and Rwanda on " +
        "request."
    },
    {
      id: "work-permits",
      question: "Do you help with work permits and visas?",
      answer:
        "Yes. We handle work permit and visa applications end to end - " +
        "advising on the right category, assembling the supporting documents, " +
        "lodging the application and following it up until a decision is " +
        "issued. Ask us for the document checklist for your nationality."
    },
    {
      id: "private-trips",
      question: "Can you build a private or family trip?",
      answer:
        "That is most of what we do. Tell us your dates, your budget and how " +
        "many of you there are, and we will build the itinerary around that " +
        "rather than sell you a fixed departure."
    },
    {
      id: "vehicles",
      question: "What vehicles do you use on safari?",
      answer:
        "4x4 Land Cruisers with pop-up roofs for game parks, and " +
        "air-conditioned minivans or saloon cars for coast transfers and city " +
        "tours."
    },
    {
      id: "cancellation",
      question: "What is your cancellation policy?",
      answer:
        "Deposits are transferable to new dates in most cases. Camps and " +
        "lodges set their own cancellation terms, and we pass those on to you " +
        "in writing before you pay anything."
    }
  ];

  /* ------------------------------------------------------------------
     Derived fields
     Computed once, so every page shows the same duration, price and
     discount for a given record.
     ------------------------------------------------------------------ */

  var MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  function money(amount) {
    return "KSh " + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /* Every embedded map is built from a place name rather than a pasted URL,
     so the pin can never drift away from the record it sits on. */
  function mapEmbed(query, zoom) {
    return "https://maps.google.com/maps?q=" + encodeURIComponent(query) +
      "&t=&z=" + (zoom || 11) + "&ie=UTF8&iwloc=&output=embed";
  }

  /* Everything below is computed from the stored fields, never stored. The
     admin panel writes only what an editor typed; prices, durations, map
     URLs and slugs are worked out here, so a record loaded from Firestore
     and a record loaded from this file behave identically. */
  /* Firestore names each document with a UUID, so the readable key that
     appears in a URL lives in `slug`. Records authored in this file have
     only their readable `id`. Everything that builds a link or matches a
     query string goes through here, so both shapes behave the same. */
  function keyOf(record) {
    return (record && (record.slug || record.id)) || "";
  }

  function derive(data) {
    var site = data.site || {};
    var packages = data.packages || [];
    var destinations = data.destinations || [];
    var posts = data.posts || [];

    if (site.address) {
      site.addressLine =
        site.address.building + ", " + site.address.street + ", " +
        site.address.city + ", " + site.address.country;
      site.map = mapEmbed(site.addressLine, 15);
    }

    packages.forEach(function (pkg) {
      pkg.priceText = money(pkg.price);
      pkg.wasText = pkg.was ? money(pkg.was) : null;
      pkg.discount = pkg.was ? Math.round((1 - pkg.price / pkg.was) * 100) : 0;
      pkg.durationShort = pkg.days + " - Days";
      pkg.durationLong =
        pkg.days + " Days - " + (pkg.days - 1) +
        (pkg.days - 1 === 1 ? " Night" : " Nights");
      pkg.priceChildText = pkg.priceChild ? money(pkg.priceChild) : null;
      pkg.wasChildText = pkg.wasChild ? money(pkg.wasChild) : null;
      pkg.discountText = pkg.discount ? pkg.discount + "% off" : "";
      /* The detail page's banner names the destination rather than the trip;
         packages without a detail record fall back to the trip name. */
      pkg.heroTitle = (pkg.detail && pkg.detail.heroTitle) || pkg.title;
      /* Pin the map on this trip's own location. */
      pkg.map = mapEmbed(pkg.mapQuery || pkg.location, pkg.mapZoom);
      if (pkg.detail) { pkg.detail.map = pkg.map; }
      pkg.relatedHeading = "Other packages travellers ask about";
      pkg.url = "/destination-details?package=" + keyOf(pkg);
    });

    destinations.forEach(function (dest) {
      dest.url = "/destination-details?destination=" + keyOf(dest);
      dest.map = mapEmbed(dest.mapQuery || dest.name + ", Kenya", dest.mapZoom);
      /* A destination page reuses the package page's layout, so it answers to
         the same field names: the title is the place, and the "duration" slot
         carries how many trips we run there instead of a day count. */
      dest.title = dest.name;
      dest.heroTitle = (dest.detail && dest.detail.heroTitle) || dest.name;
      dest.location = dest.region + ", Kenya";
      if (dest.detail) { dest.detail.map = dest.map; }

      /* Link each destination to the trips that visit it, so a destination
         page can offer real packages rather than a generic enquiry form. */
      dest.packages = packages.filter(function (pkg) {
        return pkg.destinationId === dest.id || pkg.destinationId === dest.slug;
      });
      var packagePrice = dest.packages.reduce(function (lowest, pkg) {
        var price = Number(pkg.price);
        return price > 0 && price < lowest ? price : lowest;
      }, Number.MAX_VALUE);
      if (packagePrice < Number.MAX_VALUE) {
        dest.fromPriceKes = packagePrice;
      } else if (!(Number(dest.fromPriceKes) > 0)) {
        var seedDestinations = JTS.seed && JTS.seed.destinations || [];
        var seedDestination = seedDestinations.filter(function (item) {
          return keyOf(item) === keyOf(dest);
        })[0];
        if (seedDestination && Number(seedDestination.fromPriceKes) > 0) {
          dest.fromPriceKes = Number(seedDestination.fromPriceKes);
        }
      }
      dest.packageCount = dest.packages.length;
      dest.relatedHeading = dest.packageCount
        ? "Trips to " + dest.name
        : "Packages travellers ask about";
    });

    posts.forEach(function (post) {
      /* Only the written-up posts carry body blocks; the rest show their
         excerpt, so a detail page is never blank. */
      if (!post.body || !post.body.length) {
        post.body = [{ type: "text", text: post.excerpt }];
      }
      /* The detail page prints the title above the article, so a body that
         opens by repeating it would show it twice. */
      if (post.body[0] && post.body[0].type === "heading" &&
        post.body[0].text === post.title) {
        post.body = post.body.slice(1);
      }
      var parts = String(post.date).split("-");
      var day = parseInt(parts[2], 10);
      var month = MONTHS[parseInt(parts[1], 10) - 1];
      post.dateLong = day + " " + month + " " + parts[0];
      post.dateBadge = parts[2] + " " + month.slice(0, 3).toUpperCase();
      post.url = "/blog-details?post=" + keyOf(post);
    });

    return data;
  }

  /* ------------------------------------------------------------------
     Public surface
     ------------------------------------------------------------------ */

  var JTS = window.JTS || (window.JTS = {});

  /* The records exactly as an editor typed them, before anything is worked
     out from them. This is what the admin panel seeds into Firestore, and
     what a Firestore document should look like coming back. */
  var bundled = {
    site: site,
    services: services,
    advantages: advantages,
    team: team,
    destinations: destinations,
    packages: packages,
    posts: posts,
    activities: activities,
    faqs: faqs
  };

  /* Snapshot before deriving, so the seed never carries computed fields. */
  JTS.seed = JSON.parse(JSON.stringify(bundled));

  /* Collections the admin panel manages. `site` is a single document rather
     than a collection, so it is listed separately. */
  JTS.collections = [
    "destinations", "packages", "posts", "services",
    "activities", "faqs", "team", "advantages"
  ];

  JTS.money = money;
  JTS.mapEmbed = mapEmbed;

  /* Work out the computed fields for any data set, whether it came from this
     file or from Firestore. Safe to call more than once. */
  JTS.derive = derive;

  /* The bundled content renders immediately. content-cache.js may replace it
     with a cached copy of what is in Firestore before anything is drawn, and
     content-sync.js refreshes it from Firestore afterwards. */
  JTS.data = derive(bundled);

  /* Where the rendered content came from, for the footer note and for
     debugging: "bundled", "cache" or "firestore". */
  JTS.origin = "bundled";

  /* Look a record up by id, e.g. JTS.find('packages', 'diani-beach-escape-3d'). */
  JTS.find = function (collection, key) {
    var list = JTS.data[collection] || [];
    var i;
    /* A URL carries the slug, so match that first; falling back to the
       document name keeps older links and the bundled content working. */
    for (i = 0; i < list.length; i++) {
      if (list[i].slug === key) { return list[i]; }
    }
    for (i = 0; i < list.length; i++) {
      if (list[i].id === key) { return list[i]; }
    }
    return null;
  };

  JTS.keyOf = keyOf;

  /* An identity for a data set, taken from the stored fields only. It has to
     be computed before derive() runs, because deriving adds fields to the
     very object being measured - comparing a derived set against a fresh one
     would report a change every time. */
  JTS.signature = function (data) {
    if (!data) { return ""; }

    /* Keys are sorted so that the same content written in a different field
       order - which is what comes back from Firestore - still signs the
       same, and the page is not redrawn for nothing. */
    function stable(value) {
      if (Array.isArray(value)) { return value.map(stable); }
      if (value && typeof value === "object") {
        return Object.keys(value).sort().reduce(function (out, key) {
          out[key] = stable(value[key]);
          return out;
        }, {});
      }
      return value;
    }

    var parts = [JSON.stringify(stable(data.site || {}))];
    JTS.collections.forEach(function (name) {
      parts.push(name + ":" + JSON.stringify(stable(data[name] || [])));
    });
    return parts.join("|");
  };

  /* Swap in a whole data set and derive it. content-cache.js calls this
     before render.js runs; content-sync.js calls it after. */
  JTS.adopt = function (data, origin) {
    if (!data || !data.site) { return false; }
    JTS.currentSignature = JTS.signature(data);
    hydrateBundledDetails(data, "destinations");
    hydrateBundledDetails(data, "packages");
    JTS.data = derive(data);
    JTS.origin = origin || "unknown";
    return true;
  };

  /* The bundled set has already been derived, so sign the untouched seed
     snapshot instead - the two hold the same stored fields. */
  JTS.currentSignature = JTS.signature(JTS.seed);

  /* Fill details from the bundle in older records, extending overview copy
     only when its existing paragraphs still match the original seed. */
  function hydrateBundledDetails(data, collection) {
    var records = data[collection] || [];
    var seedRecords = JTS.seed[collection] || [];

    records.forEach(function (record) {
      var seed = seedRecords.filter(function (item) {
        return keyOf(item) === keyOf(record);
      })[0];
      if (!seed || !seed.detail) { return; }

      var detail = record.detail || (record.detail = {});
      Object.keys(seed.detail).forEach(function (key) {
        if (typeof detail[key] === "undefined") {
          detail[key] = JSON.parse(JSON.stringify(seed.detail[key]));
        }
      });

      var seedOverview = seed.detail.overview;
      var overview = detail.overview;
      var seedParagraphs = seedOverview && seedOverview.paragraphs;
      if (!overview || !seedParagraphs || !seedParagraphs.length) { return; }

      var paragraphs = overview.paragraphs || [];
      if (paragraphs.length > seedParagraphs.length) { return; }
      for (var i = 0; i < paragraphs.length; i++) {
        if (paragraphs[i] !== seedParagraphs[i]) { return; }
      }
      overview.paragraphs = seedParagraphs.slice();
    });
  }

  /* ------------------------------------------------------------------
     Loading

     Right now the data above is already in memory when this file runs, so
     render.js renders synchronously before main.js initialises the sliders.

     When the admin panel and Firebase arrive, the records should be fetched
     *before* main.js runs rather than after, or Swiper will initialise
     against an empty wrapper. The least invasive way is to keep main.js out
     of the initial parse and start it once the data is in:

         JTS.source = function () {
           return firebase.firestore().collection('site').get().then(toData);
         };

     render.js honours JTS.source when it is defined: it awaits the promise,
     merges the result over JTS.data, renders, and only then loads main.js.
     Until then this stays a plain synchronous path with no network on the
     critical path.
     ------------------------------------------------------------------ */

}(window));

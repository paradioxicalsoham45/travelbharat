require("dotenv").config();
const mongoose = require("mongoose");
const State = require("./models/State");
const City = require("./models/City");
const Place = require("./models/Place");

const data = [
  {
    state: {
      name: "Rajasthan",
      region: "North",
      description: "Land of forts, palaces and desert culture.",
    },
    cities: [
      {
        name: "Jaipur",
        places: [
          {
            name: "Hawa Mahal",
            category: "Heritage",
            featured: true,
            description:
              "A pink sandstone palace facade with hundreds of small latticed windows, designed so royal women could watch street life unseen.",
            historicalSignificance:
              "Built in 1799 by Maharaja Sawai Pratap Singh and designed by Lal Chand Ustad.",
            bestTimeToVisit:
              "October to March; early morning for the best light",
            entryFee: "Ticketed (check official source)",
            timings: "9:00 AM to 4:30 PM",
          },
          {
            name: "Amber Fort",
            category: "Heritage",
            description:
              "A hilltop fort-palace of sandstone and marble with courtyards, mirror halls and views over Maota Lake.",
            historicalSignificance:
              "Begun by Raja Man Singh I in 1592 and expanded by later rulers; part of the UNESCO Hill Forts of Rajasthan.",
            bestTimeToVisit: "October to March",
            entryFee: "Ticketed (check official source)",
            timings: "Daytime, check current hours",
          },
        ],
      },
      {
        name: "Udaipur",
        places: [
          {
            name: "City Palace Udaipur",
            category: "Heritage",
            description:
              "A sprawling complex of palaces, courtyards and balconies rising above Lake Pichola, now partly a museum.",
            historicalSignificance:
              "Construction began in 1553 under Maharana Udai Singh II, founder of Udaipur, and continued for generations.",
            bestTimeToVisit: "September to March",
            entryFee: "Ticketed (check official source)",
            timings: "Daytime, check current hours",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Kerala",
      region: "South",
      description: "Backwaters, hill stations and spice-scented coastline.",
    },
    cities: [
      {
        name: "Munnar",
        places: [
          {
            name: "Eravikulam National Park",
            category: "Nature",
            description:
              "High-altitude grassland and shola forest, known as the main home of the endangered Nilgiri tahr.",
            historicalSignificance:
              "Protected area in the Western Ghats; famous for the Neelakurinji, which blooms once every 12 years.",
            bestTimeToVisit:
              "September to May; the park closes for a period each year, so check first",
            entryFee: "Ticketed (check official source)",
            timings: "Daytime, check current hours",
          },
        ],
      },
      {
        name: "Alappuzha",
        places: [
          {
            name: "Alappuzha Backwaters",
            category: "Nature",
            featured: true,
            description:
              "A network of lagoons, canals and lakes fringed by paddy fields and coconut palms, best explored by houseboat or canoe.",
            historicalSignificance:
              "Part of the Vembanad lake system, central to Kerala's rice farming and inland trade for centuries.",
            bestTimeToVisit: "November to February",
            entryFee: "Free to visit; boat rides are paid",
            timings: "Daytime",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Maharashtra",
      region: "West",
      description: "From Mumbai's coastline to Deccan hill forts.",
    },
    cities: [
      {
        name: "Mumbai",
        places: [
          {
            name: "Gateway of India",
            category: "Heritage",
            featured: true,
            description:
              "A basalt arch on the Mumbai waterfront in Indo-Saracenic style, and a popular starting point for harbour ferries.",
            historicalSignificance:
              "Built to mark the 1911 visit of King George V and Queen Mary; completed in 1924.",
            bestTimeToVisit: "November to February",
            entryFee: "Free",
            timings: "Open all day",
          },
        ],
      },
      {
        name: "Pune",
        places: [
          {
            name: "Shaniwar Wada",
            category: "Heritage",
            description:
              "The stone-walled ruins of a Peshwa-era fortified palace with large gates, fountains and open courtyards.",
            historicalSignificance:
              "Built in 1732 for Peshwa Bajirao I and the seat of Peshwa power; mostly destroyed by fire in 1828.",
            bestTimeToVisit: "October to February",
            entryFee: "Ticketed (check official source)",
            timings: "Daytime, check current hours",
          },
          {
            name: "Sinhagad Fort",
            category: "Adventure",
            description:
              "A hill fort southwest of Pune, popular for a steep trek, sunrise views and local snacks at the top.",
            historicalSignificance:
              "Site of the 1670 battle in which Tanaji Malusare, a general of Shivaji Maharaj, died capturing it.",
            bestTimeToVisit: "July to February; monsoon is scenic but slippery",
            entryFee: "Free to trek; vehicle entry fee may apply",
            timings: "Daytime",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Himachal Pradesh",
      region: "North",
      description: "Himalayan valleys, mountain passes and hill towns.",
    },
    cities: [
      {
        name: "Manali",
        places: [
          {
            name: "Rohtang Pass",
            category: "Adventure",
            featured: true,
            description:
              "A high Himalayan pass on the road to Lahaul and Spiti, known for snow, mountain views and seasonal adventure activities.",
            historicalSignificance:
              "A long-used trade and travel route linking the Kullu Valley with Lahaul.",
            bestTimeToVisit:
              "May to November; usually closed by snow in winter. Vehicle permit rules apply, so check current rules",
            entryFee: "Permit fee for vehicles (check official source)",
            timings: "Daytime only",
          },
          {
            name: "Hidimba Devi Temple",
            category: "Religious",
            description:
              "A wooden temple with a tiered pagoda-style roof, set among tall deodar trees.",
            historicalSignificance:
              "Built in 1553 and dedicated to Hidimba, wife of Bhima in the Mahabharata.",
            bestTimeToVisit: "March to June and October to November",
            entryFee: "Free",
            timings: "Daytime",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Uttarakhand",
      region: "North",
      description: "Himalayan foothills, sacred rivers and pilgrimage towns.",
    },
    cities: [
      {
        name: "Haridwar",
        places: [
          {
            name: "Har Ki Pauri",
            category: "Religious",
            featured: true,
            description:
              "The most famous ghat on the Ganga in Haridwar, known for its evening Ganga Aarti with lamps floating on the river.",
            historicalSignificance:
              "One of the key bathing sites during the Kumbh Mela, held in Haridwar in a rotating cycle.",
            bestTimeToVisit: "October to April; evening for the aarti",
            entryFee: "Free",
            timings: "Open all day; aarti at dusk",
          },
        ],
      },
      {
        name: "Rishikesh",
        places: [
          {
            name: "River Rafting on the Ganga",
            category: "Adventure",
            description:
              "White-water rafting on the Ganga with rapids of varying difficulty, starting from camps upstream of Rishikesh.",
            historicalSignificance:
              "Rishikesh is also known as a centre for yoga and spirituality, which adds to its appeal as an adventure base.",
            bestTimeToVisit:
              "September to November and March to May; rafting is usually paused in monsoon",
            entryFee: "Paid through licensed operators",
            timings: "Daytime sessions",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Goa",
      region: "West",
      description:
        "Beaches, Portuguese-era churches and a relaxed coastal culture.",
    },
    cities: [
      {
        name: "Goa",
        places: [
          {
            name: "Basilica of Bom Jesus",
            category: "Religious",
            featured: true,
            description:
              "A baroque church with a laterite-and-plaster facade, known for holding the remains of St Francis Xavier.",
            historicalSignificance:
              "Completed in 1605 and part of the UNESCO World Heritage listing of the Churches and Convents of Goa.",
            bestTimeToVisit: "November to February",
            entryFee: "Free",
            timings: "Daytime, check current hours",
          },
        ],
      },
      {
        name: "Anjuna",
        places: [
          {
            name: "Anjuna Beach",
            category: "Nature",
            description:
              "A rocky, palm-lined beach in North Goa known for sunsets, cafes and its weekly flea market.",
            historicalSignificance:
              "Became popular with travellers and a global music and flea-market culture from the late 20th century.",
            bestTimeToVisit: "November to February",
            entryFee: "Free",
            timings: "Open all day",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Tamil Nadu",
      region: "South",
      description: "Dravidian temples, coastal heritage and classical arts.",
    },
    cities: [
      {
        name: "Rameswaram",
        places: [
          {
            name: "Ramanathaswamy Temple",
            category: "Religious",
            description:
              "A major Shiva temple famous for its long pillared corridors and sacred water tanks inside the complex.",
            historicalSignificance:
              "One of the twelve Jyotirlinga sites and part of the Char Dham pilgrimage.",
            bestTimeToVisit: "October to April",
            entryFee: "Free entry; some rituals and tanks may have charges",
            timings: "Daytime, check current hours",
          },
        ],
      },
      {
        name: "Mamallapuram",
        places: [
          {
            name: "Shore Temple",
            category: "Heritage",
            featured: true,
            description:
              "A granite temple on the Bay of Bengal shore, with weathered carvings and a striking tiered tower.",
            historicalSignificance:
              "Built in the 8th century by the Pallava dynasty and part of the UNESCO Group of Monuments at Mahabalipuram.",
            bestTimeToVisit: "November to February",
            entryFee: "Ticketed (check official source)",
            timings: "Daytime, check current hours",
          },
        ],
      },
    ],
  },
  {
    state: {
      name: "Uttar Pradesh",
      region: "North",
      description: "Mughal monuments and the spiritual heart of the Ganga.",
    },
    cities: [
      {
        name: "Agra",
        places: [
          {
            name: "Taj Mahal",
            category: "Heritage",
            featured: true,
            description:
              "A white marble mausoleum on the Yamuna with inlaid stonework, symmetrical gardens and reflecting pools.",
            historicalSignificance:
              "Commissioned by Emperor Shah Jahan for his wife Mumtaz Mahal; main structure completed around 1653. A UNESCO World Heritage Site.",
            bestTimeToVisit:
              "October to March; sunrise for fewer crowds. Usually closed on Fridays",
            entryFee: "Ticketed (check official source)",
            timings: "Sunrise to sunset except Fridays",
          },
        ],
      },
      {
        name: "Varanasi",
        places: [
          {
            name: "Dashashwamedh Ghat",
            category: "Religious",
            description:
              "The busiest ghat on the Ganga in Varanasi, known for its grand evening Ganga Aarti performed by priests with lamps.",
            historicalSignificance:
              "Varanasi is among the oldest continuously inhabited cities in the world and a major centre of Hindu pilgrimage.",
            bestTimeToVisit: "October to March; evening for the aarti",
            entryFee: "Free",
            timings: "Open all day; aarti at dusk",
          },
        ],
      },
    ],
  },
];

const mapLink = (place, city) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place + " " + city)}`;

const placeholder = (text) =>
  `https://placehold.co/800x500?text=${encodeURIComponent(text)}`;

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Clearing old data...");
  await Promise.all([
    State.deleteMany(),
    City.deleteMany(),
    Place.deleteMany(),
  ]);

  for (const entry of data) {
    const state = await State.create({
      ...entry.state,
      image: placeholder(entry.state.name),
    });

    for (const c of entry.cities) {
      const city = await City.create({
        name: c.name,
        state: state._id,
        image: placeholder(c.name),
      });

      for (const p of c.places) {
        await Place.create({
          ...p,
          state: state._id,
          city: city._id,
          mapLink: mapLink(p.name, c.name),
          images: [{ url: placeholder(p.name), caption: p.name }],
          sourceUrl: sources[p.name] || "",
          verified: false,
        });
      }
    }
  }

  // Simple rule: nearby attractions = up to 3 other places in the same state
  const places = await Place.find();
  for (const p of places) {
    p.nearbyAttractions = places
      .filter((o) => o.state.equals(p.state) && !o._id.equals(p._id))
      .slice(0, 3)
      .map((o) => o._id);
    await p.save();
  }

  console.log(
    `Seeded: ${await State.countDocuments()} states, ` +
      `${await City.countDocuments()} cities, ${await Place.countDocuments()} places`,
  );
  await mongoose.disconnect();
}

const B = "https://www.incredibleindia.gov.in/en";
const sources = {
  "Hawa Mahal": `${B}/rajasthan/jaipur/hawa-mahal`,
  "Eravikulam National Park": `${B}/kerala/munnar/eravikulam-national-park`,
  "Gateway of India": `${B}/maharashtra/mumbai/the-gateway-of-india`,
  "Rohtang Pass": `${B}/himachal-pradesh/manali/rohtang-pass`,
  "Hidimba Devi Temple": `${B}/himachal-pradesh/manali/hidimba-temple`,
  "Har Ki Pauri": `${B}/uttarakhand/haridwar/har-ki-pauri`,
  "Basilica of Bom Jesus": `${B}/goa/goa/basilica-of-bom-jesus`,
  "Anjuna Beach": `${B}/goa/goa/anjuna-beach`,
  "Ramanathaswamy Temple": `${B}/tamil-nadu/rameswaram/sri-ramanathaswamy-temple`,
  "Shore Temple": `${B}/tamil-nadu/mamallapuram/shore-temple`,
  "Taj Mahal": `${B}/uttar-pradesh/agra/taj-mahal`,
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

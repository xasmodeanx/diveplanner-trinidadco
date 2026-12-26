// JB-B6-1. The public site template stays separate from received and edited plans.
const Trinidad = (() => {
  const standard = {
    goal: 'Sunken tree',
    system: 'US',
    profile: {
      altitude: [String(Site.altitudeFt), 'ft'],
      depth: ['30', 'ft'],
      duration: ['30', 'min'],
      oxygen: ['21', '%'],
      start: ['3000', 'psi'],
      turn: ['1500', 'psi'],
      reserve: ['500', 'psi'],
    },
    leader: { first: 'Jason', last: 'Barnett', id: '4567668', email: 'jason.lynn.barnett@gmail.com' },
  };
  return {
    standard,
    terrainEdition: 4,
    id: Site.terrainEdition === 4 ? 'trinidad-co' : null,
    name: 'Trinidad Lake',
    // Match the MySSI listing and its scanned payload, including SSI's name order.
    siteNameSSI: 'Lake Trinidad State Park South Shore',
    siteCode: '1021618',
    authorProId: '131593',
    crew: 'Guide · Jason Barnett / Sweep · Rick Whitcomb',
    meeting: 'South Shore pin',
    timezone: 'America/Denver',
    latitude: 37.1362093,
    longitude: -104.5615334,
    passLabel: 'Trinidad Lake passes & alerts',
    parkOffice: '719-846-6951',
    trailhead: 'https://trails.colorado.gov/trailheads/south-shore-1263',
    safety(metric) {
      const feet = metric ? '30.48 metres' : '100 feet';
      const yards = metric ? '91.44 metres' : '100 yards';
      return 'Watch for boats and fishing line. Mark the descent point with a red flag with a white diagonal stripe. Keep it identifiable from at least ' +
        yards + '. Stay within ' + feet + ' of it and at least ' + feet + ' from dam outlet structures. Don’t dive at launch sites, public docks, designated moorings or in closed areas.';
    },
    rulesLabel: 'Colorado scuba rules & gear cleaning',
    shop: 'Diventures Colorado Springs',
    address: '4940 Rusina Road, Colorado Springs, CO 80907',
    shopUrl: 'https://www.diventures.com/locations/colorado-springs/',
    wildPass: 'https://cpw.state.co.us/keep-colorado-wild-pass',
    park: 'https://cpw.state.co.us/state-parks/trinidad-lake-state-park',
    rules: 'https://cpw.state.co.us/activities/water-activities',
    route: {
      'Sunken tree':
        'We’ll follow the slope out from South Shore and retrace our path. Bubbles turns at a tree in the story. We’ll pick our own landmark at the lake.',
      'Shale shelf':
        'The shelf is part of the illustration. At the lake we’ll check the entry, agree on a turning point and retrace our route.',
      Wildlife:
        'We’ll watch for channel catfish and walleye along the way, then return to shore.',
      'Shore orientation': 'We’ll follow the waterline on foot and see how much of the point is above water.',
      'To discuss': 'We’ll choose our route together at the lake.',
    },
    landmarks:
      'Face north at the pin. When the water is low, the gravel point is on your right. The tree and rock garden are part of the story. Depths are estimates.',
    afterDark:
      'We’ll check park hours, compare lights and practice light signals before deciding whether to enter.',
    conditions:
      'Wind can stir up silt along South Shore. We’ll check the water together and stay close enough to see each other.',
  };
})();

// JB-B6-1. The public site template stays separate from received and edited plans.
const Trinidad = (() => {
  const standard = {
    goal: 'Sunken tree',
    system: 'US',
    profile: {
      altitude: [String(Site.altitudeFt), 'ft'],
      depth: ['45', 'ft'],
      duration: ['20', 'min'],
      oxygen: ['21', '%'],
      start: ['3000', 'psi'],
      turn: ['1500', 'psi'],
      reserve: ['500', 'psi'],
    },
    leader: { first: 'Jason', last: 'Barnett', id: '4567668', email: 'jason.lynn.barnett@gmail.com' },
  };
  return {
    standard,
    id: 'trinidad-co',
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
      return 'Watch for boats and fishing line. Display a red flag with a white diagonal stripe visible from ' +
        yards + '. Stay within ' + feet + ' of it and at least ' + feet + ' from dam outlets.';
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
        'We’ll check the entry from South Shore, explore the slope and retrace our path. The tree marks the turn in the illustration. We’ll choose a real turning point on site.',
      'Shale shelf':
        'We’ll look for layers of rock off the point, then follow our route back to the entry.',
      Wildlife:
        'We’ll take our time over the rocks, watching for channel catfish and walleye, then return to shore.',
      'Shore orientation': 'We’ll look out from South Shore and identify the waterline and the point together.',
      'To discuss': 'We’ll choose our route together at the lake.',
    },
    landmarks:
      'Face the lake from the South Shore pin. The point is to your right. The waterline changes with the reservoir. The depths and underwater landmarks here are examples.',
    afterDark:
      'We’ll check park hours, compare lights and practice light signals before deciding whether to enter.',
    conditions:
      'Wind can stir up silt along South Shore. We’ll check the water together and stay close enough to see each other.',
  };
})();

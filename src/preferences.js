// JB-183–186. Settings last for this document. One display preference,
// independent of the units on entered quantities and outgoing invitations.
const CoveSettings = (() => {
  'use strict';
  const metric = () => document.getElementById('display-units').value === 'SI';
  const length = (feet, digits = 2, si = metric()) =>
    (feet * (si ? 0.3048 : 1)).toFixed(digits) + (si ? ' m' : ' ft');

  // User actions call the owning controller. An explicit choice survives navigation.
  function mount($, onUnits, onPro) {
    const units = $('display-units');
    const theme = $('theme');
    const pro = $('pro');
    let chosen = false;
    let enabled = false;
    function display(system, explicit = true) {
      if (!explicit && chosen) return;
      chosen = explicit;
      units.value = system;
      units.setAttribute('aria-checked', system === 'SI');
      onUnits();
    }
    units.onclick = () => display(metric() ? 'US' : 'SI');
    theme.onclick = () => {
      const root = document.documentElement;
      const night = root.dataset.theme !== 'night';
      root.dataset.theme = night ? 'night' : 'day';
      theme.setAttribute('aria-checked', night);
    };
    pro.onclick = () => {
      enabled = !enabled;
      pro.textContent = enabled ? 'Disable Pro Mode' : 'Enable Pro Mode';
      pro.setAttribute('aria-pressed', enabled);
      onPro(enabled);
    };
    return { display, get pro() { return enabled; } };
  }

  // Only authored links. No outing or composer information belongs in About.
  function about(host, el) {
    function paragraph(...pieces) {
      const row = el('p', '', host, 'about-copy');
      for (const part of pieces) {
        if (typeof part === 'string') row.append(part);
        else Object.assign(el('a', part[0], row), {
          href: part[1], target: '_blank', rel: 'noopener noreferrer',
        });
      }
    }
    el('strong', 'Created by Jason Barnett · SSI Pro ' + Trinidad.authorProId, host);
    paragraph('Jason Barnett created this South Shore edition of his Colorado dive planner with OpenAI Codex. The original guide credits Gemini 4 Argon as co-author.');
    const warning = el('div', '', host, 'about-warning');
    el('strong', '⚠️ Educational & Simulation Disclaimer:', warning);
    warning.append(' This dive plan is for educational purposes and illustrates a typical profile that the Dive Leader will determine on site. Measurements are notional for simulation—divers must rely on their own dive computers, gauges, and compasses for actual dive planning and real-time data.');
    el('h3', 'South Shore · Trinidad Lake', host);
    paragraph('Zoom out to see the whole lake. In the Shore guide, choose Lake level to compare past shorelines. The photographs and water levels are historical.');
    paragraph('The group pin is fixed. The shoreline moves. We used the supplied pin, ',
      ['USGS aerial imagery', 'https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer'],
      ' and ', ['USGS land elevations', 'https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer'],
      ' to illustrate this stretch of South Shore. We estimated the underwater slope from three photographed shorelines, fishing chart contours and the old river course. No dive survey confirms these depths. The rock shelves, sunken tree and swim are part of the story.');
    paragraph('Reset level shows the 2017 ', ['Army Corps recreation pool', 'https://water.usace.army.mil/cda/documents/wc/2408/Trinidad_WCM_2017.pdf#page=15'],
      ' at ', length(Site.level.reference), '. Dec 25 shows a provisional ', ['lake reading', 'https://water.sec.usace.army.mil/overview/spa/locations/trinidad'],
      ' of ', length(Site.level.comparison), ' from 2026. Both use NGVD 29. Explore changes only your view. Plan uses the recreation pool.');
    paragraph('The main contour lines are ', metric() ? '3.05 m' : '10 ft', ' apart vertically. Near the dive site, faint lines mark the halfway depths. Hide Illustrated shelves to see the slope underneath. Measure shows estimated depths at the points you select.');
    paragraph('Seasonal temperatures and visibility are examples. Check conditions, park hours, diving access and closures with ',
      ['Trinidad Lake State Park', Trinidad.park], ' before you travel.');
    el('h3', 'Dive physics', host);
    paragraph('The calculator combines local air pressure with the weight of freshwater above the diver. It follows the depth and time of each leg, then uses breathing rate and cylinder capacity to estimate how much gas remains.');
    paragraph('Bühlmann ZH-L16C tracks nitrogen in 16 tissue compartments. To estimate the no-decompression limit (NDL), the calculator tests how much longer a diver could stay at depth and still ascend directly.');
    paragraph('Pro checks a single dive starting at air equilibrium, with an estimated ' + Site.stationBar + ' bar absolute surface pressure, an 85% high gradient factor and a direct ascent at ', metric() ? '10 m/min.' : 'about 33 ft/min.');
    el('h3', 'Checking the calculator', host);
    paragraph('The original planner was checked against separate dives. Jason’s Shearwater archive held 141,140 samples from 191 dives. We replayed selected depth histories using the recorded gas and surface pressure, aligning readings by elapsed time. That gave us 7,589 comparison points across 31 dives.');
    paragraph('The original engine and ', ['DecoTengu', 'https://wrobell.dcmod.org/decotengu/'], ' agreed on the whole minutes of NDL at all 7,589 points under the same assumptions. Against the logged Shearwater readings, the model matched 362 points exactly and averaged 2.9 minutes higher.');
    paragraph('We also checked nine separate test cases with known inputs, including a zero-minute limit. These checks don’t establish conditions at Trinidad Lake.');
    el('h3', 'Software and license', host);
    paragraph('Planner version · ' + document.getElementById('edition-label').title);
    paragraph('The ', ['Trinidad Lake source code', 'https://github.com/xasmodeanx/diveplanner-trinidadco'], ' is available under the ', ['GNU General Public License v3', 'https://github.com/xasmodeanx/diveplanner-trinidadco/blob/main/LICENSE'], '.');
    paragraph('Three.js and OrbitControls draw the lake and move the camera. Lucide supplies icons. QR Code Generator creates the MySSI codes and jsQR reads photos on your device.');
  }
  return { mount, metric, length, about };
})();

// Each entry names an existing camera and an illustration on the local sheet.
// The caption is complete even when neither graphics path is available.
const FieldBook = (() => {
  const park = 'https://cpw.state.co.us/state-parks/trinidad-lake-state-park';
  const reservoir = 'https://www.spa.usace.army.mil/Missions/Civil-Works/Recreation/Trinidad-Lake/';
  const spots = [
    {
      stop: 4,
      art: 0,
      title: 'A tree full of fish',
      text: 'Look for a fork in the bare trunk. In our story a school of little fish slips between the branches.',
    },
    {
      stop: 3,
      art: 1,
      title: 'Catfish',
      text: 'Look for the long whiskers on either side of the mouth. The catfish rests between boulders.',
    },
    {
      stop: 5,
      art: 2,
      title: 'Two fins on a walleye',
      text: 'A walleye has two fins along its back. The front fin has stiff spines. Most rays in the second fin are soft.',
    },
    {
      stop: 3,
      art: 3,
      title: 'A crayfish close-up',
      text: 'Look for long antennae in the gaps under rocks. A crayfish has a pair of claws and a broad, segmented tail.',
    },
    {
      stop: 1,
      art: 4,
      title: 'The moving shore',
      text: 'Face north from South Shore. Look for the narrow spit east of the pin. Higher water can cover the tip.',
    },
    {
      stop: 0,
      art: 5,
      title: 'The South Shore track',
      text: 'The pale track runs along the water. Check the signs and the shoreline before you park.',
    },
    {
      stop: 1,
      art: 6,
      title: 'A marker on the surface',
      text: 'The red flag with a white stripe marks divers in the water.',
    },
  ];
  const stories = [
    {
      stop: 2, art: 4, title: 'Two colors of rock',
      text: 'Look for pale Trinidad sandstone and dark Pierre shale in the valley. The Purgatoire River cut through both. In the model, follow one pale band below the water.',
      source: ['Pierre shale', park],
    },
    {
      stop: 1, art: 6, title: 'A river runs through it',
      text: 'The lake holds water from the Purgatoire River. Trinidad Dam helps protect the city downstream from floods and stores water for irrigation.',
      source: ['Trinidad Dam', reservoir],
    },
    {
      stop: 0, art: 5, title: 'The streets of Sopris',
      text: 'Before the dam, families lived in the mining town of Sopris in this valley. The 1951 map shows streets, a school and a railroad where today you see the reservoir and its shores.',
      source: ['1951 map', 'https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/CO/24000/CO_Trinidad_401980_1951_24000_geo.pdf'],
    },
    {
      stop: 4, art: 0, title: 'A hiding place',
      text: 'Fish use cover to hide. The park lists a deep fish habitat farther west along South Shore. The tree you see here is part of our story.',
      source: ['fish habitat', park + '/trinidad-lake-state-park-park-highlights'],
    },
  ];
  const buddies = [
    {
      stop: 0, portrait: 'offer', title: 'An invitation in October',
      text: 'Bubbles here. I was brand new to diving when my instructor Wink invited me diving. I was worried about the cold. I didn’t have a drysuit. Wink said, “If you wear a wetsuit, I’ll wear a wetsuit.”',
    },
    {
      stop: 1, portrait: 'laugh', title: 'What I found out later',
      text: 'He always wears a wetsuit. He just wanted me to come diving.',
    },
    {
      stop: 4, art: 0, title: 'The classroom',
      text: 'Wink says there’s a school in that tree. I’m looking for a door. Then the whole school swims out.',
    },
    {
      stop: 3, light: true, title: 'A night dive in broad daylight',
      text: 'Try Lake water in the model. At 45 feet the light fades. By 60 feet I’m glad I brought my torch. A day dive and a night dive in one!',
    },
  ];
  return { spots, stories, buddies };
})();
if (typeof module !== 'undefined') module.exports = FieldBook;

// JB-180, JB-182. Each book shares the same manual controls and place focus.
// Only authored links are inserted, and the complete caption survives missing art.
function createFieldGuide(byId, visit, leave) {
  const books = {
    spot: ['Spotter’s guide', FieldBook.spots],
    tales: ['Lake history', FieldBook.stories],
    'dive-log': ['Meet Wink and Bubbles', FieldBook.buddies],
  };
  const panel = byId('journal');
  let book, index;
  function wording(entry) {
    return entry.light && CoveSettings.metric()
      ? entry.text.replace('45 feet', '13.7 metres').replace('60 feet', '18.3 metres')
      : entry.text;
  }
  function display(position) {
    index = position;
    const [title, pages] = books[book];
    const entry = pages[index];
    byId('folio').textContent = (book === 'dive-log' ? 'Bubbles’ dive log · ' : '') +
      (index + 1) + ' / ' + pages.length;
    byId('subject').textContent = entry.title;
    const caption = byId('caption');
    caption.textContent = wording(entry);
    if (entry.source) {
      const [phrase, url] = entry.source;
      const at = entry.text.indexOf(phrase);
      const link = document.createElement('a');
      link.textContent = phrase;
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      caption.replaceChildren(entry.text.slice(0, at), link, entry.text.slice(at + phrase.length));
    }
    const plate = panel.querySelector('.plate');
    plate.hidden = entry.art === undefined;
    if (!plate.hidden) plate.style.backgroundPositionY = (entry.art * 100) / 6 + '%';
    byId('memory').hidden = !entry.portrait;
    byId('memory').className = entry.portrait || '';
    byId('twilight').hidden = !entry.light;
    byId('earlier').disabled = index === 0;
    byId('later').textContent = index === pages.length - 1 ? 'Back to Shore guide' : 'Next';
    visit(entry.stop, title);
    byId('subject').focus({ preventScroll: true });
  }
  function close() {
    leave();
    byId(book).focus();
  }
  for (const id of Object.keys(books)) {
    byId(id).onclick = () => {
      book = id;
      display(0);
    };
  }
  byId('shelf').onclick = close;
  byId('earlier').onclick = () => { if (index > 0) display(index - 1); };
  byId('later').onclick = () => index + 1 === books[book][1].length ? close() : display(index + 1);
  byId('books').hidden = false;
  return {
    refreshUnits() {
      if (!panel.hidden && books[book]?.[1][index].light) {
        byId('caption').textContent = wording(books[book][1][index]);
      }
    },
  };
}

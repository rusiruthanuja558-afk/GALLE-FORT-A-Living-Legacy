import rawCredits from './photoCredits.json';
import type {
  ArchitecturalLayer,
  GalleryCategory,
  GalleryPhoto,
  LandmarkItem,
  LocalizedText,
  PhotoCredit,
  SectionLink,
  TimelineEvent,
  TravelTip,
  WalkingStop,
} from '../types';

export const PHOTO_CREDITS: Record<string, PhotoCredit> = rawCredits;

export const SECTION_LINKS: SectionLink[] = [
  { id: 'home', number: '01', label: { en: 'Home', si: 'මුල් පිටුව' } },
  { id: 'about', number: '02', label: { en: 'About Galle Fort', si: 'ගාලු කොටුව පිළිබඳ' } },
  { id: 'history', number: '03', label: { en: 'History & Heritage', si: 'ඉතිහාසය සහ උරුමය' } },
  { id: 'architecture', number: '04', label: { en: 'Architecture', si: 'ගෘහ නිර්මාණ ශිල්පය' } },
  { id: 'landmarks', number: '05', label: { en: 'Historical Landmarks', si: 'ඓතිහාසික ස්ථාන' } },
  { id: 'lighthouse', number: '06', label: { en: 'Lighthouse', si: 'ප්‍රදීපාගාරය' } },
  { id: 'dutch-hospital', number: '07', label: { en: 'Dutch Hospital', si: 'ලන්දේසි රෝහල' } },
  { id: 'clock-tower', number: '08', label: { en: 'Clock Tower', si: 'ඔරලෝසු කණුව' } },
  { id: 'ramparts', number: '09', label: { en: 'Ramparts & Ocean', si: 'කොටු පවුර සහ සයුර' } },
  { id: 'gallery', number: '10', label: { en: 'Gallery', si: 'ඡායාරූප ගැලරිය' } },
  { id: 'tourism', number: '11', label: { en: 'Travel Info', si: 'සංචාරක තොරතුරු' } },
  { id: 'contact', number: '12', label: { en: 'Location & Contact', si: 'ස්ථානය සහ සම්බන්ධතා' } },
];

export const PRIMARY_NAV_IDS = ['about', 'history', 'landmarks', 'gallery', 'tourism'] as const;

export const UI_COPY: Record<string, LocalizedText> = {
  brand: { en: 'Galle Fort', si: 'ගාලු කොටුව' },
  loadingLabel: { en: 'Loading Galle Fort Heritage', si: 'ගාලු කොටුව උරුමය විවෘත වෙමින් පවතී' },
  indexButton: { en: 'Chapters', si: 'පරිච්ඡේද' },
  close: { en: 'Close', si: 'වසන්න' },
  heroKicker: {
    en: 'Sri Lanka · UNESCO World Heritage Site · 1988',
    si: 'ශ්‍රී ලංකාව · යුනෙස්කෝ ලෝක උරුම නගරය · 1988',
  },
  heroTitle: { en: 'GALLE FORT', si: 'ගාලු කොටුව' },
  heroSubtitleEn: { en: 'A Living Legacy by the Ocean', si: 'සයුර අසබඩ ජීවමාන උරුමයක්' },
  heroSubtitleSi: {
    en: 'ගාලු කොටුව – ඉතිහාසය, උරුමය සහ සොඳුරු මතක',
    si: 'ඉතිහාසය, උරුමය සහ සොඳුරු මතක',
  },
  heroLead: {
    en: 'A UNESCO World Heritage fortified town on Sri Lanka’s southern cape where 17th-century coral bastions, European civic design, and South Asian life meet the Indian Ocean.',
    si: 'ශ්‍රී ලංකාවේ දකුණු වෙරළ තීරයේ ඉන්දියන් සාගරයට මුහුණ ලා පිහිටි යුනෙස්කෝ ලෝක උරුම නගරයකි. 17 වන සියවසේ කොරල් ගල් බලකොටු, යුරෝපීය ගෘහ නිර්මාණ ශිල්පය සහ දකුණු ආසියානු ජන ජීවිතය මෙහි සුසංයෝගීව පවතී.',
  },
  heroPrimaryCta: { en: 'Explore the Fort', si: 'කොටුව ගවේෂණය කරන්න' },
  heroSecondaryCta: { en: 'View Gallery', si: 'ඡායාරූප ගැලරිය' },
  scrollCue: { en: 'Scroll to begin', si: 'පහළට යන්න' },
  aboutKicker: { en: '02 · About Galle Fort', si: '02 · ගාලු කොටුව පිළිබඳ' },
  aboutHeading: {
    en: 'Centuries of maritime history carved in coral stone',
    si: 'කොරල් ගලින් කැටයම් වූ සියවස් ගණනක නාවික ඉතිහාසය',
  },
  aboutBodyOne: {
    en: 'Situated in the Bay of Galle on the southwest coast of Sri Lanka, Galle Fort occupies a rocky promontory roughly 36 hectares in area. First fortified by Portuguese sailors in 1588 and extensively rebuilt by the Dutch East India Company (VOC) from 1640 onward, it remains the best-preserved example of a European-built fortified town in South and Southeast Asia.',
    si: 'ශ්‍රී ලංකාවේ නිරිතදිග වෙරළේ ගාලු බොක්ක ආශ්‍රිතව හෙක්ටයාර 36 ක පමණ භූමි භාගයක පිහිටි ගාලු කොටුව, 1588 දී පෘතුගීසීන් විසින් මුලින්ම ගොඩනඟන ලද අතර 1640 සිට ලන්දේසි පෙරදිග ඉන්දීය වෙළඳ සමාගම (VOC) විසින් පුළුල් ලෙස ප්‍රතිසංස්කරණය කරන ලදී. එය දකුණු හා අග්නිදිග ආසියාවේ හොඳම සංරක්ෂිත යුරෝපීය බලකොටු නගරය ලෙස සැලකේ.',
  },
  aboutBodyTwo: {
    en: 'Inscribed on the UNESCO World Heritage List in 1988 under Criterion iv, the fort is not a silent ruin. Families, artisans, bookshops, mosques, churches, schools, and a working post office share the quiet street grid originally laid out over three centuries ago.',
    si: '1988 දී යුනෙස්කෝ ලෝක උරුම ලැයිස්තුවට ඇතුළත් කරන ලද ගාලු කොටුව අදටත් ජීවමාන නගරයකි. පවුල්, කලාකරුවන්, පොත් හල්, පල්ලි, පාසල් සහ ක්‍රියාකාරී තැපැල් කාර්යාලයක් වසර තුන්සියයකට පෙර නිර්මාණය කළ මාර්ග පද්ධතිය තුළ දිනපතා ක්‍රියාත්මක වේ.',
  },
  aboutAerialCaption: {
    en: 'Aerial perspective of the Galle Fort peninsula, terracotta rooftops, and surrounding coral ramparts.',
    si: 'ගාලු කොටුව අර්ධද්වීපය, උළු සෙවිලි කළ වහලවල් සහ වටකරගත් කොරල් ගල් කොටු පවුරේ ගුවන් දසුනක්.',
  },
  historyKicker: { en: '03 · History & Heritage', si: '03 · ඉතිහාසය සහ උරුමය' },
  historyHeading: {
    en: 'From spice-route anchorage to World Heritage town',
    si: 'කුළුබඩු මාර්ගයේ වරායේ සිට ලෝක උරුම නගරය දක්වා',
  },
  historyLead: {
    en: 'Every bastion and archway records a distinct chapter of Portuguese, Dutch, British, and Sri Lankan stewardship.',
    si: 'සෑම බලකොටු අට්ටාලයක්ම සහ දොරටුවක්ම පෘතුගීසි, ලන්දේසි, බ්‍රිතාන්‍ය සහ ශ්‍රී ලාංකික ඉතිහාසයේ වෙනස් පරිච්ඡේදයක් සටහන් කරයි.',
  },
  archKicker: { en: '04 · Architecture', si: '04 · ගෘහ නිර්මාණ ශිල්පය' },
  archHeading: {
    en: 'European military geometry shaped for the monsoon',
    si: 'මෝසම් දේශගුණයට ගැලපෙන ලෙස හැඩගැසුණු යුරෝපීය ගෘහ නිර්මාණ ශිල්පය',
  },
  archLead: {
    en: 'Thick coral-and-granite masonry, deep colonnaded verandahs, stepped gables, and subterranean storm sewers fused Dutch engineering with tropical craftsmanship.',
    si: 'ඝන කොරල් හා කළුගල් බැමි, පුළුල් කුළුණු සහිත ආලින්ද, අලංකාර ගේබල් වහලවල් සහ භූගත ජල බැස යාමේ පද්ධති ලන්දේසි ඉංජිනේරු ශිල්පය සහ දේශීය කලා කෞශල්‍යය ඒකාබද්ධ කරයි.',
  },
  landmarksKicker: { en: '05 · Historical Landmarks', si: '05 · ඓතිහාසික ස්ථාන' },
  landmarksHeading: {
    en: 'Six defining monuments inside the ramparts',
    si: 'කොටු පවුර තුළ පිහිටි ප්‍රධාන ඓතිහාසික ස්ථාන',
  },
  landmarksLead: {
    en: 'Select any landmark panel below to examine its architecture, date, and enduring place in Galle Fort.',
    si: 'පහත ඕනෑම ඓතිහාසික ස්ථානයක් තෝරාගෙන එහි ගෘහ නිර්මාණ ලක්ෂණ සහ ඉතිහාසය ගවේෂණය කරන්න.',
  },
  lighthouseKicker: { en: '06 · Galle Lighthouse', si: '06 · ගාලු ප්‍රදීපාගාරය' },
  lighthouseHeading: {
    en: 'Guiding vessels past Utrecht Bastion since 1848',
    si: '1848 සිට යූට්‍රෙක්ට් බලකොටුව අසලින් නෞකාවන්ට මග පෙන්වන ප්‍රදීපාගාරය',
  },
  lighthouseBody: {
    en: 'Sri Lanka’s oldest light station originally opened in 1848 as a 24.5-metre cast-iron tower erected by British engineers. After a catastrophic fire destroyed it in 1934, the present 26.5-metre concrete tower rose beside Utrecht Bastion in 1939 and still warns mariners entering Galle Harbour.',
    si: 'ශ්‍රී ලංකාවේ පැරණිතම ප්‍රදීපාගාර ස්ථානය 1848 දී බ්‍රිතාන්‍ය ඉංජිනේරුවන් විසින් මීටර් 24.5 ක් උස වාත්තු යකඩ කුළුණක් ලෙස ආරම්භ කරන ලදී. 1934 දී ඇති වූ ගින්නකින් එය විනාශ වීමෙන් පසු, වර්තමාන මීටර් 26.5 ක් උස සුදු පැහැති කොන්ක්‍රීට් ප්‍රදීපාගාරය 1939 දී යූට්‍රෙක්ට් අට්ටාලය මත ඉදිකරන ලදී.',
  },
  hospitalKicker: { en: '07 · Old Dutch Hospital', si: '07 · පැරණි ලන්දේසි රෝහල' },
  hospitalHeading: {
    en: 'A 17th-century coastal sanctuary of arches and courtyards',
    si: 'ආරුක්කු සහ මැද මිදුල් සහිත 17 වන සියවසේ වෙරළබඩ උරුමය',
  },
  hospitalBody: {
    en: 'Built by the Dutch East India Company in the late 17th century (c. 1677–1680s) beside the inner bay to nurse officers and sailors arriving off spice fleets, the long two-storey colonnade catches the Indian Ocean breeze along every corridor. After decades as colonial offices, it was carefully restored and reopened in 2014 as a lively dining and craft precinct.',
    si: 'කුළුබඩු නෞකාවලින් පැමිණි නිලධාරීන්ට සහ නාවිකයින්ට ප්‍රතිකාර කිරීම සඳහා 17 වන සියවසේ අගභාගයේදී (1677–1680 දශකය) ලන්දේසි වෙළඳ සමාගම විසින් ඉදිකරන ලද මෙම දෙමහල් ගොඩනැගිල්ල සාගර සුළං හොඳින් හමා එන පරිදි නිර්මාණය කර ඇත. පසුව රජයේ කාර්යාල ලෙස භාවිත වූ මෙය 2014 දී ප්‍රතිසංස්කරණය කර ආපනශාලා සහ අත්කම් කලාපයක් ලෙස යළි විවෘත කරන ලදී.',
  },
  clockKicker: { en: '08 · Galle Clock Tower', si: '08 · ගාලු ඔරලෝසු කණුව' },
  clockHeading: {
    en: 'The Anthonisz monument overlooking Moon Bastion',
    si: 'සඳ බලකොටුව අසල නැගී සිටින ඇන්තෝනිස් ඔරලෝසු කණුව',
  },
  clockBody: {
    en: 'Completed in 1883 at a height of 25.3 metres near the historic Main Gate and Moon Bastion, the stone clock tower was funded by public subscription to honour Dr. Peter Daniel Anthonisz, a respected colonial surgeon born in Galle. Its original clock mechanism was generously donated by Samson Rajapakse.',
    si: '1883 දී මීටර් 25.3 ක උසකින් සඳ බලකොටුව (Moon Bastion) සහ ප්‍රධාන දොරටුව අසල ඉදිකරන ලද මෙම ශෛලමය ඔරලෝසු කණුව, ගාල්ලේ උපන් කීර්තිමත් ශල්‍ය වෛද්‍ය පීටර් ඩැනියෙල් ඇන්තෝනිස් මහතාට උපහාර පිණිස මහජන ආධාරයෙන් නිර්මාණය කරන ලදී. එහි මුල් ඔරලෝසු යන්ත්‍රය සැම්සන් රාජපක්ෂ මහතා විසින් පරිත්‍යාග කරන ලදී.',
  },
  rampartsKicker: { en: '09 · Ramparts & Ocean Views', si: '09 · කොටු පවුර සහ ඉන්දියන් සාගර දසුන්' },
  rampartsHeading: {
    en: 'Where coral fortifications meet the twilight horizon',
    si: 'කොරල් ගල් පවුර සහ සැන්දෑ සාගර ක්ෂිතිජය හමුවන තැන',
  },
  rampartsBody: {
    en: 'Fourteen interconnected bastions—including Flag Rock, Neptune, Star, Sun, Moon, Aeolus, Zwart, and Utrecht—ring the peninsula with broad grass-topped walkways. At sunset, locals and travellers gather above the surf along Flag Rock Bastion as the sky deepens to amber and indigo over the Indian Ocean.',
    si: 'ෆ්ලැග් රොක්, නෙප්චූන්, ස්ටාර්, සන්, මූන්, ඊඕලස්, ස්වාර්ට් සහ යූට්‍රෙක්ට් ඇතුළු බලකොටු අට්ටාල 14 කින් සමන්විත කොටු පවුර අර්ධද්වීපය වටා පුළුල් ඇවිදින මංතීරුවක් නිර්මාණය කරයි. සැන්දෑ සමයේදී ඉන්දියන් සාගරයේ හිරු බැස යන සුන්දර දසුන් නැරඹීමට ෆ්ලැග් රොක් අට්ටාලය අසල ජනතාව එක්රැස් වෙති.',
  },
  galleryKicker: { en: '10 · Photography Gallery', si: '10 · ඡායාරූප ගැලරිය' },
  galleryHeading: {
    en: 'Verified photographs of Galle Fort',
    si: 'ගාලු කොටුවේ සැබෑ ඡායාරූප එකතුව',
  },
  galleryLead: {
    en: 'Every image is a real photograph sourced from Wikimedia Commons under open licences. Hover any moving track to pause, filter by subject, or click any frame for full-screen viewing and photographer credits.',
    si: 'මෙහි ඇති සෑම ඡායාරූපයක්ම විකිමීඩියා කොමන්ස් (Wikimedia Commons) වෙතින් ලබාගත් සැබෑ ඡායාරූප වේ. චලනය වන තීරුව නැවැත්වීමට ඒ මතට මූසිකය ගෙන යන්න, නැතහොත් පූර්ණ තිර දසුන සහ ඡායාරූප ශිල්පී තොරතුරු බැලීමට ක්ලික් කරන්න.',
  },
  galleryAttributionNote: {
    en: 'Real photography · Open licences via Wikimedia Commons',
    si: 'සැබෑ ඡායාරූප · විකිමීඩියා කොමන්ස් විවෘත බලපත්‍ර',
  },
  tourismKicker: { en: '11 · Tourism & Travel Information', si: '11 · සංචාරක සහ ගමන් තොරතුරු' },
  tourismHeading: {
    en: 'Planning a respectful visit inside a living fort',
    si: 'ජීවමාන උරුම නගරයක් තුළ ගෞරවනීය සංචාරයක් සැලසුම් කිරීම',
  },
  tourismLead: {
    en: 'Galle Fort is freely open on foot year-round. Follow the suggested heritage loop or review essential practical guidance before you arrive.',
    si: 'ගාලු කොටුව වසර පුරාම පයින් ගමන් කිරීම සඳහා නොමිලේ විවෘතව පවතී. පහත යෝජිත උරුම ගමන් මාර්ගය සහ ප්‍රායෝගික උපදෙස් අනුගමනය කරන්න.',
  },
  contactKicker: { en: '12 · Location & Contact', si: '12 · ස්ථානය සහ සම්බන්ධතා' },
  contactHeading: {
    en: 'Find Galle Fort & send an inquiry',
    si: 'ගාලු කොටුව වෙත පැමිණෙන්න සහ විමසීම් යොමු කරන්න',
  },
  contactLead: {
    en: 'Positioned 120 km south of Colombo along the Southern Expressway (E01) and the scenic coastal railway line.',
    si: 'දක්ෂිණ අධිවේගී මාර්ගය (E01) සහ සුන්දර වෙරළබඩ දුම්රිය මාර්ගය ඔස්සේ කොළඹ සිට කිලෝමීටර 120 ක් දකුණින් පිහිටා ඇත.',
  },
  formName: { en: 'Full name', si: 'සම්පූර්ණ නම' },
  formEmail: { en: 'Email address', si: 'විද්‍යුත් තැපැල් ලිපිනය' },
  formTopic: { en: 'Topic', si: 'විෂය' },
  formMessage: { en: 'Message', si: 'පණිවිඩය' },
  formSubmit: { en: 'Send Inquiry', si: 'විමසීම යවන්න' },
  formReset: { en: 'Send Another Message', si: 'තවත් පණිවිඩයක් යවන්න' },
  creditsTitle: { en: 'Photography Attribution', si: 'ඡායාරූප හිමිකම් සහ ස්තූතිය' },
  footerCopy: {
    en: 'Galle Fort Heritage · Educational & Cultural Showcase · Southern Province, Sri Lanka',
    si: 'ගාලු කොටුව උරුමය · අධ්‍යාපනික හා සංස්කෘතික ප්‍රදර්ශනය · දකුණු පළාත, ශ්‍රී ලංකාව',
  },
  openSourceLabel: { en: 'Wikimedia Commons Source', si: 'විකිමීඩියා කොමන්ස් මූලාශ්‍රය' },
};

export const HERO_FACTS = [
  {
    value: '1588',
    label: { en: 'First fortified by Portugal', si: 'පෘතුගීසීන් මුල් බලකොටුව ඉදිකළ වසර' },
  },
  {
    value: '1640',
    label: { en: 'Dutch VOC expansion began', si: 'ලන්දේසි (VOC) පුළුල් කිරීම ඇරඹි වසර' },
  },
  {
    value: '36 ha',
    label: { en: 'Protected walled peninsula', si: 'ආරක්ෂිත කොටු පවුර තුළ භූමි ප්‍රමාණය' },
  },
  {
    value: '1988',
    label: { en: 'UNESCO World Heritage inscription', si: 'යුනෙස්කෝ ලෝක උරුමයක් වූ වසර' },
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1505',
    era: { en: 'First Contact', si: 'පළමු හමුවීම' },
    title: {
      en: 'Portuguese sailors land at Galle',
      si: 'පෘතුගීසි නාවිකයින් ගාල්ලට ගොඩබැසීම',
    },
    description: {
      en: 'Lourenço de Almeida’s fleet sheltered in the natural bay of Galle during a storm, establishing early Portuguese maritime ties with southern Sri Lanka.',
      si: 'කුණාටුවකට හසු වූ ලොරෙන්සෝ ද අල්මේදාගේ නෞකා ගාලු ස්වභාවික බොක්කට සේන්දු වීමත් සමඟ දකුණු ශ්‍රී ලංකාව සමඟ පෘතුගීසි සබඳතා ඇරඹුණි.',
    },
    photo: 'ocean-view.jpg',
  },
  {
    year: '1588',
    era: { en: 'Portuguese Era', si: 'පෘතුගීසි යුගය' },
    title: {
      en: 'Santa Cruz earth-and-palisade fort',
      si: 'සැන්ටා කෲස් මුල් බලකොටුව',
    },
    description: {
      en: 'Portuguese forces constructed an initial fortified outpost named Santa Cruz on the rocky headland guarding the harbour entrance.',
      si: 'වරාය පිවිසුම ආරක්ෂා කිරීම සඳහා පෘතුගීසීන් විසින් සැන්ටා කෲස් නමින් මූලික බලකොටුව ඉදිකරන ලදී.',
    },
    photo: 'neptune-bastion.jpg',
  },
  {
    year: '1640',
    era: { en: 'Dutch VOC Era', si: 'ලන්දේසි (VOC) යුගය' },
    title: {
      en: 'VOC captures and rebuilds Galle Fort',
      si: 'ලන්දේසීන් ගාලු කොටුව අත්පත් කර ගැනීම',
    },
    description: {
      en: 'On 13 March 1640, forces of the Dutch East India Company captured Galle. Over the next century they built the monumental granite and coral-stone ramparts, 14 bastions, and planned street grid that endure today.',
      si: '1640 මාර්තු 13 වන දින ලන්දේසි පෙරදිග ඉන්දීය වෙළඳ සමාගම ගාලු කොටුව අත්පත් කරගත්හ. ඉන්පසු කළුගල් සහ කොරල් ගල් කොටු පවුරු, අට්ටාල 14 සහ සැලසුම් කළ මාර්ග පද්ධතිය ඔවුන් විසින් ඉදිකරන ලදී.',
    },
    photo: 'ramparts-main.jpg',
  },
  {
    year: '1668',
    era: { en: 'VOC Trade Hub', si: 'VOC වෙළඳ මධ්‍යස්ථානය' },
    title: {
      en: 'Old Gate & spice warehouses rise',
      si: 'පැරණි දොරටුව සහ කුළුබඩු ගබඩා',
    },
    description: {
      en: 'Inscribed with the date 1668, the Old Gate linked the fortified town to the busy harbour and VOC spice warehouses—including the building now housing the National Maritime Museum.',
      si: '1668 දිනය කැටයම් කළ පැරණි දොරටුව මගින් කොටු නගරය වරාය සහ වර්තමාන ජාතික සමුද්‍ර කෞතුකාගාරය පිහිටි පැරණි කුළුබඩු ගබඩාව සමඟ සම්බන්ධ කරන ලදී.',
    },
    photo: 'old-gate.jpg',
  },
  {
    year: '1755',
    era: { en: 'Civic Heritage', si: 'ආගමික උරුමය' },
    title: {
      en: 'Consecration of the Groote Kerk',
      si: 'ලන්දේසි ප්‍රතිසංස්කරණ පල්ලිය විවෘත කිරීම',
    },
    description: {
      en: 'The Dutch Reformed Church (Groote Kerk) opened on 24 August 1755 on Church Street, famed for its high barrel-vaulted ceiling, carved ebony pulpit, and floor paved with inscribed Dutch tombstones.',
      si: '1755 අගෝස්තු 24 වන දින චර්ච් වීදියේදී විවෘත කරන ලද ලන්දේසි ප්‍රතිසංස්කරණ පල්ලිය (Groote Kerk) එහි උස වහලය, කළුවර දැව දේශනාසනය සහ කැටයම් කළ සොහොන් ගල් පුවරු සඳහා ප්‍රසිද්ධය.',
    },
    photo: 'church-dutch-reformed.jpg',
  },
  {
    year: '1796',
    era: { en: 'British Era', si: 'බ්‍රිතාන්‍ය යුගය' },
    title: {
      en: 'Peaceful handover to Britain',
      si: 'බ්‍රිතාන්‍ය පාලනය යටතට පත්වීම',
    },
    description: {
      en: 'Britain assumed control of Galle Fort in 1796, retaining the ramparts intact as the administrative centre of the Southern Province and later carving the British Royal Coat of Arms above the Old Gate.',
      si: '1796 දී බ්‍රිතාන්‍යයන් ගාලු කොටුවේ පාලනය භාරගත් අතර, දකුණු පළාතේ පරිපාලන මධ්‍යස්ථානය ලෙස කොටු පවුරු නොවෙනස්ව පවත්වාගෙන යමින් පැරණි දොරටුව මත බ්‍රිතාන්‍ය රාජකීය ලාංඡනය එක් කළහ.',
    },
    photo: 'clock-tower-wide.jpg',
  },
  {
    year: '1939',
    era: { en: 'Maritime Beacon', si: 'නාවික ප්‍රදීපය' },
    title: {
      en: 'Present Galle Lighthouse completed',
      si: 'වර්තමාන ගාලු ප්‍රදීපාගාරය ඉදිකිරීම',
    },
    description: {
      en: 'Replacing the 1848 cast-iron lighthouse lost to fire in 1934, the 26.5-metre white concrete tower was built on Utrecht Bastion and continues operating along the southern coast.',
      si: '1934 ගින්නෙන් විනාශ වූ 1848 ප්‍රදීපාගාරය වෙනුවට යූට්‍රෙක්ට් අට්ටාලය මත මීටර් 26.5 ක් උස සුදු කොන්ක්‍රීට් ප්‍රදීපාගාරය 1939 දී ඉදිකරන ලදී.',
    },
    photo: 'hero-lighthouse.jpg',
  },
  {
    year: '1988',
    era: { en: 'World Heritage', si: 'ලෝක උරුමය' },
    title: {
      en: 'UNESCO World Heritage inscription',
      si: 'යුනෙස්කෝ ලෝක උරුමයක් ලෙස නම් කිරීම',
    },
    description: {
      en: 'UNESCO inscribed the Old Town of Galle and its Fortifications as a World Heritage Site, recognising the living fusion of European architectural styles and South Asian traditions.',
      si: 'යුරෝපීය ගෘහ නිර්මාණ ශිල්පය සහ දකුණු ආසියානු සම්ප්‍රදායන්ගේ සජීවී සම්මිශ්‍රණය අගයමින් යුනෙස්කෝ සංවිධානය ගාලු කොටුව ලෝක උරුමයක් ලෙස නම් කරන ලදී.',
    },
    photo: 'aerial-peninsula.jpg',
  },
];

export const ARCHITECTURAL_LAYERS: ArchitecturalLayer[] = [
  {
    id: 'rampart-engineering',
    number: '01',
    title: {
      en: 'Coral Stone & Granite Fortifications',
      si: 'කොරල් ගල් සහ කළුගල් බලකොටු බැමි',
    },
    period: { en: '1640–1720 · VOC Engineering', si: '1640–1720 · VOC ඉංජිනේරු ශිල්පය' },
    summary: {
      en: 'Massive double-faced curtain walls bonded with lime mortar made from crushed coral and sea shells resist both siege fire and relentless monsoon waves.',
      si: 'කොරල් ගල් සහ සිප්පිකටු හුණු බදාමෙන් බැඳ ඇති ඝන කොටු පවුරු ප්‍රහාරවලට මෙන්ම දැඩි මෝසම් සාගර රළ පහරටද ඔරොත්තු දෙන ලෙස නිර්මාණය කර ඇත.',
    },
    detail: {
      en: 'Earth embankments sit inside the outer stone walls to absorb impact and form elevated seaside promenades around Star, Aeolus, and Neptune bastions.',
      si: 'පිටත ගල් බැමි ඇතුළත පස් බැමි පිහිටා ඇති අතර ඒවා මතින් ස්ටාර්, ඊඕලස් සහ නෙප්චූන් අට්ටාල දක්වා දිවෙන ඇවිදින මංතීරු නිර්මාණය වී ඇත.',
    },
    photo: 'star-bastion.jpg',
  },
  {
    id: 'dutch-verandahs',
    number: '02',
    title: {
      en: 'Colonnaded Verandahs & Townhouses',
      si: 'කුළුණු සහිත ආලින්ද සහ ලන්දේසි නිවාස',
    },
    period: { en: '17th–18th c. · Domestic Grid', si: '17–18 සියවස් · නගර නිවාස' },
    summary: {
      en: 'Low-slung single-storey residences feature wide shaded verandahs, round Tuscan columns, carved teak doors, and terracotta half-round roof tiles.',
      si: 'පුළුල් සෙවනැලි ආලින්ද, වටකුරු කුළුණු, කැටයම් කළ තේක්ක දොරවල් සහ සිංහල උළු වහලවල් පැරණි ලන්දේසි නිවාසවල අනන්‍යතාවයයි.',
    },
    detail: {
      en: 'Narrow orthogonal lanes channel sea breezes inward while thick coral walls keep interior courtyards noticeably cooler than the midday coast.',
      si: 'සෘජු පටු වීදි මගින් මුහුදු සුළං නගරය තුළට ගලා එන අතර ඝන කොරල් බිත්ති නිවාස ඇතුළත සිසිල්ව තබා ගැනීමට උපකාරී වේ.',
    },
    photo: 'streets-alley.jpg',
  },
  {
    id: 'british-gothic',
    number: '03',
    title: {
      en: 'Victorian Gothic & Civic Additions',
      si: 'වික්ටෝරියානු ගොතික් සහ බ්‍රිතාන්‍ය ඉදිකිරීම්',
    },
    period: { en: '1796–1948 · British Period', si: '1796–1948 · බ්‍රිතාන්‍ය යුගය' },
    summary: {
      en: 'The British adapted the fort gently, adding landmark stone civic structures such as the Anthonisz Clock Tower, All Saints’ Anglican Church, and the refined Amangalla facade.',
      si: 'බ්‍රිතාන්‍යයන් විසින් කොටුවේ මුල් සැලැස්ම ආරක්ෂා කරමින් ඇන්තෝනිස් ඔරලෝසු කණුව, ඕල් සේන්ට්ස් පල්ලිය සහ අමන්ගල්ලා ගොඩනැගිල්ල වැනි ස්මාරක එක් කරන ලදී.',
    },
    detail: {
      en: 'Cruciform Gothic Revival stonework at All Saints’ Church (1871) blends stained-glass lancets with locally carved timber pews.',
      si: '1871 දී ඉදිකළ ඕල් සේන්ට්ස් දේවස්ථානයේ වර්ණවත් වීදුරු ජනෙල් සහ දේශීය කැටයම් දැව ආසන ගොතික් නිර්මාණ ශිල්පයට කදිම නිදසුනකි.',
    },
    photo: 'church-all-saints.jpg',
  },
  {
    id: 'plural-heritage',
    number: '04',
    title: {
      en: 'Living Multi-Faith Architecture',
      si: 'බහු-ආගමික සහජීවන ගෘහ නිර්මාණ',
    },
    period: { en: '18th–20th c. · Living Community', si: '18–20 සියවස් · ජීවමාන ප්‍රජාව' },
    summary: {
      en: 'Inside a few hundred metres stand a 1755 Dutch Reformed Church, an 1871 Anglican Church, a Buddhist temple, and the whitewashed baroque-styled Meeran Jumma Mosque (1904).',
      si: 'මීටර් කිහිපයක් ඇතුළත 1755 ලන්දේසි පල්ලිය, 1871 ඕල් සේන්ට්ස් දේවස්ථානය, බෞද්ධ විහාරස්ථානය සහ 1904 මීරාන් ජුම්මා මස්ජිදය එකට පිහිටා ඇත.',
    },
    detail: {
      en: 'This compact architectural coexistence reflects centuries of coastal trade linking Sri Lanka, Arabia, Southeast Asia, and Europe.',
      si: 'මෙම සමීප ස්ථානගත වීම ශ්‍රී ලංකාව, අරාබිය, අග්නිදිග ආසියාව සහ යුරෝපය යා කළ සියවස් ගණනක වෙළඳ සබඳතා පිළිබිඹු කරයි.',
    },
    photo: 'mosque-meeran.jpg',
  },
];

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'old-gate',
    year: '1668',
    title: { en: 'The Old Gate', si: 'පැරණි දොරටුව' },
    subtitle: { en: 'Historic Harbour Entrance', si: 'ඓතිහාසික වරාය පිවිසුම' },
    description: {
      en: 'Originally the fort’s primary entryway from the harbour piers, the Old Gate preserves two competing colonial emblems: the carved VOC coat of arms flanked by cockerels on the inside face (dated 1668) and the British Royal Coat of Arms (“Dieu et mon droit”) on the exterior.',
      si: 'මුලින්ම වරාය දෙසින් කොටුවට ඇතුළු වන ප්‍රධාන දොරටුව වූ මෙහි ඇතුළත පැත්තේ 1668 දිනැති VOC ලාංඡනයත්, පිටත පැත්තේ බ්‍රිතාන්‍ය රාජකීය ලාංඡනයත් අදටත් දැකගත හැකිය.',
    },
    highlight: {
      en: 'Dual Dutch & British stone reliefs',
      si: 'ලන්දේසි සහ බ්‍රිතාන්‍ය ශෛලමය කැටයම්',
    },
    photo: 'old-gate.jpg',
  },
  {
    id: 'groote-kerk',
    year: '1755',
    title: { en: 'Dutch Reformed Church', si: 'ලන්දේසි ප්‍රතිසංස්කරණ පල්ලිය' },
    subtitle: { en: 'Groote Kerk · Church Street', si: 'ග්‍රූට් කර්ක් · චර්ච් වීදිය' },
    description: {
      en: 'Set beside the historic 1832 Galle Library, the Groote Kerk is one of Sri Lanka’s oldest Protestant churches. Its cruciform whitewashed exterior features curving Dutch gables while the interior floor is inlaid with centuries-old family tombstones.',
      si: '1832 දී පිහිටුවන ලද ගාලු පුස්තකාලය අසල පිහිටි මෙම දේවස්ථානය ශ්‍රී ලංකාවේ පැරණිතම ප්‍රොතෙස්තන්ත දේවස්ථාන අතරින් එකකි. එහි ඇතුළත බිම පැරණි ලන්දේසි සොහොන් ගල් පුවරුවලින් සමන්විත වේ.',
    },
    highlight: {
      en: 'Beside the 1832 Galle Library',
      si: '1832 ගාලු පුස්තකාලය අසල පිහිටා ඇත',
    },
    photo: 'church-dutch-reformed.jpg',
  },
  {
    id: 'all-saints',
    year: '1871',
    title: { en: "All Saints' Church", si: 'ඕල් සේන්ට්ස් දේවස්ථානය' },
    subtitle: { en: 'Anglican Gothic Revival', si: 'ඇන්ග්ලිකන් ගොතික් නිර්මාණය' },
    description: {
      en: 'Consecrated on 21 February 1871 and designed by architect James G. Smither, this serene Anglican church is constructed of coral stone and lime mortar with stained-glass windows and deeply crafted Burmese teak interiors.',
      si: '1871 පෙබරවාරි 21 වන දින කැපකරන ලද මෙම ඇන්ග්ලිකන් දේවස්ථානය කොරල් ගල් සහ හුණු බදාමෙන් නිමවා ඇති අතර අලංකාර වීදුරු ජනෙල් සහ බුරුම තේක්ක කැටයම් වලින් සමන්විතය.',
    },
    highlight: {
      en: 'Designed by J.G. Smither',
      si: 'ජේ. ජී. ස්මිතර්ගේ නිර්මාණයක්',
    },
    photo: 'church-all-saints.jpg',
  },
  {
    id: 'meeran-mosque',
    year: '1904',
    title: { en: 'Meeran Jumma Mosque', si: 'මීරාන් ජුම්මා මස්ජිදය' },
    subtitle: { en: 'Coastal Baroque Facade', si: 'වෙරළබඩ සුදු පැහැති ගොඩනැගිල්ල' },
    description: {
      en: 'Framed immediately behind Galle Lighthouse, the gleaming white Meeran Jumma Mosque was rebuilt in its current form in 1904. Its twin corner turrets and arched balconies blend South Indian, Islamic, and Dutch colonial aesthetics.',
      si: 'ගාලු ප්‍රදීපාගාරය පිටුපසින් දිස්වන සුදු පැහැති මීරාන් ජුම්මා මස්ජිදය 1904 දී වර්තමාන ස්වරූපයෙන් ප්‍රතිනිර්මාණය කරන ලදී. එය ඉස්ලාමීය, දකුණු ඉන්දියානු සහ යටත්විජිත ගෘහ නිර්මාණ ලක්ෂණ එක් කරයි.',
    },
    highlight: {
      en: 'Iconic backdrop to the Lighthouse',
      si: 'ප්‍රදීපාගාරය පසුබිමේ පිහිටි සුන්දර දසුන',
    },
    photo: 'mosque-meeran.jpg',
  },
  {
    id: 'dutch-warehouse',
    year: '1669',
    title: { en: 'Former Dutch Warehouse', si: 'පැරණි ලන්දේසි ගබඩාව' },
    subtitle: { en: 'National Maritime Museum', si: 'ජාතික සමුද්‍ර කෞතුකාගාරය' },
    description: {
      en: 'Stretching directly behind the Old Gate, the long two-storey VOC warehouse bears the carved 1669 (ANNO MDCLXIX) stone emblem and stored cinnamon, cardamom, and naval supplies awaiting shipment to Europe. It now houses the National Maritime Museum.',
      si: 'පැරණි දොරටුවට යාබදව පිහිටි මෙම දිගු දෙමහල් VOC ගබඩාවේ 1669 (ANNO MDCLXIX) ශෛලමය ලාංඡනය කැටයම් කර ඇති අතර එය යුරෝපයට යැවීමට නියමිත කුළුබඩු ගබඩා කිරීමට භාවිත කරන ලදී.',
    },
    highlight: {
      en: 'Carved 1669 VOC stone crest',
      si: '1669 කැටයම් කළ VOC ශෛලමය ලාංඡනය',
    },
    photo: 'warehouse-dutch.jpg',
  },
  {
    id: 'amangalla',
    year: '1684',
    title: { en: 'Amangalla (New Oriental Hotel)', si: 'අමන්ගල්ලා ගොඩනැගිල්ල' },
    subtitle: { en: 'Former Dutch Command Headquarters', si: 'පැරණි ලන්දේසි අණදෙන මූලස්ථානය' },
    description: {
      en: 'Built in 1684 as the residence and offices of the Dutch commander and garrison, this three-storey limestone building later operated as the historic New Oriental Hotel from 1865 onward, welcoming steamship travellers arriving at Galle Harbour.',
      si: '1684 දී ලන්දේසි අණදෙන නිලධාරියාගේ නිල නිවස සහ කාර්යාලය ලෙස ඉදිකරන ලද මෙම තෙමහල් ගොඩනැගිල්ල පසුව 1865 සිට ඓතිහාසික නිව් ඔරියන්ටල් හෝටලය ලෙස පවත්වාගෙන යන ලදී.',
    },
    highlight: {
      en: 'Continuous hospitality since 1865',
      si: '1865 සිට අඛණ්ඩව පවත්නා උරුමය',
    },
    photo: 'dutch-colonial-amangalla.jpg',
  },
];

export const LIGHTHOUSE_SPECS = [
  { label: { en: 'Original Station', si: 'මුල් ප්‍රදීපාගාරය' }, value: '1848' },
  { label: { en: 'Present Tower', si: 'වර්තමාන කුළුණ' }, value: '1939' },
  { label: { en: 'Tower Height', si: 'කුළුණේ උස' }, value: '26.5 m' },
  { label: { en: 'Bastion Site', si: 'පිහිටි අට්ටාලය' }, value: { en: 'Utrecht', si: 'යූට්‍රෙක්ට්' } },
];

export const CLOCK_TOWER_SPECS = [
  { label: { en: 'Completed', si: 'නිමකළ වසර' }, value: '1883' },
  { label: { en: 'Height', si: 'උස' }, value: '25.3 m' },
  { label: { en: 'Bastion', si: 'අට්ටාලය' }, value: { en: 'Moon', si: 'සඳ අට්ටාලය' } },
  { label: { en: 'Dedicated To', si: 'කැපකරන ලද්දේ' }, value: { en: 'Dr. P. D. Anthonisz', si: 'වෛද්‍ය ඇන්තෝනිස්' } },
];

export const GALLERY_CATEGORIES: { id: GalleryCategory; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Photographs', si: 'සියලු ඡායාරූප' } },
  { id: 'aerial', label: { en: 'Aerial', si: 'ගුවන් දසුන්' } },
  { id: 'landmarks', label: { en: 'Landmarks', si: 'ස්මාරක' } },
  { id: 'ramparts', label: { en: 'Ramparts & Ocean', si: 'කොටු පවුර' } },
  { id: 'architecture', label: { en: 'Architecture', si: 'ගෘහ නිර්මාණ' } },
  { id: 'streets', label: { en: 'Streets & Life', si: 'වීදි සහ ජන ජීවිතය' } },
  { id: 'sunset', label: { en: 'Sunset', si: 'හිරු බැසීම' } },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-aerial-peninsula',
    file: 'aerial-peninsula.jpg',
    category: 'aerial',
    title: { en: 'Galle Fort Peninsula at Golden Hour', si: 'සැන්දෑ හිරු එළියේ ගාලු කොටුව අර්ධද්වීපය' },
    caption: {
      en: 'High aerial view showing the entire fortified town surrounded by the Indian Ocean.',
      si: 'ඉන්දියන් සාගරයෙන් වට වූ සම්පූර්ණ ගාලු කොටුව නගරයේ ගුවන් දසුනක්.',
    },
    location: { en: 'Galle Fort, Southern Province', si: 'ගාලු කොටුව, දකුණු පළාත' },
  },
  {
    id: 'g-lighthouse',
    file: 'hero-lighthouse.jpg',
    category: 'landmarks',
    title: { en: 'Galle Lighthouse & Meeran Mosque', si: 'ගාලු ප්‍රදීපාගාරය සහ මීරාන් මස්ජිදය' },
    caption: {
      en: 'The 1939 concrete lighthouse rising above Utrecht Bastion beside coastal palms.',
      si: 'යූට්‍රෙක්ට් අට්ටාලය මත පොල් ගස් අතරින් නැගී සිටින 1939 ප්‍රදීපාගාරය.',
    },
    location: { en: 'Utrecht Bastion', si: 'යූට්‍රෙක්ට් අට්ටාලය' },
    yearNote: '1939',
  },
  {
    id: 'g-aerial-lighthouse',
    file: 'aerial-fort.jpg',
    category: 'aerial',
    title: { en: 'Overhead View of Utrecht Bastion', si: 'යූට්‍රෙක්ට් අට්ටාලයේ ඉහළ දසුන' },
    caption: {
      en: 'Geometric V-shaped ramparts cradling the white dome of Galle Lighthouse.',
      si: 'ගාලු ප්‍රදීපාගාරය වටකරගත් ත්‍රිකෝණාකාර කොටු පවුරේ ඉහළ දසුන.',
    },
    location: { en: 'Utrecht Bastion & Beach', si: 'යූට්‍රෙක්ට් අට්ටාලය සහ වෙරළ' },
  },
  {
    id: 'g-ramparts',
    file: 'ramparts-main.jpg',
    category: 'ramparts',
    title: { en: 'Seaward Coral Rampart Walkway', si: 'මුහුදුබඩ කොරල් ගල් කොටු පවුර' },
    caption: {
      en: 'Earthern walkway atop the historic coral-and-granite sea wall looking north.',
      si: 'ඉන්දියන් සාගරය අසබඩ දිවෙන ඓතිහාසික කොටු පවුරේ ඇවිදින මංතීරුව.',
    },
    location: { en: 'Western Ramparts', si: 'බටහිර කොටු පවුර' },
  },
  {
    id: 'g-dutch-hospital',
    file: 'dutch-hospital-courtyard.jpg',
    category: 'architecture',
    title: { en: 'Old Dutch Hospital Courtyard', si: 'පැරණි ලන්දේසි රෝහල් මැද මිදුල' },
    caption: {
      en: 'Restored whitewashed arches, dark timber balustrades, and terracotta roofing.',
      si: 'ප්‍රතිසංස්කරණය කරන ලද සුදු ආරුක්කු, දැව වැට සහ උළු වහලවල්.',
    },
    location: { en: 'Hospital Street', si: 'රෝහල් වීදිය' },
    yearNote: '1677–2014',
  },
  {
    id: 'g-sunset-ramparts',
    file: 'sunset-ramparts.jpg',
    category: 'sunset',
    title: { en: 'Twilight Over the Indian Ocean', si: 'ඉන්දියන් සාගරයේ සැන්දෑ අහස' },
    caption: {
      en: 'Warm dusk settling above exposed coastal boulders below the fort ramparts.',
      si: 'කොටු පවුර පාමුල ගල් පර අතරින් හිරු බැස යන සුන්දර දසුන.',
    },
    location: { en: 'Flag Rock Coastline', si: 'ෆ්ලැග් රොක් වෙරළ' },
  },
  {
    id: 'g-clock-tower-wide',
    file: 'clock-tower-wide.jpg',
    category: 'landmarks',
    title: { en: 'Anthonisz Clock Tower & Moon Bastion', si: 'ඇන්තෝනිස් ඔරලෝසු කණුව සහ සඳ අට්ටාලය' },
    caption: {
      en: 'Completed in 1883 overlooking the harbour approaches and rampart guard sculptures.',
      si: '1883 දී නිමකළ ගාලු ඔරලෝසු කණුව සහ වරාය දෙසට දිස්වන සඳ අට්ටාලය.',
    },
    location: { en: 'Moon Bastion', si: 'සඳ අට්ටාලය' },
    yearNote: '1883',
  },
  {
    id: 'g-streets-alley',
    file: 'streets-alley.jpg',
    category: 'streets',
    title: { en: 'Ochre Verandahs Along a Fort Lane', si: 'කොටුව තුළ පිහිටි ඓතිහාසික වීදියක්' },
    caption: {
      en: 'Colonial arches, carved wooden pillars, and bicycles parked beside quiet galleries.',
      si: 'යටත්විජිත ආරුක්කු, දැව කුළුණු සහ පාපැදි සහිත නිසංසල පටු වීදියක්.',
    },
    location: { en: 'Inner Fort Grid', si: 'ගාලු කොටුව අභ්‍යන්තර වීදි' },
  },
  {
    id: 'g-old-gate',
    file: 'old-gate.jpg',
    category: 'landmarks',
    title: { en: 'The Old Gate (1668)', si: 'පැරණි දොරටුව (1668)' },
    caption: {
      en: 'British Royal Coat of Arms carved in relief above the brick-and-coral archway.',
      si: 'ගඩොල් සහ කොරල් ආරුක්කුවට ඉහළින් කැටයම් කළ බ්‍රිතාන්‍ය රාජකීය ලාංඡනය.',
    },
    location: { en: 'Queen Street / Baladaksha Mawatha', si: 'ක්වීන් වීදිය' },
    yearNote: '1668',
  },
  {
    id: 'g-flag-rock',
    file: 'flag-rock-ocean.jpg',
    category: 'ramparts',
    title: { en: 'Flag Rock Bastion', si: 'ෆ්ලැග් රොක් අට්ටාලය' },
    caption: {
      en: 'The southernmost rocky headland where Dutch warning signals once guided ships.',
      si: 'පැරණි ලන්දේසි නාවික සංඥා නිකුත් කළ කොටුවේ දකුණු කෙළවර.',
    },
    location: { en: 'Southern Tip, Galle Fort', si: 'දකුණු කෙළවර, ගාලු කොටුව' },
  },
  {
    id: 'g-groote-kerk',
    file: 'church-dutch-reformed.jpg',
    category: 'architecture',
    title: { en: 'Groote Kerk & 1832 Library', si: 'ග්‍රූට් කර්ක් සහ 1832 පුස්තකාලය' },
    caption: {
      en: 'Stepped white Dutch gable rising cleanly behind the historic Galle Library.',
      si: 'ඓතිහාසික ගාලු පුස්තකාලයට පිටුපසින් දිස්වන ලන්දේසි පල්ලියේ ගේබල් වහලය.',
    },
    location: { en: 'Church Street', si: 'චර්ච් වීදිය' },
    yearNote: '1755',
  },
  {
    id: 'g-all-saints',
    file: 'church-all-saints.jpg',
    category: 'architecture',
    title: { en: "All Saints' Anglican Church", si: 'ඕල් සේන්ට්ස් දේවස්ථානය' },
    caption: {
      en: 'Gothic Revival stone facade consecrated in February 1871.',
      si: '1871 පෙබරවාරි මස කැපකරන ලද ගොතික් නිර්මාණශීලී දේවස්ථානය.',
    },
    location: { en: 'Church Street', si: 'චර්ච් වීදිය' },
    yearNote: '1871',
  },
  {
    id: 'g-amangalla',
    file: 'dutch-colonial-amangalla.jpg',
    category: 'architecture',
    title: { en: 'Amangalla Heritage Facade', si: 'අමන්ගල්ලා ඓතිහාසික ගොඩනැගිල්ල' },
    caption: {
      en: 'Late-afternoon light over arched windows dating back to 1684.',
      si: '1684 දක්වා දිවෙන ආරුක්කු ජනෙල් මත පතිත වන සැන්දෑ හිරු එළිය.',
    },
    location: { en: 'Church Street', si: 'චර්ච් වීදිය' },
    yearNote: '1684',
  },
  {
    id: 'g-local-cafe',
    file: 'local-cafe.jpg',
    category: 'streets',
    title: { en: 'Café Verandah in Galle Fort', si: 'ගාලු කොටුවේ ආපනශාලා ආලින්දය' },
    caption: {
      en: 'Contemporary island hospitality tucked beneath preserved Dutch-era eaves.',
      si: 'සංරක්ෂිත ලන්දේසි යුගයේ වහලයන් යට පිහිටි සුන්දර ආපනශාලාවක්.',
    },
    location: { en: 'Inner Fort Streets', si: 'ගාලු කොටුව වීදි' },
  },
  {
    id: 'g-local-shop',
    file: 'local-shop.jpg',
    category: 'streets',
    title: { en: 'Coconut Shop on Lighthouse Street', si: 'ප්‍රදීපාගාර වීදියේ පොල් වෙළඳසැල' },
    caption: {
      en: 'Everyday local commerce operating inside historic timber-framed storefronts.',
      si: 'පැරණි දැව කවුළු සහිත ගොඩනැගිලි තුළ දිනපතා සිදුවන දේශීය වෙළඳාම.',
    },
    location: { en: 'Lighthouse Street', si: 'ප්‍රදීපාගාර වීදිය' },
  },
  {
    id: 'g-neptune',
    file: 'neptune-bastion.jpg',
    category: 'ramparts',
    title: { en: 'Neptune Bastion', si: 'නෙප්චූන් අට්ටාලය' },
    caption: {
      en: 'Sea-facing coral masonry bastion positioned along the exposed western wall.',
      si: 'බටහිර මුහුදු තීරයට මුහුණලා පිහිටි නෙප්චූන් කොරල් ගල් අට්ටාලය.',
    },
    location: { en: 'Western Ramparts', si: 'බටහිර කොටු පවුර' },
  },
  {
    id: 'g-star-bastion',
    file: 'star-bastion.jpg',
    category: 'ramparts',
    title: { en: 'Star Bastion & Sea Breeze', si: 'ස්ටාර් අට්ටාලය' },
    caption: {
      en: 'Polygonal corner fortification overlooking the northern town entrance.',
      si: 'උතුරු නගර පිවිසුම දෙස බලා සිටින බහුකෝණාකාර ස්ටාර් අට්ටාලය.',
    },
    location: { en: 'Northern Ramparts', si: 'උතුරු කොටු පවුර' },
  },
  {
    id: 'g-ocean-view',
    file: 'ocean-view.jpg',
    category: 'ramparts',
    title: { en: 'Indian Ocean Horizon View', si: 'ඉන්දියන් සාගර ක්ෂිතිජ දසුන' },
    caption: {
      en: 'Broad sea vistas extending outward from the restored outer wall.',
      si: 'සංරක්ෂිත කොටු පවුර මතින් දිස්වන පුළුල් ඉන්දියන් සාගර දසුන.',
    },
    location: { en: 'Outer Sea Wall', si: 'පිටත මුහුදු පවුර' },
  },
  {
    id: 'g-sunset-horizon',
    file: 'sunset-horizon.jpg',
    category: 'sunset',
    title: { en: 'Evening Glow from the Ramparts', si: 'කොටු පවුර මතින් දිස්වන සැන්දෑ ආලෝකය' },
    caption: {
      en: 'Amber reflections drifting across the quiet surf west of Galle Fort.',
      si: 'ගාලු කොටුවට බටහිර දෙසින් සාගර රළ මත විහිදෙන රන්වන් සැන්දෑ ආලෝකය.',
    },
    location: { en: 'Rampart Promenade', si: 'කොටු පවුරු ඇවිදින මංතීරුව' },
  },
  {
    id: 'g-dutch-hospital-front',
    file: 'dutch-hospital.jpg',
    category: 'architecture',
    title: { en: 'Old Dutch Hospital Street Colonnade', si: 'පැරණි ලන්දේසි රෝහලේ වීදි ආලින්දය' },
    caption: {
      en: 'Archival view highlighting the long vaulted rhythm of the street-side arcade.',
      si: 'වීදිය දිගේ දිවෙන දිගු ආරුක්කු පෙළ පෙන්වන පැරණි ඡායාරූපයක්.',
    },
    location: { en: 'Hospital Street', si: 'රෝහල් වීදිය' },
  },
  {
    id: 'g-warehouse',
    file: 'warehouse-dutch.jpg',
    category: 'architecture',
    title: { en: 'VOC Spice Warehouse Crest (1669)', si: 'VOC කුළුබඩු ගබඩා ලාංඡනය (1669)' },
    caption: {
      en: 'Carved ANNO MDCLXIX (1669) VOC coat of arms flanked by lions above the warehouse entry.',
      si: '1669 (ANNO MDCLXIX) දිනැති VOC රාජ්‍ය ලාංඡනය සහිත පැරණි කුළුබඩු ගබඩා පිවිසුම.',
    },
    location: { en: 'Queen Street', si: 'ක්වීන් වීදිය' },
    yearNote: '1669',
  },
  {
    id: 'g-mosque',
    file: 'mosque-meeran.jpg',
    category: 'landmarks',
    title: { en: 'Rampart & Meeran Jumma Mosque', si: 'කොටු පවුර සහ මීරාන් ජුම්මා මස්ජිදය' },
    caption: {
      en: 'Twin whitewashed towers standing proudly against coastal clouds.',
      si: 'වෙරළබඩ වළාකුළු පසුබිමේ සුදු පැහැයෙන් බබළන මීරාන් ජුම්මා මස්ජිදය.',
    },
    location: { en: 'Rampart Street', si: 'රැම්පාර්ට් වීදිය' },
  },
  {
    id: 'g-beach',
    file: 'lighthouse-beach.jpg',
    category: 'ramparts',
    title: { en: 'Sheltered Bay Beside Utrecht Bastion', si: 'යූට්‍රෙක්ට් අට්ටාලය අසල කුඩා වෙරළ' },
    caption: {
      en: 'Shallow reef waters curling gently beneath the eastern walls.',
      si: 'නැගෙනහිර කොටු පවුර පාමුල පිහිටි නිසංසල වෙරළ තීරය.',
    },
    location: { en: 'Lighthouse Beach', si: 'ප්‍රදීපාගාර වෙරළ' },
  },
  {
    id: 'g-clock-vertical',
    file: 'clock-tower.jpg',
    category: 'landmarks',
    title: { en: 'Galle Clock Tower Facade', si: 'ගාලු ඔරලෝසු කණුවේ ශෛලමය මුහුණත' },
    caption: {
      en: 'Close-up architectural study of the coursed granite masonry and Roman-numeral dial.',
      si: 'කළුගල් බැම්ම සහ රෝම ඉලක්කම් සහිත ඔරලෝසු මුහුණතේ සමීප දසුනක්.',
    },
    location: { en: 'Moon Bastion', si: 'සඳ අට්ටාලය' },
    yearNote: '1883',
  },
];

export const TRAVEL_TIPS: TravelTip[] = [
  {
    id: 'best-time',
    title: { en: 'Best Season & Hours', si: 'සුදුසුම කාලය සහ වේලාවන්' },
    meta: { en: 'December – April · Early Morning & Sunset', si: 'දෙසැම්බර් – අප්‍රේල් · උදෑසන සහ සැන්දෑව' },
    detail: {
      en: 'The southwest coast enjoys its driest, clearest ocean skies from December through April. Walk the ramparts between 06:30–09:00 or 16:30–18:30 to avoid midday tropical heat.',
      si: 'දෙසැම්බර් සිට අප්‍රේල් දක්වා කාලය දකුණු වෙරළේ වියළිම සහ පැහැදිලිම කාලගුණය පවතී. දහවල් උණුසුම මග හැරීමට පෙ.ව. 06:30–09:00 හෝ ප.ව. 16:30–18:30 අතර ඇවිදීම වඩාත් සුදුසුය.',
    },
  },
  {
    id: 'getting-there',
    title: { en: 'Reaching Galle Fort', si: 'ගාලු කොටුව වෙත ළඟා වීම' },
    meta: { en: '120 km South of Colombo · Rail & E01', si: 'කොළඹ සිට කි.මී. 120 · දුම්රිය සහ E01' },
    detail: {
      en: 'Allow roughly 2 hours from Colombo by Southern Expressway (E01) bus or car, or 2.5–3 hours along the scenic coastal railway line. Galle Railway Station sits a 10-minute walk from the Main Gate.',
      si: 'දක්ෂිණ අධිවේගී මාර්ගය (E01) ඔස්සේ කොළඹ සිට පැය 2 කින් පමණ හෝ වෙරළබඩ දුම්රියෙන් පැය 2.5–3 කින් පැමිණිය හැක. ගාලු දුම්රිය ස්ථානය ප්‍රධාන දොරටුවේ සිට විනාඩි 10 ක ඇවිදින දුරකින් පිහිටා ඇත.',
    },
  },
  {
    id: 'entry-etiquette',
    title: { en: 'Entry & Heritage Etiquette', si: 'පිවිසුම් සහ උරුම ආචාර ධර්ම' },
    meta: { en: 'Open Access · Living Residential Town', si: 'නොමිලේ පිවිසුම · ජීවමාන නගරයකි' },
    detail: {
      en: 'Walking inside Galle Fort and along its ramparts is free of charge. Modest attire is appreciated when entering churches, the mosque, or temple, and please respect resident doorways and private courtyards.',
      si: 'ගාලු කොටුවට සහ කොටු පවුරට පිවිසීම නොමිලේ වේ. දේවස්ථාන, මස්ජිද සහ විහාරස්ථාන වෙත පිවිසීමේදී සංවර ඇඳුම් භාවිත කරන්න. නගරවාසීන්ගේ නිවාස සහ පෞද්ගලික අවකාශයන්ට ගරු කරන්න.',
    },
  },
  {
    id: 'walking-safety',
    title: { en: 'Walking Tips & Footwear', si: 'ඇවිදීමේ උපදෙස්' },
    meta: { en: 'Approx. 2.5 km Rampart Loop', si: 'ආසන්න වශයෙන් කි.මී. 2.5 ක වටයක්' },
    detail: {
      en: 'Most outer bastion paths are unpaved coral earth and uneven stone. Wear comfortable walking shoes, carry drinking water, and keep clear of steep unguarded cliff edges on windy monsoon evenings.',
      si: 'බොහෝ බලකොටු මාර්ග ගල් සහ පස් සහිත වන බැවින් සුවපහසු පාවහන් පළඳින්න. පානීය ජලය රැගෙන යන්න සහ දැඩි සුළං සහිත සැන්දෑවන්හිදී අනාරක්ෂිත බැමි අසලට යාමෙන් වළකින්න.',
    },
  },
];

export const WALKING_STOPS: WalkingStop[] = [
  {
    id: 'stop-1',
    step: '01',
    name: { en: 'Main Gate & Clock Tower', si: 'ප්‍රධාන දොරටුව සහ ඔරලෝසු කණුව' },
    duration: { en: '15 min', si: 'විනාඩි 15' },
    note: {
      en: 'Start beneath the 1883 Anthonisz Clock Tower on Moon Bastion for sweeping views of Galle Harbour and the cricket ground.',
      si: 'ගාලු වරාය සහ ක්‍රිකට් ක්‍රීඩාංගණය පෙනෙන සඳ අට්ටාලයේ 1883 ඔරලෝසු කණුව අසලින් ගමන අරඹන්න.',
    },
    sectionId: 'clock-tower',
  },
  {
    id: 'stop-2',
    step: '02',
    name: { en: 'Old Gate & Former Warehouse', si: 'පැරණි දොරටුව සහ ගබඩාව' },
    duration: { en: '20 min', si: 'විනාඩි 20' },
    note: {
      en: 'Examine the 1668 VOC emblem and British Royal Coat of Arms before stepping past the Maritime Museum.',
      si: '1668 VOC ලාංඡනය සහ බ්‍රිතාන්‍ය රාජකීය ලාංඡනය නරඹා සමුද්‍ර කෞතුකාගාරය පසු කරන්න.',
    },
    sectionId: 'landmarks',
  },
  {
    id: 'stop-3',
    step: '03',
    name: { en: 'Old Dutch Hospital Arcade', si: 'පැරණි ලන්දේසි රෝහල් ආලින්දය' },
    duration: { en: '25 min', si: 'විනාඩි 25' },
    note: {
      en: 'Pause beneath the cool colonnaded courtyard overlooking the inner bay and historic sea wall.',
      si: 'මුහුදු සුළං හමන සුදු ආරුක්කු සහිත මැද මිදුලේ මඳක් විවේක ගන්න.',
    },
    sectionId: 'dutch-hospital',
  },
  {
    id: 'stop-4',
    step: '04',
    name: { en: 'Galle Lighthouse & Utrecht Bastion', si: 'ගාලු ප්‍රදීපාගාරය සහ යූට්‍රෙක්ට් අට්ටාලය' },
    duration: { en: '20 min', si: 'විනාඩි 20' },
    note: {
      en: 'Frame the white lighthouse tower with coastal palms and Meeran Jumma Mosque just behind.',
      si: 'පොල් ගස් සහ මීරාන් ජුම්මා මස්ජිදය පසුබිම් කරගත් ප්‍රදීපාගාරය නරඹන්න.',
    },
    sectionId: 'lighthouse',
  },
  {
    id: 'stop-5',
    step: '05',
    name: { en: 'Flag Rock Sunset Walk', si: 'ෆ්ලැග් රොක් සැන්දෑ ගමන' },
    duration: { en: '30 min', si: 'විනාඩි 30' },
    note: {
      en: 'Conclude at the southernmost bastion as waves break below and twilight washes across the Indian Ocean.',
      si: 'ඉන්දියන් සාගරයේ හිරු බැස යන අසිරිය විඳිමින් දකුණු කෙළවරේදී ගමන අවසන් කරන්න.',
    },
    sectionId: 'ramparts',
  },
];

export const LOCATION_DETAILS = [
  {
    label: { en: 'Coordinates', si: 'ඛණ්ඩාංක' },
    value: '6.0260° N, 80.2170° E',
  },
  {
    label: { en: 'Province & District', si: 'පළාත සහ දිස්ත්‍රික්කය' },
    value: { en: 'Galle District, Southern Province', si: 'ගාල්ල දිස්ත්‍රික්කය, දකුණු පළාත' },
  },
  {
    label: { en: 'Postal Code', si: 'තැපැල් කේතය' },
    value: '80000',
  },
  {
    label: { en: 'UNESCO Reference', si: 'යුනෙස්කෝ යොමු අංකය' },
    value: '451 (1988)',
  },
];

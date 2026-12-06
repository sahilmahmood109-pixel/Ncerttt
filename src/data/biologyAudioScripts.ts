export type BioVoiceName = 'Kore' | 'Puck' | 'Charon' | 'Zephyr';

export interface BioVoiceOption {
  id: BioVoiceName;
  label: string;
  tagline: string;
}

export const BIO_VOICE_OPTIONS: BioVoiceOption[] = [
  { id: 'Kore', label: 'Sanchita (Sarvam · Educational F)', tagline: 'Natural Indian female educational Hinglish voice' },
  { id: 'Puck', label: 'Kalpit / Shubh (Sarvam · Teacher M)', tagline: 'Clear Indian male NEET teacher voice' },
  { id: 'Zephyr', label: 'Ishita (Sarvam · Mentor F)', tagline: 'Warm Hinglish female mentor' },
  { id: 'Charon', label: 'Aditya (Sarvam · Mentor M)', tagline: 'Steady Indian male mentor' },
];

export interface CuratedBioPageScript {
  page: number;
  title: string;
  durationHint: string;
  script: string;
}

/**
 * Curated page-wise Hinglish voice explanation scripts grounded directly in
 * NCERT Class XI Biology, Chapter 1: The Living World (Reprint 2026-27, 9 pages).
 */
export const BIO_CHAPTER_PAGE_SCRIPTS: Record<string, Record<number, CuratedBioPageScript>> = {
  'bio-xi-ch01-living-world': {
    1: {
      page: 1,
      title: 'Unit 1 Intro · Diversity in the Living World',
      durationHint: '~45s',
      script:
        'Hello students! Aaj hum start kar rahe hain Class 11 Biology ka Unit 1, Diversity in the Living World, Page 1. ' +
        'Dekho, NCERT shuruat mein hi kehta hai ki Biology life forms aur living processes ka science hai. ' +
        'Early humans ne non-living aur living cheezon mein farq pehchana, aur kuch cheezon jaise wind, sea, fire aur kuch plants aur animals ko pooja bhi, kyunki unse awe ya fear feel hota tha. ' +
        'Ek super important NEET point yaad rakhna: jin societies ka view anthropocentric tha, matlab jo sirf insaan ko center mein rakhti thi, unme biological knowledge ki progress limited rahi. ' +
        'Jab systematic description shuru hua, tab identification, nomenclature aur classification ke detailed systems bane. ' +
        'Aur iska sabse bada spin-off yeh tha ki humein pata chala saare living organisms aapas mein similarities share karte hain — dono horizontally aur vertically! Isi realization se biodiversity conservation ke movements shuru hue.',
    },
    2: {
      page: 2,
      title: 'Ernst Mayr · The Darwin of the 20th Century',
      durationHint: '~50s',
      script:
        'Page 2 poora ka poora ek legend scientist par based hai — Ernst Mayr, jahan se NEET mein direct factual questions aate hain! ' +
        'Inka janm 5 July 1904 ko Kempten, Germany mein hua tha. Ye Harvard University ke evolutionary biologist the, aur inhe kaha jata hai "The Darwin of the 20th century". ' +
        'Mayr ne 1953 mein Harvard join kiya aur 1975 mein retire hue, Alexander Agassiz Professor of Zoology Emeritus ke title ke saath. ' +
        'NEET ke liye inke do contributions bilkul mat bhoolna: pehla, unhone origin of species diversity ko evolutionary biology ka central question banaya; aur doosra, unhone biological species ki currently accepted definition di! ' +
        'Aur sabse high-yield fact — unhe Biology ka Triple Crown mila tha: Balzan Prize 1983 mein, International Prize for Biology 1994 mein, aur Crafoord Prize 1999 mein. Unki death 2004 mein 100 saal ki age mein hui.',
    },
    3: {
      page: 3,
      title: 'Ch. 1 Opening & 1.1 Diversity in the Living World',
      durationHint: '~48s',
      script:
        'Ab aate hain Page 3 par — Chapter 1, The Living World! ' +
        'Starting paragraph mein NCERT humein alag-alag habitats dikhata hai jaise cold mountains, deciduous forests, oceans, fresh water lakes, deserts aur hot springs. ' +
        'Yahan se do implicit sawaal uthte hain: "What indeed is life?" Pehla hai technical question — living aur non-living mein kya difference hai. Doosra hai philosophical question — life ka purpose kya hai. As scientists, hum sirf pehle technical question par focus karte hain! ' +
        'Ab section 1.1 Diversity in the Living World dekho: agar aap observation ka area badhaoge, toh organisms ki range aur variety bhi badhegi, jaise dense forest mein bahut saari species dikhengi. ' +
        'Har alag type ka plant, animal ya organism ek species ko represent karta hai. ' +
        'Aur sabse favorite NEET number: ab tak known aur described species ki sankhya 1.7 to 1.8 million hai! Isi ko kehte hain Biodiversity.',
    },
    4: {
      page: 4,
      title: 'Nomenclature, ICBN/ICZN & Binomial Rules (1–3)',
      durationHint: '~58s',
      script:
        'Page 4 is chapter ka sabse important conceptual page hai — dhyan se sunna! ' +
        'Local names jagah-jagah badalte rehte hain, jisse confusion hoti hai. Isliye har organism ko poori duniya mein ek hi standard naam dene ke process ko kehte hain Nomenclature. ' +
        'Lekin naming tabhi possible hai jab organism ko sahi se describe aur pehchana jaye — ise kehte hain Identification. ' +
        'Ab do codes bilkul rat lo: Plants ke scientific names ke liye ICBN, yani International Code for Botanical Nomenclature. Aur animals ke liye ICZN, yani International Code of Zoological Nomenclature. ' +
        'Ab aata hai Binomial Nomenclature, jo Carolus Linnaeus ne diya tha. Isme har naam ke do parts hote hain — pehla Generic name aur doosra Specific epithet, jaise mango ka naam Mangifera indica. ' +
        'Universal rules dekho: Rule 1, biological names Latin mein hote hain aur italics mein likhe jate hain. Rule 2, pehla word genus aur doosra specific epithet batata hai. Rule 3, handwritten hone par dono words ko separately underline karte hain, aur print mein italics use karte hain to show Latin origin.',
    },
    5: {
      page: 5,
      title: 'Rule 4, Author Citation, Taxa, Taxonomy & Systematics',
      durationHint: '~58s',
      script:
        'Page 5 par Binomial Nomenclature ka Rule 4 aur Taxonomy ke basics diye hain! ' +
        'Rule 4 kehta hai ki Genus ka pehla letter Capital hota hai, jabki specific epithet small letter se start hota hai, jaise Mangifera indica. ' +
        'Author ka naam specific epithet ke baad abbreviated form mein aata hai — jaise Mangifera indica Linn., jiska matlab hai Linnaeus ne ise sabse pehle describe kiya tha. ' +
        'Ab Classification kya hai? Observable characters ke basis par organisms ko convenient categories mein group karna. Inhi categories ka scientific term hai Taxa! ' +
        'Yaad rakhna, Dogs, Mammals, Animals, Wheat, Plants — ye sab alag-alag levels par taxa hain. ' +
        'Modern taxonomic studies ke paanch bases NEET mein pooche jate hain: external structure, internal structure, cell structure, development process, aur ecological information. ' +
        'Taxonomy ke chaar basic processes hain: Characterisation, Identification, Classification, aur Nomenclature. ' +
        'Aur neeche dekho: earliest classifications organisms ke "uses" par based the. Jab hum diversity ke saath organisms ke beech ke relationships bhi padhte hain, use Systematics kehte hain — jo Latin word "systema" se aaya hai.',
    },
    6: {
      page: 6,
      title: 'Systema Naturae, 1.2 Taxonomic Categories & 1.2.1 Species',
      durationHint: '~55s',
      script:
        'Page 6 par top line hi ek direct PYQ hai: Linnaeus ne apni publication ka title rakha tha Systema Naturae! Aur yaad rakhna, Systematics organisms ke beech evolutionary relationships ko consider karta hai. ' +
        'Ab section 1.2 Taxonomic Categories: Classification single step nahi hai, balki ek hierarchy hai jisme har step ek rank ya category dikhata hai. Sab categories milkar Taxonomic Hierarchy banati hain, aur har unit of classification ko Taxon kehte hain. ' +
        'NCERT ki golden line yaad rakhna: taxonomic categories distinct biological entities hain, sirf morphological aggregates nahi! ' +
        'Saath obligate categories hain: Kingdom, Phylum ya plants ke liye Division, Class, Order, Family, Genus aur Species — jahan Species sabse lowest category hai. ' +
        'Section 1.2.1 Species mein fundamental similarities wale organisms aate hain. Example dekho: Mangifera indica, Solanum tuberosum yani potato, aur Panthera leo yani lion. Yahan indica, tuberosum aur leo specific epithets hain, jabki Mangifera, Solanum aur Panthera genera hain. Panthera mein tigris bhi aata hai, aur Solanum mein nigrum aur melongena bhi!',
    },
    7: {
      page: 7,
      title: 'Genus, Family, Order, Class & Phylum Examples',
      durationHint: '~60s',
      script:
        'Page 7 NEET ke example-based questions ka goldmine hai — ek-ek example dhyan se suno! ' +
        'Top par human ka scientific name hai Homo sapiens. ' +
        '1.2.2 Genus: closely related species ka group. Potato aur brinjal dono genus Solanum mein aate hain. Lion Panthera leo, leopard Panthera pardus, aur tiger Panthera tigris sab genus Panthera mein hain, jabki cats alag genus Felis mein aati hain. ' +
        '1.2.3 Family: related genera ka group, aur plants mein family vegetative aur reproductive dono features par based hoti hai. Plant example: Solanum, Petunia aur Datura — ye teeno family Solanaceae mein aate hain! Animal example: Panthera aur Felis dono family Felidae mein, aur dogs family Canidae mein. ' +
        '1.2.4 Order: assemblage of families based on aggregates of characters. Plant families Convolvulaceae aur Solanaceae milkar order Polymoniales banati hain — mainly floral characters ke basis par! Animal families Felidae aur Canidae order Carnivora mein aati hain. ' +
        '1.2.5 Class: order Primata, jisme monkey, gorilla, gibbon hain, aur order Carnivora dono class Mammalia mein aate hain. ' +
        '1.2.6 Phylum: fishes, amphibians, reptiles, birds aur mammals milkar Phylum banate hain.',
    },
    8: {
      page: 8,
      title: 'Chordata, Kingdom, Figure 1.1 Trend & Table 1.1',
      durationHint: '~62s',
      script:
        'Page 8 par teen super-important cheezein hain: Chordata, Figure 1.1 ka trend, aur Table 1.1! ' +
        'Sabse upar dekho: notochord aur dorsal hollow neural system ke basis par animals Phylum Chordata mein aate hain, jabki plants mein Phylum ki jagah Division use hota hai. ' +
        '1.2.7 Kingdom highest category hai — animals ke liye Kingdom Animalia aur plants ke liye Kingdom Plantae. ' +
        'Figure 1.1 mein ascending order dekho: Species se Genus, Family, Order, Class, Phylum ya Division, aur top par Kingdom. ' +
        'Yahan se NEET ka sabse tricky rule aata hai: jaise-jaise hum Species se Kingdom ki taraf upar jate hain, common characteristics DECREASE hoti jati hain! Jitna lower taxon hoga, utni zyada common features hongi, aur jitna higher category hoga, classification utna complex hoga. ' +
        'Ab Table 1.1 fast revise karo: Man — Homo sapiens, genus Homo, family Hominidae, order Primata, class Mammalia, phylum Chordata. ' +
        'Housefly — Musca domestica, family Muscidae, order Diptera, class Insecta, phylum Arthropoda. ' +
        'Mango — Mangifera indica, family Anacardiaceae, order Sapindales, class Dicotyledonae, division Angiospermae. ' +
        'Aur Wheat — Triticum aestivum, family Poaceae, order Poales, class Monocotyledonae, division Angiospermae!',
    },
    9: {
      page: 9,
      title: 'Chapter Summary & NCERT Back Exercises',
      durationHint: '~42s',
      script:
        'Page 9 par poore chapter ka quick Summary aur Exercises hain! ' +
        'Summary yaad dilati hai ki millions of plants aur animals identify ho chuke hain, par bahut saare abhi bhi unknown hain. ' +
        'Identification, nomenclature aur classification ke rules aur principles ki study hi Taxonomy hai, jo agriculture, forestry, industry aur bio-resources ko jaanne mein helpful hai. ' +
        'Har organism ko binomial system ke hisaab se do-word ka biological naam milta hai, aur wo classification mein ek rank ya taxon occupy karta hai — aur sab categories milkar Taxonomic Hierarchy banati hain. ' +
        'Back Exercises mein do NEET-style sawal check karo: Question 5 mein Mango ka sahi scientific name "Mangifera indica" hoga — jahan M capital aur i small hoga! ' +
        'Aur Question 7 mein correct ascending sequence hai option c: Species, phir Genus, phir Order, aur phir Phylum. Badhiya revision ho gaya — ab upar Tap to Reveal masks par test do!',
    },
  },
};

export function getCuratedBioPageScript(
  chapterId: string,
  pageNumber: number,
): CuratedBioPageScript | null {
  return BIO_CHAPTER_PAGE_SCRIPTS[chapterId]?.[pageNumber] ?? null;
}

import { LineWiseChapter } from '../types/linewise';

/**
 * Built-in verbatim starter chapter: NCERT Class 11 Biology — Chapter 1: The Living World (All 9 PDF pages).
 * Extracted page-by-page from kebo101 (1).pdf with high-yield NEET Tap-to-Reveal masks & Hinglish explanations.
 */
export const SEED_LINEWISE_CHAPTERS: LineWiseChapter[] = [
  {
    chapterId: 'biology-11-ch01',
    classLevel: 11,
    subject: 'Biology',
    chapterNumber: 1,
    title: 'The Living World',
    source: 'seed',
    pages: [
      {
        pageNo: 1,
        ncertPage: 1,
        topic: 'Unit 1: Diversity in the Living World',
        blocks: [
          {
            id: 'p1-b1',
            type: 'heading',
            text: 'UNIT 1 — DIVERSITY IN THE LIVING WORLD',
            hinglishExplain:
              'Unit 1 mein hum living organisms ki diversity aur unke classification ko taxonomist ke nazariye se samjhenge.',
          },
          {
            id: 'p1-b2',
            type: 'paragraph',
            text: 'Biology is the science of {{life forms and living processes|What two things does biology study?}}. The living world comprises an amazing diversity of living organisms. Early man could easily perceive the difference between inanimate matter and living organisms. Early man deified some of the inanimate matter (wind, sea, fire etc.) and some among the animals and plants. A common feature of all such forms of inanimate and animate objects was the sense of awe or fear that they evoked.',
            hinglishExplain:
              'Biology sirf living organisms ki study nahi, balki unme hone wale living processes ki science hai. Early man ne dar ya awe ki wajah se non-living cheezon jaise hawa, samundar, aag aur kuch plants-animals ki pooja shuru ki thi.',
          },
          {
            id: 'p1-b3',
            type: 'paragraph',
            text: 'The description of living organisms including human beings began much later in human history. Societies which indulged in {{anthropocentric view|Which human-centred view gave limited progress in biology?}} of biology could register limited progress in biological knowledge. Systematic and monumental description of life forms brought in, out of necessity, detailed systems of {{identification, nomenclature and classification|Which three systems arose from systematic description of life forms?}}. The biggest spin off of such studies was the recognition of the sharing of similarities among living organisms both {{horizontally and vertically|In which two directions do living organisms share similarities?}}.',
            hinglishExplain:
              'Jab societies sirf humans ko center mein rakhkar (anthropocentric view) biology padhti thi, tab zyada progress nahi hui. Baad mein systematic study se pata chala ki saare organisms horizontally (aaj ke organisms) aur vertically (ancestors se) similarities share karte hain.',
          },
          {
            id: 'p1-b4',
            type: 'paragraph',
            text: 'That all present day living organisms are related to each other and also to all organisms that ever lived on this earth, was a revelation which humbled man and led to cultural movements for {{conservation of biodiversity|What cultural movement was triggered by realizing all life is related?}}. In the following chapters of this unit, you will get a description, including classification, of animals and plants from a taxonomist’s perspective.',
            hinglishExplain:
              'Yeh realization ki earth par aaj ke aur purane saare living organisms aapas mein related hain, insaan ko humble banaya aur biodiversity conservation ke movements shuru hue.',
          },
        ],
      },
      {
        pageNo: 2,
        ncertPage: 2,
        topic: 'Ernst Mayr — Scientist Biography',
        blocks: [
          {
            id: 'p2-b1',
            type: 'heading',
            text: 'Ernst Mayr ({{1904 – 2004|What was Ernst Mayr’s lifespan?}})',
            hinglishExplain:
              'Ernst Mayr par NEET mein direct factual questions aate hain—unke years, titles aur awards yaad rakhna bahut zaroori hai.',
          },
          {
            id: 'p2-b2',
            type: 'paragraph',
            text: 'Born on 5 July 1904, in {{Kempten, Germany|Where was Ernst Mayr born?}}, ERNST MAYR, the {{Harvard University|Which university was Ernst Mayr associated with?}} evolutionary biologist who has been called {{‘The Darwin of the 20th century’|What famous title was given to Ernst Mayr?}}, was one of the 100 greatest scientists of all time. Mayr joined Harvard’s Faculty of Arts and Sciences in 1953 and retired in 1975, assuming the title {{Alexander Agassiz Professor of Zoology Emeritus|What emeritus title did Mayr receive on retirement?}}.',
            hinglishExplain:
              'Ernst Mayr ka janm 1904 mein Kempten, Germany mein hua tha aur unhe "The Darwin of the 20th century" kaha jaata hai. Woh Harvard University mein evolutionary biologist the.',
          },
          {
            id: 'p2-b3',
            type: 'paragraph',
            text: 'Throughout his nearly 80-year career, his research spanned ornithology, taxonomy, zoogeography, evolution, systematics, and the history and philosophy of biology. He almost single-handedly made the {{origin of species diversity|Which question did Mayr make central to evolutionary biology?}} the central question of evolutionary biology that it is today. He also pioneered the currently accepted definition of a {{biological species|Which key biological concept’s definition did Mayr pioneer?}}.',
            hinglishExplain:
              'Unhone origin of species diversity ko evolutionary biology ka central question banaya aur aaj maani jaane wali "biological species" ki definition bhi Ernst Mayr ne di thi.',
          },
          {
            id: 'p2-b4',
            type: 'paragraph',
            text: 'Mayr was awarded the three prizes widely regarded as the {{triple crown of biology|What collective name is given to Mayr’s three major awards?}}: the {{Balzan Prize in 1983|Which prize did Mayr win in 1983?}}, the {{International Prize for Biology in 1994|Which prize did Mayr win in 1994?}}, and the {{Crafoord Prize in 1999|Which prize did Mayr win in 1999?}}. Mayr died at the age of 100 in the year 2004.',
            hinglishExplain:
              'Triple crown of biology yaad rakhne ki trick hai BIC: Balzan Prize (1983), International Prize for Biology (1994), aur Crafoord Prize (1999).',
          },
        ],
      },
      {
        pageNo: 3,
        ncertPage: 3,
        topic: '1.1 Diversity in the Living World',
        blocks: [
          {
            id: 'p3-b1',
            type: 'heading',
            text: 'CHAPTER 1 — THE LIVING WORLD',
            hinglishExplain:
              'Ab shuru hota hai Chapter 1 The Living World, jisme hum biodiversity, nomenclature aur taxonomic categories padhenge.',
          },
          {
            id: 'p3-b2',
            type: 'paragraph',
            text: 'How wonderful is the living world! The wide range of living types is amazing. The extraordinary habitats in which we find living organisms, be it cold mountains, deciduous forests, oceans, fresh water lakes, deserts or hot springs, leave us speechless. The beauty of a galloping horse, of the migrating birds, the valley of flowers or the attacking shark evokes awe and a deep sense of wonder. The {{ecological conflict and cooperation|Which two ecological interactions among populations make us reflect on life?}} among members of a population and among populations of a community or even the {{molecular traffic inside a cell|What cellular activity makes us deeply reflect on what life is?}} make us deeply reflect on – what indeed is life?',
            hinglishExplain:
              'Living organisms extreme habitats jaise hot springs se lekar cold mountains tak milte hain. Population ke andar conflict aur cooperation aur cell ke andar chalne wala molecular traffic humein sochne par majboor karta hai ki life aakhir kya hai.',
          },
          {
            id: 'p3-b3',
            type: 'paragraph',
            text: 'This question has two implicit questions within it. The first is a {{technical one|Which implicit question asks what living is vs non-living?}} and seeks answer to what living is as opposed to the non-living, and the second is a {{philosophical one|Which implicit question asks what the purpose of life is?}}, and seeks answer to what the purpose of life is. As scientists, we shall not attempt answering the second question. We will try to reflect on – what is living?',
            hinglishExplain:
              '"What is life?" ke do hisse hain: technical (living vs non-living kya hai) aur philosophical (life ka purpose kya hai). Scientists sirf technical sawaal ka jawaab dhundhte hain.',
          },
          {
            id: 'p3-b4',
            type: 'heading',
            text: '1.1 DIVERSITY IN THE LIVING WORLD',
            hinglishExplain:
              'Section 1.1 mein hum biodiversity ka exact NCERT number aur nomenclature ki zaroorat samjhenge.',
          },
          {
            id: 'p3-b5',
            type: 'paragraph',
            text: 'If you look around you will see a large variety of living organisms, be it potted plants, insects, birds, your pets or other animals and plants. There are also several organisms that you cannot see with your naked eye but they are all around you. If you were to increase the area that you make observations in, the range and variety of organisms that you see would increase. Obviously, if you were to visit a dense forest, you would probably see a much greater number and kinds of living organisms in it. Each different kind of plant, animal or organism that you see, represents a {{species|What does each different kind of organism represent?}}. The number of species that are known and described range between {{1.7-1.8 million|How many known and described species exist on earth per NCERT?}}. This refers to {{biodiversity|What term refers to the number and types of organisms on earth?}} or the number and types of organisms present on earth.',
            hinglishExplain:
              'Jaise-jaise observation ka area badhta hai, species ki variety badhti hai. NCERT ka exact figure yaad rakho: known aur described species 1.7–1.8 million hain, aur isi number aur types of organisms ko biodiversity kehte hain.',
          },
        ],
      },
      {
        pageNo: 4,
        ncertPage: 4,
        topic: 'Nomenclature, ICBN/ICZN & Binomial Rules',
        blocks: [
          {
            id: 'p4-b1',
            type: 'paragraph',
            text: 'We should remember here that as we explore new areas, and even old ones, new organisms are continuously being identified. As stated earlier, there are millions of plants and animals in the world; we know the plants and animals in our own area by their local names. These local names would vary from place to place, even within a country. Probably you would recognise the confusion that would be created if we did not find ways and means to talk to each other, to refer to organisms we are talking about.',
            hinglishExplain:
              'Naye aur purane dono areas mein naye organisms lagataar milte rehte hain. Local names jagah-jagah badal jaate hain, jisse scientists ke beech confusion ho sakta hai.',
          },
          {
            id: 'p4-b2',
            type: 'paragraph',
            text: 'Hence, there is a need to standardise the naming of living organisms such that a particular organism is known by the same name all over the world. This process is called {{nomenclature|What is the standardised global naming of organisms called?}}. Obviously, nomenclature or naming is only possible when the organism is described correctly and we know to what organism the name is attached to. This is {{identification|What process ensures correct description before naming?}}.',
            hinglishExplain:
              'Puri duniya mein ek organism ka ek hi standard naam rakhna nomenclature kehlata hai, aur naam dene se pehle us organism ko sahi se describe aur pehchaanna identification kehlata hai.',
          },
          {
            id: 'p4-b3',
            type: 'paragraph',
            text: 'In order to facilitate the study, number of scientists have established procedures to assign a scientific name to each known organism. This is acceptable to biologists all over the world. For plants, scientific names are based on agreed principles and criteria, which are provided in {{International Code for Botanical Nomenclature (ICBN)|What is the full form of ICBN for plants?}}. You may ask, how are animals named? Animal taxonomists have evolved {{International Code of Zoological Nomenclature (ICZN)|What is the full form of ICZN for animals?}}. The scientific names ensure that each organism has only one name. Description of any organism should enable the people (in any part of the world) to arrive at the same name. They also ensure that such a name has not been used for any other known organism.',
            hinglishExplain:
              'Plants ke naming rules ICBN (for Botanical Nomenclature) deta hai aur animals ke ICZN (of Zoological Nomenclature). NEET mein "for" vs "of" wording ka trap aata hai, dhyaan dena!',
          },
          {
            id: 'p4-b4',
            type: 'paragraph',
            text: 'Biologists follow universally accepted principles to provide scientific names to known organisms. Each name has two components – the {{Generic name|What is the first component of a scientific name?}} and the {{specific epithet|What is the second component of a scientific name?}}. This system of providing a name with two components is called {{Binomial nomenclature|What is the two-component naming system called?}}. This naming system given by {{Carolus Linnaeus|Who proposed Binomial nomenclature?}} is being practised by biologists all over the world. This naming system using a two word format was found convenient. Let us take the example of mango to understand the way of providing scientific names better. The scientific name of mango is written as {{Mangifera indica|What is the scientific name of mango?}}. Let us see how it is a binomial name. In this name Mangifera represents the genus while indica, is a particular species, or a specific epithet. Other universal rules of nomenclature are as follows:',
            hinglishExplain:
              'Carolus Linnaeus ne Binomial nomenclature diya jisme har naam ke do parts hote hain: Generic name (jaise Mangifera) aur specific epithet (jaise indica).',
          },
          {
            id: 'p4-b5',
            type: 'list',
            text: '1. Biological names are generally in {{Latin|In which language are biological names generally written?}} and written in {{italics|In what font style are biological names printed?}}. They are Latinised or derived from Latin irrespective of their origin.',
            hinglishExplain:
              'Rule 1: Biological names hamesha Latin mein hote hain (ya Latinised kiye jaate hain) aur print mein italics mein likhe jaate hain.',
          },
          {
            id: 'p4-b6',
            type: 'list',
            text: '2. The first word in a biological name represents the {{genus|What does the first word in a biological name represent?}} while the second component denotes the {{specific epithet|What does the second component denote?}}.',
            hinglishExplain:
              'Rule 2: Pehla word genus batata hai aur doosra word specific epithet denote karta hai.',
          },
          {
            id: 'p4-b7',
            type: 'list',
            text: '3. Both the words in a biological name, when handwritten, are {{separately underlined|How must handwritten biological names be formatted?}}, or printed in italics to indicate their {{Latin origin|What do italics or underlining indicate?}}.',
            hinglishExplain:
              'Rule 3: Haath se likhte waqt dono words ko alag-alag underline karna compulsory hai—yeh unka Latin origin dikhata hai.',
          },
        ],
      },
      {
        pageNo: 5,
        ncertPage: 5,
        topic: 'Classification, Taxa, Taxonomy & Systematics',
        blocks: [
          {
            id: 'p5-b1',
            type: 'list',
            text: '4. The first word denoting the genus starts with a {{capital letter|How should the genus name begin?}} while the specific epithet starts with a {{small letter|How should the specific epithet begin?}}. It can be illustrated with the example of Mangifera indica.',
            hinglishExplain:
              'Rule 4: Genus ka pehla letter Capital (M) aur specific epithet ka pehla letter small (i) hota hai, jaise Mangifera indica.',
          },
          {
            id: 'p5-b2',
            type: 'paragraph',
            text: 'Name of the {{author|Whose name appears in abbreviated form at the end of a biological name?}} appears after the specific epithet, i.e., at the end of the biological name and is written in an abbreviated form, e.g., {{Mangifera indica Linn.|How is mango’s scientific name written with Linnaeus as author?}}. It indicates that this species was first described by Linnaeus.',
            hinglishExplain:
              'Author ka naam (jaise Linn.) specific epithet ke baad abbreviated form mein aata hai aur italics mein nahi likha jaata—iska matlab hai Linnaeus ne is species ko pehli baar describe kiya tha.',
          },
          {
            id: 'p5-b3',
            type: 'paragraph',
            text: 'Since it is nearly impossible to study all the living organisms, it is necessary to devise some means to make this possible. This process is {{classification|What is the process of grouping anything into convenient categories?}}. Classification is the process by which anything is grouped into convenient categories based on some {{easily observable characters|On what basis does classification group organisms?}}. For example, we easily recognise groups such as plants or animals or dogs, cats or insects. The moment we use any of these terms, we associate certain characters with the organism in that group. What image do you see when you think of a dog ? Obviously, each one of us will see ‘dogs’ and not ‘cats’. Now, if we were to think of ‘Alsatians’ we know what we are talking about. Similarly, suppose we were to say ‘mammals’, you would, of course, think of animals with {{external ears and body hair|Which two characters come to mind when we say mammals?}}. Likewise, in plants, if we try to talk of ‘Wheat’, the picture in each of our minds will be of wheat plants, not of rice or any other plant. Hence, all these - ‘Dogs’, ‘Cats’, ‘Mammals’, ‘Wheat’, ‘Rice’, ‘Plants’, ‘Animals’, etc., are convenient categories we use to study organisms. The scientific term for these categories is {{taxa|What is the scientific term for convenient categories like Dogs, Mammals, Plants?}}. Here you must recognise that taxa can indicate categories at {{very different levels|Can taxa indicate categories at the same or different levels?}}. ‘Plants’ – also form a taxa. ‘Wheat’ is also a taxa. Similarly, ‘animals’, ‘mammals’, ‘dogs’ are all taxa – but you know that a dog is a mammal and mammals are animals. Therefore, ‘animals’, ‘mammals’ and ‘dogs’ represent taxa at different levels.',
            hinglishExplain:
              'Observable characters ke basis par groups banana classification hai, aur in categories ka scientific term "taxa" hai. Yaad rakho: animals, mammals aur dogs sab taxa hain, bas alag-alag hierarchical levels par.',
          },
          {
            id: 'p5-b4',
            type: 'paragraph',
            text: 'Hence, based on characteristics, all living organisms can be classified into different taxa. This process of classification is {{taxonomy|What is the process of classifying living organisms into different taxa called?}}. {{External and internal structure, along with the structure of cell, development process and ecological information|Which five features form the basis of modern taxonomic studies?}} of organisms are essential and form the basis of modern taxonomic studies.',
            hinglishExplain:
              'Modern taxonomic studies ke 5 pillars NCERT se rat lo: external structure, internal structure, cell structure, development process aur ecological information—NEET ka favourite MCQ hai!',
          },
          {
            id: 'p5-b5',
            type: 'paragraph',
            text: 'Hence, {{characterisation, identification, classification and nomenclature|Which four processes are basic to taxonomy?}} are the processes that are basic to taxonomy. Taxonomy is not something new. Human beings have always been interested in knowing more and more about the various kinds of organisms, particularly with reference to their own use. In early days, human beings needed to find sources for their basic needs of food, clothing and shelter. Hence, the earliest classifications were based on the {{‘uses’|What were the earliest human classifications based on?}} of various organisms.',
            hinglishExplain:
              'Taxonomy ke 4 basic steps hain: Characterisation, Identification, Classification aur Nomenclature. Purane zamane mein classification sirf organisms ke "uses" (food, clothing, shelter) par based tha.',
          },
          {
            id: 'p5-b6',
            type: 'paragraph',
            text: 'Human beings were, since long, not only interested in knowing more about different kinds of organisms and their diversities, but also the {{relationships among them|What extra aspect besides diversity does systematics study?}}. This branch of study was referred to as {{systematics|What branch studies organisms, diversities, and their relationships?}}. The word systematics is derived from the Latin word {{‘systema’|Which Latin word is systematics derived from?}} which means systematic arrangement of organisms. Linnaeus used {{Systema Naturae|What was the title of Linnaeus’s famous publication?}} as the title of his publication.',
            hinglishExplain:
              'Systematics sirf diversity nahi balki organisms ke beech ke relationships bhi padhta hai. Latin word "systema" se bana hai aur Linnaeus ki famous book ka naam "Systema Naturae" hai.',
          },
        ],
      },
      {
        pageNo: 6,
        ncertPage: 6,
        topic: '1.2 Taxonomic Categories & Species',
        blocks: [
          {
            id: 'p6-b1',
            type: 'paragraph',
            text: 'The scope of systematics was later enlarged to include identification, nomenclature and classification. Systematics takes into account {{evolutionary relationships|What type of relationships does systematics take into account?}} between organisms.',
            hinglishExplain:
              'Systematics = Taxonomy + Evolutionary relationships (phylogeny). Yeh line direct Assertion-Reason mein aati hai.',
          },
          {
            id: 'p6-b2',
            type: 'heading',
            text: '1.2 TAXONOMIC CATEGORIES',
            hinglishExplain:
              'Ab hum 7 obligate taxonomic categories aur taxonomic hierarchy ko detail mein padhenge.',
          },
          {
            id: 'p6-b3',
            type: 'paragraph',
            text: 'Classification is not a single step process but involves {{hierarchy of steps|Does classification involve one step or a hierarchy of steps?}} in which each step represents a rank or category. Since the category is a part of overall taxonomic arrangement, it is called the {{taxonomic category|What is each rank in the overall taxonomic arrangement called?}} and all categories together constitute the {{taxonomic hierarchy|What do all taxonomic categories together constitute?}}. Each category, referred to as a unit of classification, in fact, represents a rank and is commonly termed as {{taxon (pl.: taxa)|What is each unit of classification or rank commonly termed?}}.',
            hinglishExplain:
              'Classification ek single step nahi balki steps ki hierarchy hai. Har step ek rank/category hai jise taxon kehte hain, aur saari categories milkar taxonomic hierarchy banati hain.',
          },
          {
            id: 'p6-b4',
            type: 'paragraph',
            text: 'Taxonomic categories and hierarchy can be illustrated by an example. Insects represent a group of organisms sharing common features like {{three pairs of jointed legs|Which defining feature do insects share per NCERT?}}. It means insects are recognisable concrete objects which can be classified, and thus were given a rank or category. Can you name other such groups of organisms? Remember, groups represent category. Category further denotes rank. Each rank or taxon, in fact, represents a unit of classification. These taxonomic groups/categories are {{distinct biological entities|Are taxonomic categories distinct biological entities or merely morphological aggregates?}} and not merely morphological aggregates.',
            hinglishExplain:
              'Insects mein three pairs of jointed legs hote hain. Important NCERT trap: taxonomic groups sirf morphological aggregates NAHI hain, balki distinct biological entities hain.',
          },
          {
            id: 'p6-b5',
            type: 'paragraph',
            text: 'Taxonomical studies of all known organisms have led to the development of common categories such as {{kingdom, phylum or division (for plants), class, order, family, genus and species|Name the 7 obligate taxonomic categories from highest to lowest?}}. All organisms, including those in the plant and animal kingdoms have {{species|Which is the lowest taxonomic category for all organisms?}} as the lowest category. Now the question you may ask is, how to place an organism in various categories? The basic requirement is the {{knowledge of characters|What is the basic requirement to place an organism in categories?}} of an individual or group of organisms. This helps in identifying similarities and dissimilarities among the individuals of the same kind of organisms as well as of other kinds of organisms.',
            hinglishExplain:
              '7 main categories yaad rakho: Kingdom → Phylum/Division → Class → Order → Family → Genus → Species. Plants aur animals dono mein lowest category hamesha Species hoti hai.',
          },
          {
            id: 'p6-b6',
            type: 'heading',
            text: '1.2.1 Species',
            hinglishExplain:
              'Species taxonomic hierarchy ki sabse chhoti aur basic category hai.',
          },
          {
            id: 'p6-b7',
            type: 'paragraph',
            text: 'Taxonomic studies consider a group of individual organisms with {{fundamental similarities|What type of similarities define a species?}} as a species. One should be able to distinguish one species from the other closely related species based on the {{distinct morphological differences|How is one species distinguished from a closely related species?}}. Let us consider Mangifera indica, {{Solanum tuberosum (potato)|What is the scientific name of potato?}} and {{Panthera leo (lion)|What is the scientific name of lion?}}. All the three names, indica, tuberosum and leo, represent the specific epithets, while the first words Mangifera, Solanum and Panthera are genera and represents another higher level of taxon or category. Each genus may have one or more than one specific epithets representing different organisms, but having morphological similarities. For example, Panthera has another specific epithet called {{tigris|Which other specific epithet belongs to genus Panthera?}} and Solanum includes species like {{nigrum and melongena|Name two other specific epithets in genus Solanum?}}.',
            hinglishExplain:
              'Fundamental similarities wale organisms species banate hain, aur closely related species ko distinct morphological differences se alag kiya jaata hai. Ek hi genus mein kai species ho sakti hain jaise Panthera leo/tigris aur Solanum tuberosum/nigrum/melongena.',
          },
        ],
      },
      {
        pageNo: 7,
        ncertPage: 7,
        topic: 'Genus, Family, Order, Class & Phylum',
        blocks: [
          {
            id: 'p7-b1',
            type: 'paragraph',
            text: 'Human beings belong to the species {{sapiens|Which species do human beings belong to?}} which is grouped in the genus {{Homo|Which genus are human beings grouped in?}}. The scientific name thus, for human being, is written as Homo sapiens.',
            hinglishExplain:
              'Insaan ka species sapiens aur genus Homo hai, isliye scientific name Homo sapiens likha jaata hai.',
          },
          {
            id: 'p7-b2',
            type: 'heading',
            text: '1.2.2 Genus',
            hinglishExplain:
              'Related species ka group milkar Genus banata hai.',
          },
          {
            id: 'p7-b3',
            type: 'paragraph',
            text: 'Genus comprises a group of {{related species|What does a genus comprise?}} which has more characters in common in comparison to species of other genera. We can say that genera are aggregates of closely related species. For example, {{potato and brinjal|Which two plants belong to the same genus Solanum?}} are two different species but both belong to the genus Solanum. Lion (Panthera leo), {{leopard (P. pardus)|What is the scientific name of leopard?}} and tiger (P. tigris) with several common features, are all species of the genus Panthera. This genus differs from another genus {{Felis|Which genus includes cats?}} which includes cats.',
            hinglishExplain:
              'Potato aur brinjal alag species hain par dono genus Solanum mein aate hain. Waise hi lion, leopard (P. pardus) aur tiger genus Panthera mein aate hain, jabki cats alag genus Felis mein hoti hain.',
          },
          {
            id: 'p7-b4',
            type: 'heading',
            text: '1.2.3 Family',
            hinglishExplain:
              'Related genera milkar Family banate hain, aur yahan similarities species/genus se kam hoti hain.',
          },
          {
            id: 'p7-b5',
            type: 'paragraph',
            text: 'The next category, Family, has a group of {{related genera|What does a family contain?}} with still less number of similarities as compared to genus and species. Families are characterised on the basis of both {{vegetative and reproductive features|Which two types of features characterise plant families?}} of plant species. Among plants for example, three different genera {{Solanum, Petunia and Datura|Which three plant genera are placed in family Solanaceae?}} are placed in the family {{Solanaceae|Which family contains Solanum, Petunia and Datura?}}. Among animals for example, genus Panthera, comprising lion, tiger, leopard is put along with genus, Felis (cats) in the family {{Felidae|Which family includes both Panthera and Felis?}}. Similarly, if you observe the features of a cat and a dog, you will find some similarities and some differences as well. They are separated into two different families – {{Felidae and Canidae|Which two families separate cats and dogs?}}, respectively.',
            hinglishExplain:
              'Plant families vegetative aur reproductive dono features par based hoti hain (jaise Solanum, Petunia, Datura → Solanaceae). Animals mein Panthera + Felis = Felidae (cat family), aur dog = Canidae.',
          },
          {
            id: 'p7-b6',
            type: 'heading',
            text: '1.2.4 Order',
            hinglishExplain:
              'Order aur uske upar ki categories characters ke aggregates par pehchaani jaati hain.',
          },
          {
            id: 'p7-b7',
            type: 'paragraph',
            text: 'You have seen earlier that categories like species, genus and families are based on a number of similar characters. Generally, order and other higher taxonomic categories are identified based on the {{aggregates of characters|On what basis are order and higher taxonomic categories identified?}}. Order being a higher category, is the {{assemblage of families|What is an order an assemblage of?}} which exhibit a few similar characters. The similar characters are less in number as compared to different genera included in a family. Plant families like {{Convolvulaceae, Solanaceae|Which two plant families belong to order Polymoniales?}} are included in the order {{Polymoniales|Which plant order includes Convolvulaceae and Solanaceae?}} mainly based on the {{floral characters|On what characters is order Polymoniales mainly based?}}. The animal order, {{Carnivora|Which animal order includes Felidae and Canidae?}}, includes families like Felidae and Canidae.',
            hinglishExplain:
              'Super high-yield NEET line: Plant families Convolvulaceae aur Solanaceae ko "floral characters" ke basis par order Polymoniales mein rakha gaya hai, jabki animal order Carnivora mein Felidae aur Canidae aate hain.',
          },
          {
            id: 'p7-b8',
            type: 'heading',
            text: '1.2.5 Class',
            hinglishExplain:
              'Related orders ko ek saath Class mein rakha jaata hai.',
          },
          {
            id: 'p7-b9',
            type: 'paragraph',
            text: 'This category includes {{related orders|What does a class include?}}. For example, order {{Primata|Which order comprises monkey, gorilla and gibbon?}} comprising monkey, gorilla and gibbon is placed in class {{Mammalia|Which class contains both Primata and Carnivora?}} along with order Carnivora that includes animals like tiger, cat and dog. Class Mammalia has other orders also.',
            hinglishExplain:
              'Order Primata (monkey, gorilla, gibbon) aur order Carnivora (tiger, cat, dog) dono milkar class Mammalia mein aate hain.',
          },
          {
            id: 'p7-b10',
            type: 'heading',
            text: '1.2.6 Phylum',
            hinglishExplain:
              'Animals ki related classes milkar Phylum banati hain, aur plants mein is level ko Division kehte hain.',
          },
          {
            id: 'p7-b11',
            type: 'paragraph',
            text: 'Classes comprising animals like fishes, amphibians, reptiles, birds along with mammals constitute the next higher category called Phylum.',
            hinglishExplain:
              'Fishes, amphibians, reptiles, birds aur mammals ki classes milkar Phylum level banati hain.',
          },
        ],
      },
      {
        pageNo: 8,
        ncertPage: 8,
        topic: 'Kingdom, Hierarchy Trend & Table 1.1',
        blocks: [
          {
            id: 'p8-b1',
            type: 'paragraph',
            text: 'All these, based on the common features like {{presence of notochord and dorsal hollow neural system|Which two features place vertebrates in phylum Chordata?}}, are included in phylum {{Chordata|Which phylum includes fishes, amphibians, reptiles, birds and mammals?}}. In case of plants, classes with a few similar characters are assigned to a higher category called {{Division|What is the plant equivalent of animal Phylum?}}.',
            hinglishExplain:
              'Notochord aur dorsal hollow neural system ki wajah se yeh saari classes Phylum Chordata mein aati hain. Plants mein Phylum ki jagah Division word use hota hai.',
          },
          {
            id: 'p8-b2',
            type: 'heading',
            text: '1.2.7 Kingdom',
            hinglishExplain:
              'Taxonomic hierarchy ki sabse highest category Kingdom hoti hai.',
          },
          {
            id: 'p8-b3',
            type: 'paragraph',
            text: 'All animals belonging to various phyla are assigned to the highest category called {{Kingdom Animalia|What is the highest category for all animals?}} in the classification system of animals. The {{Kingdom Plantae|What is the highest category for all plants?}}, on the other hand, is distinct, and comprises all plants from various divisions. Henceforth, we will refer to these two groups as animal and plant kingdoms.',
            hinglishExplain:
              'Saare animal phyla Kingdom Animalia mein aur saare plant divisions Kingdom Plantae mein rakhe jaate hain.',
          },
          {
            id: 'p8-b4',
            type: 'caption',
            text: 'Figure 1.1 Taxonomic categories showing hierarchical arrangement in ascending order: {{Species → Genus → Family → Order → Class → Phylum or Division → Kingdom|Recite the ascending taxonomic hierarchy from Species to Kingdom?}}.',
            hinglishExplain:
              'Ascending order (chhote se bada) yaad rakho: Species → Genus → Family → Order → Class → Phylum/Division → Kingdom.',
          },
          {
            id: 'p8-b5',
            type: 'paragraph',
            text: 'Look at the hierarchy in Figure 1.1. Can you recall the basis of arrangement? Say, for example, as we go higher from species to kingdom, the number of common characteristics goes on {{decreasing|What happens to common characteristics from species to kingdom?}}. {{Lower the taxa, more are the characteristics|Which taxa level shares more common characteristics?}} that the members within the taxon share. {{Higher the category, greater is the difficulty|What happens to difficulty of determining relationships at higher categories?}} of determining the relationship to other taxa at the same level. Hence, the problem of classification becomes more complex.',
            hinglishExplain:
              'Yeh paragraph NEET ka goldmine hai: Species se Kingdom upar jaane par common characters GHATTE hain, aur same level par doosre taxa se relationship nikaalna zyada mushkil (complex) ho jaata hai.',
          },
          {
            id: 'p8-b6',
            type: 'caption',
            text: 'TABLE 1.1 Organisms with their Taxonomic Categories — Man, Housefly, Mango, and Wheat.',
            hinglishExplain:
              'Table 1.1 ke chaaron organisms (Man, Housefly, Mango, Wheat) ka har ek column NEET mein direct match-the-following mein aata hai!',
          },
          {
            id: 'p8-b7',
            type: 'list',
            text: 'Man — Biological Name: {{Homo sapiens|Biological name of Man?}} | Genus: Homo | Family: {{Hominidae|Family of Man?}} | Order: {{Primata|Order of Man?}} | Class: Mammalia | Phylum: Chordata.',
            hinglishExplain:
              'Man: Homo sapiens, Family Hominidae, Order Primata, Class Mammalia, Phylum Chordata.',
          },
          {
            id: 'p8-b8',
            type: 'list',
            text: 'Housefly — Biological Name: {{Musca domestica|Biological name of Housefly?}} | Genus: Musca | Family: {{Muscidae|Family of Housefly?}} | Order: {{Diptera|Order of Housefly?}} | Class: {{Insecta|Class of Housefly?}} | Phylum: Arthropoda.',
            hinglishExplain:
              'Housefly bahut baar NEET mein pucha gaya hai: Musca domestica, Family Muscidae, Order Diptera, Class Insecta, Phylum Arthropoda.',
          },
          {
            id: 'p8-b9',
            type: 'list',
            text: 'Mango — Biological Name: Mangifera indica | Genus: Mangifera | Family: {{Anacardiaceae|Family of Mango?}} | Order: {{Sapindales|Order of Mango?}} | Class: {{Dicotyledonae|Class of Mango?}} | Division: Angiospermae.',
            hinglishExplain:
              'Mango ka Family Anacardiaceae aur Order Sapindales sabse zyada confuse karta hai—acche se yaad kar lo, Class Dicotyledonae hai.',
          },
          {
            id: 'p8-b10',
            type: 'list',
            text: 'Wheat — Biological Name: {{Triticum aestivum|Biological name of Wheat?}} | Genus: Triticum | Family: {{Poaceae|Family of Wheat?}} | Order: {{Poales|Order of Wheat?}} | Class: {{Monocotyledonae|Class of Wheat?}} | Division: Angiospermae.',
            hinglishExplain:
              'Wheat: Triticum aestivum, Family Poaceae, Order Poales, Class Monocotyledonae aur Division Angiospermae.',
          },
        ],
      },
      {
        pageNo: 9,
        ncertPage: 9,
        topic: 'Summary & NCERT Exercises',
        blocks: [
          {
            id: 'p9-b1',
            type: 'heading',
            text: 'SUMMARY',
            hinglishExplain:
              'Chapter Summary ko kabhi skip mat karna—kai baar NCERT summary ki lines directly statement questions mein aati hain.',
          },
          {
            id: 'p9-b2',
            type: 'paragraph',
            text: 'The living world is rich in variety. Millions of plants and animals have been identified and described but a large number still remains unknown. The very range of organisms in terms of size, colour, habitat, physiological and morphological features make us seek the defining characteristics of living organisms. In order to facilitate the study of kinds and diversity of organisms, biologists have evolved certain rules and principles for identification, nomenclature and classification of organisms. The branch of knowledge dealing with these aspects is referred to as {{taxonomy|Which branch deals with rules for identification, nomenclature and classification?}}.',
            hinglishExplain:
              'Organisms ke identification, nomenclature aur classification ke rules aur principles se deal karne wali branch taxonomy kehlati hai.',
          },
          {
            id: 'p9-b3',
            type: 'paragraph',
            text: 'The taxonomic studies of various species of plants and animals are useful in {{agriculture, forestry, industry|In which three applied fields are taxonomic studies useful?}} and in general for knowing our bio-resources and their diversity. The basics of taxonomy like identification, naming and classification of organisms are universally evolved under international codes. Based on the resemblances and distinct differences, each organism is identified and assigned a correct scientific/biological name comprising two words as per the {{binomial system of nomenclature|Which system assigns a two-word biological name?}}. An organism represents/occupies a place or position in the system of classification. There are many categories/ranks which are generally referred to as {{taxonomic categories or taxa|What are the classification ranks generally referred to as?}}. All the categories constitute a {{taxonomic hierarchy|What do all categories constitute together?}}.',
            hinglishExplain:
              'Taxonomic studies agriculture, forestry, industry aur bio-resources samajhne mein madad karti hain. Har organism classification system mein ek specific position (taxon) occupy karta hai.',
          },
          {
            id: 'p9-b4',
            type: 'heading',
            text: 'EXERCISES',
            hinglishExplain:
              'NCERT back exercises ke sawaal conceptual clarity check karne ke liye zaroor dekho—especially Q.5 aur Q.7.',
          },
          {
            id: 'p9-b5',
            type: 'list',
            text: '1. Why are living organisms classified? 2. Why are the classification systems changing every now and then? 3. What different criteria would you choose to classify people that you meet often? 4. What do we learn from identification of individuals and populations?',
            hinglishExplain:
              'Naye evolutionary aur molecular data milne ki wajah se classification systems samay ke saath refine hote rehte hain.',
          },
          {
            id: 'p9-b6',
            type: 'list',
            text: '5. Given below is the scientific name of Mango. Identify the correctly written name: Mangifera Indica vs {{Mangifera indica|Which of the two mango names follows binomial capitalisation rules?}}.',
            hinglishExplain:
              'Specific epithet "indica" hamesha small letter se shuru hota hai, isliye Mangifera indica correct hai.',
          },
          {
            id: 'p9-b7',
            type: 'list',
            text: '6. Define a taxon. Give some examples of taxa at different hierarchical levels. 7. Identify the correct sequence of taxonomical categories: {{(a) Species → Order → Phylum → Kingdom and (c) Species → Genus → Order → Phylum|Which sequences in Exercise Q.7 are in correct ascending order?}}.',
            hinglishExplain:
              'Q.7 mein (a) aur (c) dono sahi ascending sequences hain, jabki (b) galat hai kyunki usme Genus ko Species se pehle rakh diya gaya hai!',
          },
          {
            id: 'p9-b8',
            type: 'list',
            text: '8. Try to collect all the currently accepted meanings for the word ‘species’. Discuss with your teacher the meaning of species in case of higher plants and animals on one hand, and bacteria on the other hand. 9. Define and understand: (i) Phylum (ii) Class (iii) Family (iv) Order (v) Genus. 10. Illustrate the taxonomical hierarchy with suitable examples of a plant and an animal.',
            hinglishExplain:
              'Higher sexually reproducing plants/animals mein biological species concept (interbreeding) lagta hai, jabki bacteria mein asexual reproduction ke karan morphological/genetic criteria use hote hain.',
          },
        ],
      },
    ],
  },
];

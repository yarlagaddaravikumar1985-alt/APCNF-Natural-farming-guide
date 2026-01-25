
import type { Preparation } from '../types';

type Language = 'en' | 'te' | 'hi';

type PreparationData = {
    [key in Language]: Preparation[]
}

const preparationsData: PreparationData = {
    en: [
        {
            id: 'beejamrutham',
            name: 'Beejamrutham (Seed Treatment)',
            description: 'A treatment to protect seeds from fungal diseases and provide initial nutrients for germination.',
            ingredients: [
                { name: 'Water', quantity: '20 Litres' },
                { name: 'Cow Dung (Desi)', quantity: '5 Kg' },
                { name: 'Cow Urine (Desi)', quantity: '5 Litres' },
                { name: 'Lime (Edible)', quantity: '50 Grams' },
                { name: 'Handful of soil from the farm', quantity: '1 Handful' },
            ],
            steps: [
                { title: 'Step 1: Mix Dung', description: 'Take 5 kg of local cow dung in a cloth and tie it in a bundle. Hang it in a container with 20 litres of water for 12 hours.' },
                { title: 'Step 2: Add Urine & Lime', description: 'Take 5 litres of cow urine and 50 grams of lime in a separate container and stir well.' },
                { title: 'Step 3: Combine', description: 'After 12 hours, squeeze the dung bundle into the water. Add the urine-lime mixture and a handful of soil. Stir well.' },
                { title: 'Step 4: Application', description: 'Beejamrutham is ready. Treat seeds by soaking or rubbing, then dry them in the shade before sowing.' },
            ],
        },
        {
            id: 'jeevamrutham',
            name: 'Jeevamrutham (Microbial Culture)',
            description: 'A rich source of microbes that enhances soil fertility and nutrient availability.',
            ingredients: [
                { name: 'Water', quantity: '200 Litres' },
                { name: 'Cow Dung (Desi)', quantity: '10 Kg' },
                { name: 'Cow Urine (Desi)', quantity: '10 Litres' },
                { name: 'Jaggery', quantity: '2 Kg' },
                { name: 'Besan (Pulse Flour)', quantity: '2 Kg' },
                { name: 'Handful of soil', quantity: '1 Handful' },
            ],
            steps: [
                { title: 'Step 1: Prepare Barrel', description: 'Take 200 litres of water in a barrel.'},
                { title: 'Step 2: Add Ingredients', description: 'Add 10 kg cow dung, 10 litres cow urine, 2 kg jaggery, 2 kg pulse flour, and a handful of soil.'},
                { title: 'Step 3: Stir', description: 'Stir the solution well in a clockwise direction for a few minutes.'},
                { title: 'Step 4: Ferment', description: 'Cover the barrel with a gunny bag and let it ferment for 48 hours. Stir the solution clockwise twice a day.'},
                { title: 'Step 5: Application', description: 'After 48 hours, Jeevamrutham is ready. Apply it to the soil with irrigation water or by spraying.'},
            ],
        },
        {
            id: 'ghanajeevamrutham',
            name: 'Ghana Jeevamrutham (Solid Manure)',
            description: 'A solid, slow-release manure that provides nutrients to the soil for a longer period (up to 6 months).',
            ingredients: [
                { name: 'Cow Dung (Desi, dried)', quantity: '100 Kg' },
                { name: 'Jaggery', quantity: '2 Kg' },
                { name: 'Besan (Pulse Flour)', quantity: '2 Kg' },
                { name: 'Handful of soil', quantity: '1 Handful' },
                { name: 'Cow Urine (Desi)', quantity: 'Sufficient to moisten' },
            ],
            steps: [
                { title: 'Step 1: Spread Dung', description: 'Spread 100 kg of cow dung on a clean, dry surface. Break up any large lumps.' },
                { title: 'Step 2: Add Ingredients', description: 'Create a solution with 2 kg of jaggery, 2 kg of pulse flour, and a sufficient amount of cow urine. Sprinkle this solution over the cow dung.' },
                { title: 'Step 3: Mix Thoroughly', description: 'Add a handful of soil and mix everything together thoroughly to form a uniform heap.' },
                { title: 'Step 4: Dry', description: 'Cover the heap and let it ferment for 24 to 48 hours. Then, spread it out to dry in the shade for 10-15 days, turning it periodically.' },
                { title: 'Step 5: Store & Apply', description: 'Once completely dry, crush it into a powder. Store it in a cool, dry place. Apply to the soil during land preparation.' },
            ],
        },
        {
            id: 'neemastram',
            name: 'Neemastram',
            description: 'A powerful, broad-spectrum pest repellent effective against sucking pests and small caterpillars.',
            ingredients: [
                { name: 'Neem leaves or seed powder', quantity: '5 Kg' },
                { name: 'Cow Urine (Desi)', quantity: '5 Litres' },
                { name: 'Cow Dung (Desi)', quantity: '2 Kg' },
                { name: 'Water', quantity: '100 Litres' },
            ],
            steps: [
                { title: 'Step 1: Mix Ingredients', description: 'Mix neem leaves/powder, cow urine, and cow dung in a large drum with 100 litres of water.' },
                { title: 'Step 2: Ferment', description: 'Stir the solution well and let it ferment for 24 to 48 hours, covered with a cloth.' },
                { title: 'Step 3: Filter & Use', description: 'Filter the solution through a fine cloth. It is now ready to be sprayed on crops.' },
                { title: 'Step 4: Application', description: 'Spray during morning or evening hours. It is effective for managing a wide range of pests as a preventive measure.' },
            ],
        },
        {
            id: 'brahmastram',
            name: 'Brahmastram',
            description: 'A more potent pest repellent for controlling larger caterpillars and more resilient pests.',
            ingredients: [
                { name: 'Neem leaves paste', quantity: '3 Kg' },
                { name: 'Custard Apple leaves paste', quantity: '2 Kg' },
                { name: 'Papaya leaves paste', quantity: '2 Kg' },
                { name: 'Pomegranate leaves paste', quantity: '2 Kg' },
                { name: 'Guava leaves paste', quantity: '2 Kg' },
                { name: 'Cow Urine (Desi)', quantity: '10 Litres' },
            ],
            steps: [
                { title: 'Step 1: Mix Pastes', description: 'Mix all the different leaf pastes into 10 litres of cow urine in a large pot.' },
                { title: 'Step 2: Boil Solution', description: 'Boil the mixture 4-5 times with pauses in between, until the volume is reduced by half.' },
                { title: 'Step 3: Cool & Filter', description: 'Let the solution cool completely for 48 hours. After cooling, filter it through a fine cloth.' },
                { title: 'Step 4: Store & Use', description: 'Store in a bottle in a cool, dark place. Can be stored for up to 6 months. For application, mix 2-3 litres of Brahmastram in 100 litres of water for one acre.' },
            ],
        },
        {
            id: 'agniastram',
            name: 'Agniastram',
            description: 'A very strong pest repellent, used for severe infestations of leaf rollers, stem borers, and fruit borers.',
            ingredients: [
                { name: 'Cow Urine (Desi)', quantity: '20 Litres' },
                { name: 'Neem leaves paste', quantity: '2 Kg' },
                { name: 'Tobacco powder', quantity: '500 Grams' },
                { name: 'Green Chilli paste', quantity: '500 Grams' },
                { name: 'Garlic paste', quantity: '500 Grams' },
            ],
            steps: [
                { title: 'Step 1: Combine Ingredients', description: 'Mix all the ingredients (cow urine, neem paste, tobacco, chilli, garlic) in a large clay pot.' },
                { title: 'Step 2: Boil Solution', description: 'Bring the mixture to a boil 4 times with pauses in between.' },
                { title: 'Step 3: Cool & Ferment', description: 'Let the mixture cool down and ferment for 48 hours. Keep it covered.' },
                { title: 'Step 4: Filter & Use', description: 'Filter the solution with a fine cloth. For application, mix 2-3 litres of Agniastram with 100 litres of water and spray on one acre.' },
            ],
        },
        {
            id: 'dashaparni',
            name: 'Dashaparni Kashayam',
            description: 'A decoction of ten different leaves, acting as a potent, broad-spectrum pest and disease controller.',
            ingredients: [
                { name: '10 types of bitter leaves (e.g., Neem, Pongamia, Custard Apple, Papaya, etc.)', quantity: '2 Kg each' },
                { name: 'Green Chilli paste', quantity: '500 Grams' },
                { name: 'Garlic paste', quantity: '500 Grams' },
                { name: 'Cow Urine (Desi)', quantity: '10 Litres' },
                { name: 'Water', quantity: '200 Litres' },
            ],
            steps: [
                { title: 'Step 1: Prepare Leaves', description: 'Crush the 20 kg of assorted leaves.' },
                { title: 'Step 2: Mix all Ingredients', description: 'In a 200-litre drum, add the crushed leaves, chilli paste, garlic paste, and cow urine. Fill the rest of the drum with water.' },
                { title: 'Step 3: Ferment', description: 'Let the mixture ferment for one month. Stir it daily in a clockwise direction.' },
                { title: 'Step 4: Filter & Use', description: 'After one month, filter the solution. For application, mix 5-7 litres of the extract in 100 litres of water and spray over one acre.' },
            ],
        },
        {
            id: 'sour_buttermilk',
            name: 'Sour Buttermilk Spray',
            description: 'An effective fungicide for controlling powdery mildew and other fungal diseases.',
            ingredients: [
                { name: 'Sour Buttermilk (5-7 days old)', quantity: '5 Litres' },
                { name: 'Water', quantity: '100 Litres' },
            ],
            steps: [
                { title: 'Step 1: Mix', description: 'Mix the sour buttermilk thoroughly with 100 litres of water.' },
                { title: 'Step 2: Filter', description: 'Filter the solution through a fine cloth to prevent sprayer nozzle blockage.' },
                { title: 'Step 3: Application', description: 'Spray on the affected plants, ensuring good coverage on the leaves.' },
            ],
        },
        {
            id: 'ginger_garlic_chilli',
            name: 'Ginger-Garlic-Chilli Extract',
            description: 'A potent extract used to prevent and control fungal diseases like Blast disease in paddy.',
            ingredients: [
                { name: 'Ginger', quantity: '250 Grams' },
                { name: 'Garlic', quantity: '500 Grams' },
                { name: 'Green Chilli', quantity: '250 Grams' },
                 { name: 'Water', quantity: '6 Litres' },
            ],
            steps: [
                { title: 'Step 1: Grind', description: 'Grind ginger, garlic, and green chillies into a very fine paste.' },
                { title: 'Step 2: Mix with Water', description: 'Mix the paste with 6 litres of water and let it sit overnight.' },
                { title: 'Step 3: Filter & Use', description: 'The next day, filter the solution through a cloth. For application, dilute 1 litre of this extract in 100 litres of water and spray.' },
            ],
        },
    ],
    te: [
        {
            id: 'beejamrutham',
            name: 'బీజామృతం (విత్తన శుద్ధి)',
            description: 'విత్తనాలను ఫంగల్ వ్యాధుల నుండి రక్షించడానికి మరియు అంకురోత్పత్తికి ప్రాథమిక పోషకాలను అందించడానికి ఒక చికిత్స.',
            ingredients: [
                { name: 'నీరు', quantity: '20 లీటర్లు' },
                { name: 'దేశీ ఆవు పేడ', quantity: '5 కిలోలు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: '5 లీటర్లు' },
                { name: 'సున్నం (తినేది)', quantity: '50 గ్రాములు' },
                { name: 'పొలం నుండి గుప్పెడు మట్టి', quantity: '1 గుప్పెడు' },
            ],
            steps: [
                { title: 'దశ 1: పేడ కలపండి', description: '5 కిలోల స్థానిక ఆవు పేడను ఒక గుడ్డలో తీసుకుని మూట కట్టండి. దానిని 20 లీటర్ల నీటితో ఉన్న కంటైనర్‌లో 12 గంటలు వేలాడదీయండి.' },
                { title: 'దశ 2: మూత్రం & సున్నం కలపండి', description: '5 లీటర్ల ఆవు మూత్రం మరియు 50 గ్రాముల సున్నం ఒక ప్రత్యేక కంటైనర్‌లో తీసుకుని బాగా కలపండి.' },
                { title: 'దశ 3: కలపండి', description: '12 గంటల తర్వాత, పేడ మూటను నీటిలో పిండండి. మూత్రం-సున్నం మిశ్రమాన్ని మరియు గుప్పెడు మట్టిని కలపండి. బాగా కలపండి.' },
                { title: 'దశ 4: వాడకం', description: 'బీజామృతం సిద్ధంగా ఉంది. విత్తనాలను నానబెట్టడం లేదా రుద్దడం ద్వారా శుద్ధి చేసి, విత్తే ముందు నీడలో ఆరబెట్టండి.' },
            ],
        },
        {
            id: 'jeevamrutham',
            name: 'జీవామృతం (సూక్ష్మజీవుల కల్చర్)',
            description: 'నేల సారాన్ని మరియు పోషకాల లభ్యతను పెంచే సూక్ష్మజీవుల యొక్క గొప్ప మూలం.',
            ingredients: [
                { name: 'నీరు', quantity: '200 లీటర్లు' },
                { name: 'దేశీ ఆవు పేడ', quantity: '10 కిలోలు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: '10 లీటర్లు' },
                { name: 'బెల్లం', quantity: '2 కిలోలు' },
                { name: 'శనగపిండి', quantity: '2 కిలోలు' },
                { name: 'గుప్పెడు మట్టి', quantity: '1 గుప్పెడు' },
            ],
            steps: [
                { title: 'దశ 1: బ్యారెల్ సిద్ధం చేయండి', description: 'ఒక బ్యారెల్‌లో 200 లీటర్ల నీరు తీసుకోండి.' },
                { title: 'దశ 2: పదార్థాలు కలపండి', description: '10 కిలోల ఆవు పేడ, 10 లీటర్ల ఆవు మూత్రం, 2 కిలోల బెల్లం, 2 కిలోల శనగపిండి, మరియు గుప్పెడు మట్టి కలపండి.' },
                { title: 'దశ 3: కలపండి', description: 'ద్రావణాన్ని కొన్ని నిమిషాల పాటు సవ్యదిశలో బాగా కలపండి.' },
                { title: 'దశ 4: పులియబెట్టండి', description: 'బ్యారెల్‌ను గోనె సంచితో కప్పి 48 గంటలు పులియబెట్టండి. ద్రావణాన్ని రోజుకు రెండుసార్లు సవ్యదిశలో కలపండి.' },
                { title: 'దశ 5: వాడకం', description: '48 గంటల తర్వాత, జీవామృతం సిద్ధంగా ఉంది. దీనిని నీటిపారుదల ద్వారా లేదా పిచికారీ చేయడం ద్వారా నేలకు అందించండి.' },
            ],
        },
        {
            id: 'ghanajeevamrutham',
            name: 'ఘనజీవామృతం (ఘన ఎరువు)',
            description: 'ఇది నేలకు ఎక్కువ కాలం (6 నెలల వరకు) పోషకాలను అందించే ఘన, నెమ్మదిగా విడుదలయ్యే ఎరువు.',
            ingredients: [
                { name: 'దేశీ ఆవు పేడ (ఎండినది)', quantity: '100 కిలోలు' },
                { name: 'బెల్లం', quantity: '2 కిలోలు' },
                { name: 'శనగపిండి', quantity: '2 కిలోలు' },
                { name: 'గుప్పెడు మట్టి', quantity: '1 గుప్పెడు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: 'తడిపేందుకు సరిపడా' },
            ],
            steps: [
                { title: 'దశ 1: పేడను పరచండి', description: '100 కిలోల ఆవు పేడను శుభ్రమైన, పొడి ఉపరితలంపై పరచండి. పెద్ద గడ్డలను విరగ్గొట్టండి.' },
                { title: 'దశ 2: పదార్థాలు కలపండి', description: '2 కిలోల బెల్లం, 2 కిలోల శనగపిండి, మరియు తగినంత ఆవు మూత్రంతో ఒక ద్రావణాన్ని సృష్టించండి. ఈ ద్రావణాన్ని ఆవు పేడపై చల్లండి.' },
                { title: 'దశ 3: బాగా కలపండి', description: 'గుప్పెడు మట్టిని వేసి, అన్నింటినీ బాగా కలిపి ఒకేలాంటి కుప్పగా చేయండి.' },
                { title: 'దశ 4: ఆరబెట్టండి', description: 'కుప్పను కప్పి 24 నుండి 48 గంటలు పులియబెట్టండి. ఆ తర్వాత, 10-15 రోజులు నీడలో ఆరబెట్టండి, క్రమానుగతంగా కలుపుతూ ఉండండి.' },
                { title: 'దశ 5: నిల్వ & వాడకం', description: 'పూర్తిగా ఆరిన తర్వాత, దానిని పొడిగా చేయండి. చల్లని, పొడి ప్రదేశంలో నిల్వ చేయండి. భూమి తయారీ సమయంలో నేలకు అందించండి.' },
            ],
        },
        {
            id: 'neemastram',
            name: 'నీమాస్త్రం',
            description: 'రసం పీల్చే పురుగులు మరియు చిన్న గొంగళి పురుగులకు వ్యతిరేకంగా పనిచేసే శక్తివంతమైన, విస్తృత-శ్రేణి పురుగుల వికర్షకం.',
            ingredients: [
                { name: 'వేప ఆకులు లేదా గింజల పొడి', quantity: '5 కిలోలు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: '5 లీటర్లు' },
                { name: 'దేశీ ఆవు పేడ', quantity: '2 కిలోలు' },
                { name: 'నీరు', quantity: '100 లీటర్లు' },
            ],
            steps: [
                { title: 'దశ 1: పదార్థాలను కలపండి', description: 'వేప ఆకులు/పొడి, ఆవు మూత్రం, మరియు ఆవు పేడను 100 లీటర్ల నీటితో ఒక పెద్ద డ్రమ్ములో కలపండి.' },
                { title: 'దశ 2: పులియబెట్టండి', description: 'ద్రావణాన్ని బాగా కలిపి, గుడ్డతో కప్పి 24 నుండి 48 గంటలు పులియబెట్టండి.' },
                { title: 'దశ 3: వడపోసి వాడండి', description: 'ద్రావణాన్ని సన్నని గుడ్డతో వడపోయండి. ఇది ఇప్పుడు పంటలపై పిచికారీ చేయడానికి సిద్ధంగా ఉంది.' },
                { title: 'దశ 4: వాడకం', description: 'ఉదయం లేదా సాయంత్రం వేళల్లో పిచికారీ చేయండి. ఇది నివారణ చర్యగా అనేక రకాల పురుగులను నిర్వహించడానికి ప్రభావవంతంగా ఉంటుంది.' },
            ],
        },
        {
            id: 'brahmastram',
            name: 'బ్రహ్మాస్త్రం',
            description: 'పెద్ద గొంగళి పురుగులు మరియు మరింత నిరోధక పురుగులను నియంత్రించడానికి మరింత శక్తివంతమైన పురుగుల వికర్షకం.',
            ingredients: [
                { name: 'వేపాకు ముద్ద', quantity: '3 కిలోలు' },
                { name: 'సీతాఫలం ఆకు ముద్ద', quantity: '2 కిలోలు' },
                { name: 'బొప్పాయి ఆకు ముద్ద', quantity: '2 కిలోలు' },
                { name: 'దానిమ్మ ఆకు ముద్ద', quantity: '2 కిలోలు' },
                { name: 'జామ ఆకు ముద్ద', quantity: '2 కిలోలు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: '10 లీటర్లు' },
            ],
            steps: [
                { title: 'దశ 1: ముద్దలను కలపండి', description: 'అన్ని రకాల ఆకుల ముద్దలను 10 లీటర్ల ఆవు మూత్రంలో ఒక పెద్ద కుండలో కలపండి.' },
                { title: 'దశ 2: ద్రావణాన్ని మరిగించండి', description: 'ఈ మిశ్రమాన్ని మధ్యమధ్యలో ఆపుతూ 4-5 సార్లు మరిగించండి, పరిమాణం సగానికి తగ్గే వరకు.' },
                { title: 'దశ 3: చల్లార్చి వడపోయండి', description: 'ద్రావణాన్ని 48 గంటల పాటు పూర్తిగా చల్లారనివ్వండి. చల్లారిన తర్వాత, సన్నని గుడ్డతో వడపోయండి.' },
                { title: 'దశ 4: నిల్వ & వాడకం', description: 'చల్లని, చీకటి ప్రదేశంలో ఒక సీసాలో నిల్వ చేయండి. 6 నెలల వరకు నిల్వ ఉంటుంది. వాడటానికి, ఎకరాకు 2-3 లీటర్ల బ్రహ్మాస్త్రాన్ని 100 లీటర్ల నీటిలో కలపండి.' },
            ],
        },
        {
            id: 'agniastram',
            name: 'అగ్నిఅస్త్రం',
            description: 'ఆకు ముడతలు, కాండం తొలిచే పురుగులు, మరియు పండు తొలిచే పురుగుల తీవ్రమైన ముట్టడికి వాడే చాలా బలమైన పురుగుల వికర్షకం.',
            ingredients: [
                { name: 'దేశీ ఆవు మూత్రం', quantity: '20 లీటర్లు' },
                { name: 'వేపాకు ముద్ద', quantity: '2 కిలోలు' },
                { name: 'పొగాకు పొడి', quantity: '500 గ్రాములు' },
                { name: 'పచ్చిమిర్చి ముద్ద', quantity: '500 గ్రాములు' },
                { name: 'వెల్లుల్లి ముద్ద', quantity: '500 గ్రాములు' },
            ],
            steps: [
                { title: 'దశ 1: పదార్థాలను కలపండి', description: 'అన్ని పదార్థాలను (ఆవు మూత్రం, వేప ముద్ద, పొగాకు, మిర్చి, వెల్లుల్లి) ఒక పెద్ద మట్టి కుండలో కలపండి.' },
                { title: 'దశ 2: ద్రావణాన్ని మరిగించండి', description: 'మిశ్రమాన్ని మధ్యమధ్యలో ఆపుతూ 4 సార్లు మరిగించండి.' },
                { title: 'దశ 3: చల్లార్చి పులియబెట్టండి', description: 'మిశ్రమాన్ని చల్లార్చి 48 గంటల పాటు పులియబెట్టండి. దానిని కప్పి ఉంచండి.' },
                { title: 'దశ 4: వడపోసి వాడండి', description: 'ద్రావణాన్ని సన్నని గుడ్డతో వడపోయండి. వాడటానికి, ఎకరాకు 2-3 లీటర్ల అగ్నిఅస్త్రాన్ని 100 లీటర్ల నీటితో కలిపి పిచికారీ చేయండి.' },
            ],
        },
        {
            id: 'dashaparni',
            name: 'దశపర్ణి కషాయం',
            description: 'పది రకాల ఆకుల కషాయం, ఇది ఒక శక్తివంతమైన, విస్తృత-శ్రేణి పురుగు మరియు వ్యాధి నియంత్రకం.',
            ingredients: [
                { name: '10 రకాల చేదు ఆకులు (ఉదా. వేప, కానుగ, సీతాఫలం, బొప్పాయి, మొదలైనవి)', quantity: 'ఒక్కొక్కటి 2 కిలోలు' },
                { name: 'పచ్చిమిర్చి ముద్ద', quantity: '500 గ్రాములు' },
                { name: 'వెల్లుల్లి ముద్ద', quantity: '500 గ్రాములు' },
                { name: 'దేశీ ఆవు మూత్రం', quantity: '10 లీటర్లు' },
                { name: 'నీరు', quantity: '200 లీటర్లు' },
            ],
            steps: [
                { title: 'దశ 1: ఆకులను సిద్ధం చేయండి', description: 'సేకరించిన 20 కిలోల వివిధ రకాల ఆకులను దంచండి.' },
                { title: 'దశ 2: అన్ని పదార్థాలను కలపండి', description: '200 లీటర్ల డ్రమ్ములో, దంచిన ఆకులు, మిర్చి ముద్ద, వెల్లుల్లి ముద్ద, మరియు ఆవు మూత్రం కలపండి. మిగిలిన డ్రమ్మును నీటితో నింపండి.' },
                { title: 'దశ 3: పులియబెట్టండి', description: 'మిశ్రమాన్ని ఒక నెల పాటు పులియబెట్టండి. ప్రతిరోజూ సవ్యదిశలో కలపండి.' },
                { title: 'దశ 4: వడపోసి వాడండి', description: 'ఒక నెల తర్వాత, ద్రావణాన్ని వడపోయండి. వాడటానికి, ఎకరాకు 5-7 లీటర్ల కషాయాన్ని 100 లీటర్ల నీటిలో కలిపి పిచికారీ చేయండి.' },
            ],
        },
        {
            id: 'sour_buttermilk',
            name: 'పుల్లటి మజ్జిగ ద్రావణం',
            description: 'బూడిద తెగులు మరియు ఇతర ఫంగల్ వ్యాధులను నియంత్రించడానికి ప్రభావవంతమైన శిలీంద్రనాశిని.',
            ingredients: [
                { name: 'పుల్లటి మజ్జిగ (5-7 రోజులు పాతది)', quantity: '5 లీటర్లు' },
                { name: 'నీరు', quantity: '100 లీటర్లు' },
            ],
            steps: [
                { title: 'దశ 1: కలపండి', description: 'పుల్లటి మజ్జిగను 100 లీటర్ల నీటితో బాగా కలపండి.' },
                { title: 'దశ 2: వడపోయండి', description: 'స్ప్రేయర్ నాజిల్ మూసుకుపోకుండా ఉండటానికి ద్రావణాన్ని సన్నని గుడ్డతో వడపోయండి.' },
                { title: 'దశ 3: వాడకం', description: 'వ్యాధి సోకిన మొక్కలపై, ఆకులపై బాగా కవరేజ్ అయ్యేలా పిచికారీ చేయండి.' },
            ],
        },
        {
            id: 'ginger_garlic_chilli',
            name: 'అల్లం-వెల్లుల్లి-పచ్చిమిర్చి కషాయం',
            description: 'వరిలో అగ్గి తెగులు వంటి ఫంగల్ వ్యాధులను నివారించడానికి మరియు నియంత్రించడానికి వాడే శక్తివంతమైన కషాయం.',
            ingredients: [
                { name: 'అల్లం', quantity: '250 గ్రాములు' },
                { name: 'వెల్లుల్లి', quantity: '500 గ్రాములు' },
                { name: 'పచ్చి మిర్చి', quantity: '250 గ్రాములు' },
                 { name: 'నీరు', quantity: '6 లీటర్లు' },
            ],
            steps: [
                { title: 'దశ 1: రుబ్బండి', description: 'అల్లం, వెల్లుల్లి, మరియు పచ్చి మిర్చిలను చాలా మెత్తని ముద్దగా రుబ్బండి.' },
                { title: 'దశ 2: నీటితో కలపండి', description: 'ముద్దను 6 లీటర్ల నీటితో కలిపి రాత్రంతా నాననివ్వండి.' },
                { title: 'దశ 3: వడపోసి వాడండి', description: 'మరుసటి రోజు, ద్రావణాన్ని గుడ్డతో వడపోయండి. వాడటానికి, ఈ కషాయంలోని 1 లీటరును 100 లీటర్ల నీటిలో కలిపి పిచికారీ చేయండి.' },
            ],
        },
    ],
    hi: [
        {
            id: 'beejamrutham',
            name: 'बीजामृत (बीज उपचार)',
            description: 'बीजों को फंगल रोगों से बचाने और अंकुरण के लिए प्रारंभिक पोषक तत्व प्रदान करने के लिए एक उपचार।',
            ingredients: [
                { name: 'पानी', quantity: '20 लीटर' },
                { name: 'गाय का गोबर (देसी)', quantity: '5 किलो' },
                { name: 'गोमूत्र (देसी)', quantity: '5 लीटर' },
                { name: 'चूना (खाने योग्य)', quantity: '50 ग्राम' },
                { name: 'खेत से मुट्ठी भर मिट्टी', quantity: '1 मुट्ठी' },
            ],
            steps: [
                { title: 'चरण 1: गोबर मिलाएं', description: '5 किलो स्थानीय गाय का गोबर एक कपड़े में लेकर एक बंडल में बांधें। इसे 20 लीटर पानी वाले कंटेनर में 12 घंटे के लिए लटका दें।' },
                { title: 'चरण 2: मूत्र और चूना डालें', description: '5 लीटर गोमूत्र और 50 ग्राम चूना एक अलग कंटेनर में लेकर अच्छी तरह मिलाएं।' },
                { title: 'चरण 3: मिलाएं', description: '12 घंटे के बाद, गोबर के बंडल को पानी में निचोड़ें। मूत्र-चूना मिश्रण और मुट्ठी भर मिट्टी डालें। अच्छी तरह मिलाएं।' },
                { title: 'चरण 4: अनुप्रयोग', description: 'बीजामृत तैयार है। बीजों को भिगोकर या रगड़कर उपचारित करें, फिर बोने से पहले छाया में सुखाएं।' },
            ],
        },
        {
            id: 'jeevamrutham',
            name: 'जीवामृत (माइक्रोबियल कल्चर)',
            description: 'सूक्ष्मजीवों का एक समृद्ध स्रोत जो मिट्टी की उर्वरता और पोषक तत्वों की उपलब्धता को बढ़ाता है।',
            ingredients: [
                { name: 'पानी', quantity: '200 लीटर' },
                { name: 'गाय का गोबर (देसी)', quantity: '10 किलो' },
                { name: 'गोमूत्र (देसी)', quantity: '10 लीटर' },
                { name: 'गुड़', quantity: '2 किलो' },
                { name: 'बेसन (दाल का आटा)', quantity: '2 किलो' },
                { name: 'मुट्ठी भर मिट्टी', quantity: '1 मुट्ठी' },
            ],
            steps: [
                { title: 'चरण 1: बैरल तैयार करें', description: 'एक बैरल में 200 लीटर पानी लें।' },
                { title: 'चरण 2: सामग्री डालें', description: '10 किलो गाय का गोबर, 10 लीटर गोमूत्र, 2 किलो गुड़, 2 किलो दाल का आटा, और मुट्ठी भर मिट्टी डालें।' },
                { title: 'चरण 3: हिलाएं', description: 'घोल को कुछ मिनट के लिए दक्षिणावर्त दिशा में अच्छी तरह हिलाएं।' },
                { title: 'चरण 4: किण्वन', description: 'बैरल को एक बोरी से ढक दें और 48 घंटे के लिए किण्वन होने दें। घोल को दिन में दो बार दक्षिणावर्त हिलाएं।' },
                { title: 'चरण 5: अनुप्रयोग', description: '48 घंटों के बाद, जीवामृत तैयार है। इसे सिंचाई के पानी के साथ या छिड़काव द्वारा मिट्टी में डालें।' },
            ],
        },
        {
            id: 'ghanajeevamrutham',
            name: 'घनजीवामृत (ठोस खाद)',
            description: 'एक ठोस, धीमी गति से निकलने वाली खाद जो मिट्टी को लंबी अवधि (6 महीने तक) के लिए पोषक तत्व प्रदान करती है।',
            ingredients: [
                { name: 'गाय का गोबर (देसी, सूखा)', quantity: '100 किलो' },
                { name: 'गुड़', quantity: '2 किलो' },
                { name: 'बेसन (दाल का आटा)', quantity: '2 किलो' },
                { name: 'मुट्ठी भर मिट्टी', quantity: '1 मुट्ठी' },
                { name: 'गोमूत्र (देसी)', quantity: 'नम करने के लिए पर्याप्त' },
            ],
            steps: [
                { title: 'चरण 1: गोबर फैलाएं', description: '100 किलो गाय के गोबर को एक साफ, सूखी सतह पर फैलाएं। किसी भी बड़े ढेले को तोड़ दें।' },
                { title: 'चरण 2: सामग्री डालें', description: '2 किलो गुड़, 2 किलो दाल का आटा और पर्याप्त मात्रा में गोमूत्र के साथ एक घोल बनाएं। इस घोल को गाय के गोबर पर छिड़कें।' },
                { title: 'चरण 3: अच्छी तरह मिलाएं', description: 'मुट्ठी भर मिट्टी डालें और सब कुछ अच्छी तरह मिलाकर एक समान ढेर बना लें।' },
                { title: 'चरण 4: सुखाएं', description: 'ढेर को ढक दें और 24 से 48 घंटे के लिए किण्वन होने दें। फिर, इसे 10-15 दिनों के लिए छाया में सुखाएं, समय-समय पर इसे पलटते रहें।' },
                { title: 'चरण 5: भंडारण और प्रयोग', description: 'पूरी तरह सूख जाने के बाद, इसे पीसकर पाउडर बना लें। इसे ठंडी, सूखी जगह पर स्टोर करें। भूमि की तैयारी के दौरान मिट्टी में डालें।' },
            ],
        },
    ]
};

export { preparationsData };

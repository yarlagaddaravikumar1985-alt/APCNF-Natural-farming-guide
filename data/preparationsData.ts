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
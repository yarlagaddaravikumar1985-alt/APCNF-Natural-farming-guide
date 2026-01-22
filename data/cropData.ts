
import type { Crop } from '../types';
import { LeafIcon } from '../components/icons';
import { ComponentType } from 'react';

type Language = 'en' | 'te' | 'hi';

const cropDataContent: Record<Language, Crop[]> = {
    en: [
        {
            id: 'paddy',
            name: 'Paddy (Rice)',
            teluguName: 'వరి',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing & Nursery',
                    steps: [
                        { title: 'Land Preparation', details: 'Plough the land 2-3 times to get a fine tilth. Level the field properly to ensure uniform water distribution.' },
                        { title: 'Seed Selection', details: 'Select healthy, high-yielding seeds. Perform a salt water test to remove chaffy and diseased seeds.' },
                        { title: 'Seed Treatment (Beejamrutham)', details: 'Treat 1 kg of seeds with 100 ml of Beejamrutham. Coat the seeds uniformly and dry them in the shade for 30 minutes before sowing in the nursery.' },
                        { title: 'Nursery Bed', details: 'Prepare raised nursery beds. Apply a thin layer of compost before sowing the treated seeds.' },
                    ],
                    teachingPoints: [
                        "Proper land leveling saves water.",
                        "Beejamrutham is crucial for protecting young seeds.",
                        "Always use locally adapted, healthy seeds."
                    ]
                },
                {
                    title: 'Phase 2: Transplanting & Growth',
                    steps: [
                        { title: 'Transplanting', details: 'Transplant 21-25 day old seedlings from the nursery to the main field. Maintain a spacing of 20x15 cm.' },
                        { title: 'First Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with irrigation water 15 days after transplanting.' },
                        { title: 'Mulching (Acchadana)', details: 'After the first weeding, apply live mulch (e.g., cultivating a pulse crop like dhaincha) to conserve moisture and suppress weeds.' },
                        { title: 'Subsequent Jeevamrutham', details: 'Continue to apply 200 litres of Jeevamrutham per acre every 15 days until the flowering stage.' },
                    ],
                    teachingPoints: [
                        "Timely transplanting (21-25 days) is key for good growth.",
                        "Jeevamrutham provides essential microbes, not just nutrients.",
                        "Live mulching adds nitrogen and organic matter to the soil."
                    ]
                },
                {
                    title: 'Phase 3: Pest & Disease Management',
                    steps: [
                        { title: 'Neemastram', details: 'For sucking pests and leaf folders, spray Neemastram (5 litres per 100 litres of water) as a preventive measure.' },
                        { title: 'Agniastram', details: 'For stem borer and other more resilient pests, use Agniastram if Neemastram is not effective.' },
                        { title: 'Water Management (Waaphasa)', details: 'Avoid water stagnation. Irrigate the field to maintain soil moisture, allowing for proper aeration (Waaphasa).' },
                    ],
                    teachingPoints: [
                        "Prevention is better than cure; use pest repellents before attacks.",
                        "Waaphasa (soil aeration) is vital for root health and preventing diseases.",
                        "Observe the field regularly to identify pests early."
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest the crop when 80% of the panicles turn golden yellow. Delayed harvesting can lead to grain shedding.' },
                        { title: 'Method', details: 'Cut the crop close to the ground. Sundry for 2-3 days before threshing.' },
                        { title: 'Post-Harvest', details: 'Store the grains in a cool, dry place after proper drying to prevent fungal growth.' },
                    ],
                    teachingPoints: [
                        "Correct harvesting time ensures maximum yield and quality.",
                        "Proper drying and storage are essential to prevent post-harvest losses."
                    ]
                }
            ]
        },
        {
            id: 'groundnut',
            name: 'Groundnut',
            teluguName: 'వేరుశనగ',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'The soil should be well-drained and friable. One deep ploughing followed by 2-3 harrowings is sufficient.' },
                        { title: 'Enrichment', details: 'Apply 400 kg of Ghanajeevamrutham per acre during the final ploughing to enrich the soil.' },
                        { title: 'Seed Treatment (Beejamrutham)', details: 'Treat shelled kernels with Beejamrutham. Ensure a thin, uniform coating and dry in the shade before sowing.' },
                    ],
                    teachingPoints: [
                        "Well-drained soil is critical for groundnut to prevent root rot.",
                        "Ghanajeevamrutham provides a slow release of nutrients for the entire season."
                    ]
                },
                {
                    title: 'Phase 2: Sowing & Growth',
                    steps: [
                        { title: 'Sowing Time', details: 'Sow during the Kharif season (June-July) with the onset of monsoon rains.' },
                        { title: 'Method', details: 'Sow the seeds at a depth of 5-6 cm, with a spacing of 30x10 cm.' },
                        { title: 'First Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with irrigation water at 20-25 days after sowing.' },
                        { title: 'Mulching (Acchadana)', details: 'Apply a thick layer of straw, groundnut shells, or other organic residue as mulch between the rows to conserve moisture.' },
                    ],
                    teachingPoints: [
                        "Sowing with the monsoon ensures good germination.",
                        "Mulching is very important for groundnut to conserve water and control weeds."
                    ]
                },
                {
                    title: 'Phase 3: Pest & Disease Management',
                    steps: [
                        { title: 'Leaf Miner/Sucking Pests', details: 'Spray Neemastram or Brahmastram as a preventive measure.' },
                        { title: 'Tikka Leaf Spot', details: 'For fungal diseases like Tikka leaf spot, spray sour buttermilk solution (5 litres in 100 litres of water).' },
                        { title: 'Waaphasa', details: 'Ensure proper drainage to avoid waterlogging, which can cause root rot. Maintain soil aeration.' },
                    ],
                    teachingPoints: [
                        "Sour buttermilk is an effective, low-cost fungicide.",
                        "Monitor for Tikka leaf spot, as it can reduce yield significantly."
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvesting should be done when the leaves start turning yellow and fall off, and the inner shell turns dark.' },
                        { title: 'Method', details: 'Uproot the plants. Stack them for a few days to cure before separating the pods.' },
                        { title: 'Drying', details: 'Dry the pods thoroughly in the sun for 4-5 days until the moisture content is below 10% before storage.' },
                    ],
                    teachingPoints: [
                        "Check the inner shell color to confirm maturity before harvesting.",
                        "Curing the plants for a few days improves pod quality."
                    ]
                }
            ]
        }
    ],
    te: [
        {
            id: 'paddy',
            name: 'వరి',
            teluguName: 'Paddy',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు & నర్సరీ',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'భూమిని 2-3 సార్లు దున్ని మెత్తగా చేయాలి. నీరు సమానంగా పంపిణీ అయ్యేలా పొలాన్ని చదును చేయాలి.' },
                        { title: 'విత్తన ఎంపిక', details: 'ఆరోగ్యకరమైన, అధిక దిగుబడినిచ్చే విత్తనాలను ఎంచుకోవాలి. ఉప్పునీటి పరీక్షతో చెడిపోయిన విత్తనాలను తొలగించాలి.' },
                        { title: 'విత్తన శుద్ధి (బీజామృతం)', details: '1 కేజీ విత్తనాలకు 100 మి.లీ బీజామృతం పట్టించి, నీడలో ఆరబెట్టి నర్సరీలో విత్తుకోవాలి.' },
                        { title: 'నారుమడి', details: 'ఎత్తైన నారుమడులను సిద్ధం చేయాలి. విత్తనాలు విత్తే ముందు పలుచని పొర కంపోస్ట్ వేయాలి.' },
                    ],
                    teachingPoints: [
                        "సరైన భూమి చదును నీటిని ఆదా చేస్తుంది.",
                        "చిన్న విత్తనాలను రక్షించడానికి బీజామృతం చాలా ముఖ్యం.",
                        "ఎల్లప్పుడూ స్థానికంగా అనుకూలమైన, ఆరోగ్యకరమైన విత్తనాలను వాడండి."
                    ]
                },
                {
                    title: 'దశ 2: నాటడం & పెరుగుదల',
                    steps: [
                        { title: 'నాటడం', details: '21-25 రోజుల వయస్సు గల నారును ప్రధాన పొలంలో నాటాలి. 20x15 సెం.మీ దూరం పాటించాలి.' },
                        { title: 'మొదటి జీవామృతం', details: 'నాటిన 15 రోజులకు ఎకరానికి 200 లీటర్ల జీవామృతాన్ని నీటిపారుదలతో పాటు అందించాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'మొదటి కలుపు తీసిన తర్వాత, తేమను నిలుపుకోవడానికి మరియు కలుపును అణిచివేసేందుకు జీవ ఆచ్ఛాదన (ఉదా. పప్పుధాన్యాల పంట) వేయాలి.' },
                        { title: 'తదుపరి జీవామృతం', details: 'పూత దశ వరకు ప్రతి 15 రోజులకు ఎకరానికి 200 లీటర్ల జీవామృతం అందించాలి.' },
                    ],
                     teachingPoints: [
                        "మంచి పెరుగుదలకు సకాలంలో (21-25 రోజులు) నాటడం కీలకం.",
                        "జీవామృతం కేవలం పోషకాలే కాకుండా అవసరమైన సూక్ష్మజీవులను అందిస్తుంది.",
                        "జీవ ఆచ్ఛాదన నేలకు నత్రజని మరియు సేంద్రీయ పదార్థాన్ని జోడిస్తుంది."
                    ]
                },
                {
                    title: 'దశ 3: తెగులు & వ్యాధి నిర్వహణ',
                    steps: [
                        { title: 'నీమాస్త్రం', details: 'రసం పీల్చే పురుగులు మరియు ఆకు ముడత పురుగుల నివారణకు నీమాస్త్రం (100 లీటర్ల నీటికి 5 లీటర్లు) పిచికారీ చేయాలి.' },
                        { title: 'అగ్ని అస్త్రం', details: 'కాండం తొలిచే పురుగు మరియు ఇతర నిరోధక పురుగులకు, నీమాస్త్రం ప్రభావవంతం కాకపోతే అగ్ని అస్త్రం వాడాలి.' },
                        { title: 'నీటి యాజమాన్యం (వాఫస)', details: 'నీరు నిలిచిపోకుండా చూడాలి. సరైన గాలి ప్రసరణ (వాఫస) కోసం తేమను నిర్వహించడానికి పొలానికి నీరు పెట్టాలి.' },
                    ],
                    teachingPoints: [
                        "నివారణ చికిత్స కంటే మేలు; పురుగుల దాడికి ముందే నివారణ మందులు వాడండి.",
                        "వేరు ఆరోగ్యం మరియు వ్యాధులను నివారించడానికి వాఫస (నేల గాలి ప్రసరణ) చాలా ముఖ్యం.",
                        "పురుగులను ముందుగా గుర్తించడానికి పొలాన్ని క్రమం తప్పకుండా గమనించండి."
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: '80% వరి కంకులు బంగారు పసుపు రంగులోకి మారినప్పుడు పంట కోయాలి. ఆలస్యమైతే గింజలు రాలిపోతాయి.' },
                        { title: 'విధానం', details: 'పంటను భూమికి దగ్గరగా కోయాలి. నూర్పిడికి ముందు 2-3 రోజులు ఎండలో ఆరబెట్టాలి.' },
                        { title: 'కోత తర్వాత', details: 'బూజు పట్టకుండా ఉండటానికి ధాన్యాన్ని సరిగ్గా ఆరబెట్టి చల్లని, పొడి ప్రదేశంలో నిల్వ చేయాలి.' },
                    ],
                    teachingPoints: [
                        "సరైన కోత సమయం గరిష్ట దిగుబడి మరియు నాణ్యతను నిర్ధారిస్తుంది.",
                        "కోత తర్వాత నష్టాలను నివారించడానికి సరైన ఎండబెట్టడం మరియు నిల్వ అవసరం."
                    ]
                }
            ]
        },
        {
            id: 'groundnut',
            name: 'వేరుశనగ',
            teluguName: 'Groundnut',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'నేల బాగా నీరు ఇంకిపోయేదిగా, మెత్తగా ఉండాలి. ఒక లోతైన దుక్కి, 2-3 సార్లు గుంటక కొట్టడం సరిపోతుంది.' },
                        { title: 'సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 400 కిలోల ఘనజీవామృతం వేసి నేలను సమృద్ధి చేయాలి.' },
                        { title: 'విత్తన శుద్ధి (బీజామృతం)', details: 'విత్తనాలకు బీజామృతం పట్టించి, నీడలో ఆరబెట్టి విత్తుకోవాలి.' },
                    ],
                     teachingPoints: [
                        "వేరుశనగలో వేరుకుళ్ళును నివారించడానికి బాగా నీరు ఇంకిపోయే నేల చాలా ముఖ్యం.",
                        "ఘనజీవామృతం మొత్తం కాలానికి నెమ్మదిగా పోషకాలను అందిస్తుంది."
                    ]
                },
            ]
        }
    ],
    hi: [
        {
            id: 'paddy',
            name: 'धान',
            teluguName: 'Paddy',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले और नर्सरी',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'खेत की 2-3 बार जुताई करें ताकि मिट्टी भुरभुरी हो जाए। समान जल वितरण के लिए खेत को समतल करें।' },
                        { title: 'बीज का चयन', details: 'स्वस्थ, उच्च उपज वाले बीजों का चयन करें। खराब बीजों को हटाने के लिए नमक के पानी का परीक्षण करें।' },
                        { title: 'बीजोपचार (बीजामृत)', details: '1 किलो बीज को 100 मिली बीजामृत से उपचारित करें। बीजों पर समान रूप से लेप करें और नर्सरी में बोने से पहले 30 मिनट के लिए छाया में सुखाएं।' },
                        { title: 'नर्सरी बेड', details: 'उठी हुई नर्सरी बेड तैयार करें। उपचारित बीजों को बोने से पहले खाद की एक पतली परत लगाएं।' },
                    ],
                    teachingPoints: [
                        "उचित भूमि समतलीकरण से पानी की बचत होती है।",
                        "युवा बीजों की सुरक्षा के लिए बीजामृत महत्वपूर्ण है।",
                        "हमेशा स्थानीय रूप से अनुकूलित, स्वस्थ बीजों का उपयोग करें।"
                    ]
                },
                 {
                    title: 'चरण 2: रोपाई और विकास',
                    steps: [
                        { title: 'रोपाई', details: 'नर्सरी से 21-25 दिन पुराने पौधों को मुख्य खेत में रोपित करें। 20x15 सेमी की दूरी बनाए रखें।' },
                        { title: 'पहला जीवामृत अनुप्रयोग', details: 'रोपाई के 15 दिन बाद प्रति एकड़ 200 लीटर जीवामृत सिंचाई के पानी के साथ डालें।' },
                        { title: 'पलवार (आच्छादन)', details: 'पहली निराई के बाद, नमी बनाए रखने और खरपतवारों को दबाने के लिए जीवित पलवार (जैसे ढैंचा जैसी दलहनी फसल उगाना) लगाएं।' },
                        { title: 'बाद में जीवामृत', details: 'फूल आने की अवस्था तक हर 15 दिन में प्रति एकड़ 200 लीटर जीवामृत देना जारी रखें।' },
                    ],
                     teachingPoints: [
                        "अच्छी वृद्धि के लिए समय पर रोपाई (21-25 दिन) महत्वपूर्ण है।",
                        "जीवामृत केवल पोषक तत्व ही नहीं, आवश्यक सूक्ष्मजीव भी प्रदान करता है।",
                        "जीवित पलवार मिट्टी में नाइट्रोजन और जैविक पदार्थ जोड़ता है।"
                    ]
                },
            ]
        },
        {
            id: 'groundnut',
            name: 'मूंगफली',
            teluguName: 'Groundnut',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'मिट्टी अच्छी जल निकासी वाली और भुरभुरी होनी चाहिए। एक गहरी जुताई के बाद 2-3 हैरो चलाना पर्याप्त है।' },
                        { title: 'संवर्धन', details: 'अंतिम जुताई के दौरान प्रति एकड़ 400 किलोग्राम घनजीवामृत डालकर मिट्टी को समृद्ध करें।' },
                        { title: 'बीजोपचार (बीजामृत)', details: 'छिले हुए दानों को बीजामृत से उपचारित करें। एक समान पतला लेप सुनिश्चित करें और बोने से पहले छाया में सुखाएं।' },
                    ],
                    teachingPoints: [
                        "मूंगफली में जड़ सड़न को रोकने के लिए अच्छी जल निकासी वाली मिट्टी महत्वपूर्ण है।",
                        "घनजीवामृत पूरे मौसम के लिए पोषक तत्वों की धीमी गति से रिहाई प्रदान करता है।"
                    ]
                },
            ]
        }
    ]
};

export { cropDataContent };

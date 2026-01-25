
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
        },
        {
            id: 'bengal-gram',
            name: 'Bengal Gram',
            teluguName: 'శనగ',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Prepare a well-pulverized seedbed. This crop prefers cloddy soil for better aeration.' },
                        { title: 'Soil Enrichment', details: 'Apply 200 kg of Ghanajeevamrutham per acre during the last ploughing.' },
                        { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham to protect against seed-borne diseases like wilt.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing & Growth',
                    steps: [
                        { title: 'Sowing Time', details: 'Sow in the first fortnight of November (Rabi season).' },
                        { title: 'Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with the first irrigation at 30-35 days after sowing.' },
                        { title: 'Nipping', details: 'Pluck the apical buds (nipping) 30-40 days after sowing to encourage branching and more flowers.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Pod Borer', details: 'For prevention, spray Neemastram. If infestation occurs, use Brahmastram or Agniastram.' },
                        { title: 'Wilt', details: 'Ensure good drainage and use Beejamrutham-treated seeds to manage wilt. Avoid irrigation during flowering.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when the leaves turn reddish-brown and start shedding.' },
                        { title: 'Method', details: 'Uproot the entire plant, let them dry in the sun, and then thresh to separate the grains.' },
                    ]
                }
            ]
        },
        {
            id: 'maize',
            name: 'Maize',
            teluguName: 'మొక్కజొన్న',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Plough the land 2-3 times to get a fine tilth. Ensure the field is well-levelled.' },
                        { title: 'Soil Enrichment', details: 'Incorporate 400 kg of Ghanajeevamrutham per acre into the soil during the final ploughing.' },
                        { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham before sowing.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing & Growth',
                    steps: [
                        { title: 'Sowing', details: 'Sow the seeds in rows with a spacing of 60x20 cm. Intercropping with legumes is beneficial.' },
                        { title: 'Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with irrigation at 25-30 days and again at 45-50 days after sowing.' },
                        { title: 'Mulching', details: 'Apply straw or dry leaf mulch between rows to conserve moisture.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Stem Borer & Fall Armyworm', details: 'Spray Neemastram as a preventive measure. For infestations, apply Agniastram focusing on the plant whorl.' },
                        { title: 'Water Management', details: 'Critical water stages are tasseling and grain filling. Ensure Waaphasa condition.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when the outer cover of the cobs turns from green to yellow and the grains are hard.' },
                        { title: 'Method', details: 'De-husk the cobs and dry them in the sun before shelling the grains.' },
                    ]
                }
            ]
        },
        {
            id: 'pigeon-pea',
            name: 'Pigeon Pea',
            teluguName: 'కంది',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Deep ploughing is recommended as it is a deep-rooted crop. Ensure good drainage.' },
                        { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham to manage wilt and other soil-borne diseases.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing & Growth',
                    steps: [
                        { title: 'Sowing', details: 'Sow with the onset of monsoon. It is often grown as an intercrop with groundnut, sorghum, or millets.' },
                        { title: 'Jeevamrutham Application', details: 'Apply Jeevamrutham at 30 days after sowing and again at the flowering stage.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Pod Borer Complex', details: 'Spray Neemastram during the flowering stage to prevent egg-laying. Use Brahmastram for larval infestation.' },
                        { title: 'Wilt Disease', details: 'Select wilt-resistant varieties and ensure fields are not water-logged.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when 70-80% of the pods mature and turn brown.' },
                        { title: 'Method', details: 'Cut the plants, sundry them for a week, and then thresh to separate the seeds.' },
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
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తే సమయం', details: 'ఖరీఫ్ సీజన్‌లో (జూన్-జూలై) వర్షాలు ప్రారంభమవగానే విత్తుకోవాలి.' },
                        { title: 'విధానం', details: '5-6 సెం.మీ లోతులో, 30x10 సెం.మీ దూరంలో విత్తనాలను విత్తుకోవాలి.' },
                        { title: 'మొదటి జీవామృతం', details: 'విత్తిన 20-25 రోజులకు ఎకరానికి 200 లీటర్ల జీవామృతాన్ని నీటిపారుదలతో పాటు అందించాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి వరుసల మధ్య గడ్డి, వేరుశనగ పొట్టు లేదా ఇతర సేంద్రియ అవశేషాలతో మందపాటి ఆచ్ఛాదన వేయాలి.' },
                    ],
                    teachingPoints: [
                        "వర్షాకాలంతో విత్తడం మంచి అంకురోత్పత్తిని నిర్ధారిస్తుంది.",
                        "నీటిని ఆదా చేయడానికి మరియు కలుపును నియంత్రించడానికి వేరుశనగకు ఆచ్ఛాదన చాలా ముఖ్యం."
                    ]
                },
                {
                    title: 'దశ 3: తెగులు & వ్యాధి నిర్వహణ',
                    steps: [
                        { title: 'ఆకు తొలిచే/రసం పీల్చే పురుగులు', details: 'నివారణ చర్యగా నీమాస్త్రం లేదా బ్రహ్మాస్త్రం పిచికారీ చేయాలి.' },
                        { title: 'టిక్కా ఆకుమచ్చ తెగులు', details: 'టిక్కా ఆకుమచ్చ వంటి ఫంగల్ వ్యాధులకు, పుల్లటి మజ్జిగ ద్రావణం (100 లీటర్ల నీటికి 5 లీటర్లు) పిచికారీ చేయాలి.' },
                        { title: 'వాఫస', details: 'వేరుకుళ్ళుకు కారణమయ్యే నీటి నిల్వను నివారించడానికి సరైన డ్రైనేజీని నిర్ధారించుకోండి. నేల గాలి ప్రసరణను నిర్వహించండి.' },
                    ],
                    teachingPoints: [
                        "పుల్లటి మజ్జిగ ఒక ప్రభావవంతమైన, తక్కువ-ఖర్చు ఫంగిసైడ్.",
                        "టిక్కా ఆకుమచ్చ తెగులును గమనించండి, ఎందుకంటే ఇది దిగుబడిని గణనీయంగా తగ్గిస్తుంది."
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'ఆకులు పసుపు రంగులోకి మారి రాలిపోవడం ప్రారంభించినప్పుడు, మరియు లోపలి పెంకు ముదురు రంగులోకి మారినప్పుడు కోత చేయాలి.' },
                        { title: 'విధానం', details: 'మొక్కలను పెకలించి, కాయలను వేరుచేయడానికి ముందు కొన్ని రోజులు కుప్పలుగా వేసి ఆరబెట్టాలి.' },
                        { title: 'ఎండబెట్టడం', details: 'నిల్వ చేయడానికి ముందు తేమ 10% కంటే తక్కువగా ఉండే వరకు కాయలను 4-5 రోజులు ఎండలో బాగా ఎండబెట్టాలి.' },
                    ],
                    teachingPoints: [
                        "కోతకు ముందు పరిపక్వతను నిర్ధారించడానికి లోపలి పెంకు రంగును తనిఖీ చేయండి.",
                        "మొక్కలను కొన్ని రోజులు ఆరబెట్టడం కాయ నాణ్యతను మెరుగుపరుస్తుంది."
                    ]
                }
            ]
        },
        {
            id: 'bengal-gram',
            name: 'శనగ',
            teluguName: 'Bengal Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'బాగా దున్నిన విత్తన మడిని సిద్ధం చేయండి. ఈ పంట మంచి గాలి ప్రసరణ కోసం గడ్డల నేలను ఇష్టపడుతుంది.' },
                        { title: 'నేల సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 200 కిలోల ఘనజీవామృతం వేయండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'ఎండు తెగులు వంటి విత్తన ద్వారా సంక్రమించే వ్యాధుల నుండి రక్షించడానికి విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తే సమయం', details: 'నవంబర్ మొదటి పక్షంలో (రబీ సీజన్) విత్తుకోవాలి.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 30-35 రోజులకు మొదటి నీటిపారుదలతో పాటు ఎకరానికి 200 లీటర్ల జీవామృతం అందించాలి.' },
                        { title: 'గిల్లడం', details: 'ఎక్కువ కొమ్మలు మరియు పువ్వులను ప్రోత్సహించడానికి విత్తిన 30-40 రోజులకు కొమ్మల చివర్లను గిల్లాలి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'కాయ తొలిచే పురుగు', details: 'నివారణకు, నీమాస్త్రం పిచికారీ చేయండి. ముట్టడి ఏర్పడితే, బ్రహ్మాస్త్రం లేదా అగ్ని అస్త్రం ఉపయోగించండి.' },
                        { title: 'ఎండు తెగులు', details: 'మంచి డ్రైనేజీని నిర్ధారించుకోండి మరియు ఎండు తెగులును నిర్వహించడానికి బీజామృతంతో శుద్ధి చేసిన విత్తనాలను వాడండి. పూత దశలో నీటిపారుదల నివారించండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'ఆకులు ఎరుపు-గోధుమ రంగులోకి మారి రాలడం ప్రారంభించినప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'మొత్తం మొక్కను పెకలించి, కొన్ని రోజులు ఎండలో ఆరబెట్టి, ఆపై గింజలను వేరు చేయడానికి నూర్పిడి చేయండి.' },
                    ]
                }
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
                    ]
                },
                {
                    title: 'चरण 2: रोपाई और विकास',
                    steps: [
                        { title: 'रोपाई', details: 'नर्सरी से 21-25 दिन पुराने पौधों को मुख्य खेत में रोपित करें। 20x15 सेमी की दूरी बनाए रखें।' },
                        { title: 'जीवामृत', details: 'रोपाई के 15 दिन बाद प्रति एकड़ 200 लीटर जीवामृत सिंचाई के पानी के साथ डालें।' },
                    ]
                }
            ]
        }
    ]
};

export { cropDataContent };

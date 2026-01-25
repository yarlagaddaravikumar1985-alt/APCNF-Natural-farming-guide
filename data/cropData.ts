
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
                        { title: 'Sucking Pests & Leaf Folder', details: 'As a preventive measure, spray Neemastram or Brahmastram.' },
                        { title: 'Stem Borer', details: 'Install pheromone traps to monitor. For infestations, use Agniastram.' },
                        { title: 'Blast Disease (Aggi Tegulu)', details: 'Spray Ginger-Garlic-Chilli extract as a preventive measure.' },
                        { title: 'Bacterial Leaf Blight', details: 'Spray Sour Buttermilk solution to manage the disease.' },
                        { title: 'Water Management (Waaphasa)', details: 'Avoid water stagnation. Irrigate the field to maintain soil moisture, allowing for proper aeration (Waaphasa), which strengthens plants against pests.' },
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
                        { title: 'Enrichment', details: 'Apply 400 kg of Ghanajeevamrutham per acre during the final ploughing to enrich the soil and help manage root grubs.' },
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
                        { title: 'Sucking Pests (Aphids, Jassids)', details: 'Spray Neemastram as a preventive measure.' },
                        { title: 'Leaf Miner / Spodoptera', details: 'Install pheromone traps to monitor. If infestation increases, spray Brahmastram or Dashaparni Kashayam.' },
                        { title: 'Tikka Leaf Spot', details: 'For this common fungal disease, spray Sour Buttermilk solution (5 litres in 100 litres of water).' },
                        { title: 'Waaphasa', details: 'Ensure proper drainage to avoid waterlogging, which can cause collar rot and other fungal issues. Maintain soil aeration.' },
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
        },
        {
            id: 'pmds',
            name: 'PMDS (Pre-Monsoon Dry Sowing)',
            teluguName: 'ముందస్తు వర్షాకాలపు విత్తనం',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Understanding PMDS & Its Benefits',
                    steps: [
                        { title: 'What is PMDS?', details: 'Sowing seeds in dry soil before the monsoon starts, typically in May or early June. The seeds remain dormant until sufficient rain arrives.' },
                        { title: 'Key Benefits', details: 'Utilizes early summer showers for germination, leads to an early harvest, helps the crop escape major pest cycles (like Maruca on pigeon pea), and often results in higher yields and better market prices.' },
                        { title: 'Suitable Crops', details: 'Primarily used for deep-rooted, hardy crops like Pigeon Pea (Red Gram), Castor, and sometimes Cotton.' },
                    ]
                },
                {
                    title: 'Phase 2: Land Preparation (April-May)',
                    steps: [
                        { title: 'Deep Ploughing', details: 'Plough the land deeply after the Rabi crop harvest to open up the soil and conserve moisture from any summer showers.' },
                        { title: 'Fine Tilth', details: 'Prepare the land to a fine tilth to ensure seeds are placed at the correct depth and have good soil contact.' },
                        { title: 'Ghanajeevamrutham Application', details: 'Apply 400 kg of Ghanajeevamrutham per acre during the final ploughing to provide sustained nutrition.' },
                    ]
                },
                {
                    title: 'Phase 3: Seed Treatment & Sowing (May - Early June)',
                    steps: [
                        { title: 'Seed Selection', details: 'Choose healthy, robust seeds of a suitable variety (e.g., long-duration pigeon pea for PMDS).' },
                        { title: 'Crucial Seed Treatment', details: 'This is the most critical step. Treat seeds thoroughly with Beejamrutham. This protects them from soil-borne fungi and pests while they lay dormant waiting for the rain.' },
                        { title: 'Dry Sowing Method', details: 'Sow the treated seeds into the dry soil at a slightly deeper level (5-7 cm) than usual. This places them in the cooler, moisture-retentive zone of the soil.' },
                    ]
                },
                {
                    title: 'Phase 4: Post-Sowing Management',
                    steps: [
                        { title: 'Awaiting the Monsoon', details: 'The seeds will remain dormant and protected by the Beejamrutham coating until sufficient monsoon rain is received for germination.' },
                        { title: 'Germination', details: 'Seeds will germinate uniformly and vigorously with the first heavy monsoon showers.' },
                        { title: 'First Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with the first available irrigation or during a good rain spell, about 20-25 days after germination.' },
                        { title: 'Intercropping', details: 'PMDS is highly suitable for intercropping. After the main PMDS crop has germinated, you can sow crops like groundnut, black gram, or green gram between the rows.' },
                    ]
                }
            ]
        },
        {
            id: 'black-gram',
            name: 'Black Gram',
            teluguName: 'మినుములు',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Requires minimal tillage. Prepare a fine seedbed for good germination.' },
                        { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham to protect them from seed and soil-borne diseases.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing and Growth',
                    steps: [
                        { title: 'Sowing', details: 'Best sown as a rainfed crop during the Kharif season. Maintain a spacing of 30x10 cm.' },
                        { title: 'Jeevamrutham', details: 'Apply 200 litres of Jeevamrutham per acre 20-25 days after sowing with irrigation.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Pests', details: 'Manage aphids, jassids, and pod borers by spraying Neemastram.' },
                        { title: 'Diseases', details: 'To control powdery mildew, spray a solution of sour buttermilk.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest the crop when the pods turn black and become brittle.' },
                        { title: 'Method', details: 'Cut the entire plant, dry it in the sun, and then thresh to separate the grains.' },
                    ]
                }
            ]
        },
        {
            id: 'green-gram',
            name: 'Green Gram',
            teluguName: 'పెసలు',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Prepare a well-levelled seedbed with fine tilth. Ensure good drainage.' },
                        { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham to ensure good germination and disease resistance.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing and Growth',
                    steps: [
                        { title: 'Sowing', details: 'Sow seeds at a spacing of 25x10 cm. It can be grown in both Kharif and Rabi seasons.' },
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham 20 days after sowing to boost microbial activity.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Yellow Mosaic Virus', details: 'Control the vector (whitefly) by spraying Neemastram preventively.' },
                        { title: 'Pod Borers', details: 'Spray Brahmastram if pod borer infestation is observed.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when 80% of the pods turn brownish-black. Harvesting is usually done in 2-3 pickings.' },
                        { title: 'Method', details: 'Pick the mature pods, dry them in the sun, and thresh to extract the grains.' },
                    ]
                }
            ]
        },
        {
            id: 'cotton',
            name: 'Cotton',
            teluguName: 'పత్తి',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Sowing',
                    steps: [
                        { title: 'Land Preparation', details: 'Requires deep ploughing. Prepare the land to be weed-free.' },
                        { title: 'Enrichment', details: 'Apply 500 kg of Ghanajeevamrutham per acre during the final ploughing.' },
                        { title: 'Seed Treatment', details: 'Treat delinted seeds with Beejamrutham.' },
                    ]
                },
                {
                    title: 'Phase 2: Sowing and Growth',
                    steps: [
                        { title: 'Sowing', details: 'Sow seeds with proper spacing (e.g., 90x60 cm). Consider intercropping with pulses.' },
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham every 15-20 days until the boll development stage.' },
                        { title: 'Mulching', details: 'Apply mulch to conserve soil moisture, which is critical for cotton.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Sucking Pests', details: 'For Jassids and Aphids, spray Neemastram.' },
                        { title: 'Bollworms', details: 'Use pheromone traps to monitor for Pink Bollworm. Spray Brahmastram or Agniastram for control.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Start picking when the bolls are fully mature and burst open.' },
                        { title: 'Method', details: 'Picking should be done in the morning to avoid moisture. Pick clean cotton separately from contaminated bolls.' },
                    ]
                }
            ]
        },
        {
            id: 'chili',
            name: 'Chili',
            teluguName: 'మిరప',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Nursery and Transplanting',
                    steps: [
                        { title: 'Nursery', details: 'Prepare raised nursery beds. Treat seeds with Beejamrutham before sowing.' },
                        { title: 'Transplanting', details: 'Transplant seedlings after 30-40 days to the main field.' },
                        { title: 'Soil Enrichment', details: 'Apply Ghanajeevamrutham in the pits before transplanting.' },
                    ]
                },
                {
                    title: 'Phase 2: Growth Stage',
                    steps: [
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham every 10-15 days.' },
                        { title: 'Mulching', details: 'Mulching is critical to conserve moisture and keep the soil cool.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Thrips and Mites', details: 'Spray Neemastram or a solution of sour buttermilk to manage sucking pests.' },
                        { title: 'Fruit Borer', details: 'Use Agniastram for controlling fruit borer.' },
                        { title: 'Fungal Diseases', details: 'Spray diluted sour buttermilk to prevent fungal infections like anthracnose.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvesting can be done at both green and red ripe stages depending on the market requirement.' },
                        { title: 'Method', details: 'Pick the chilies along with their stalks. Dry the red chilies in the sun until they are crisp.' },
                    ]
                }
            ]
        },
        {
            id: 'turmeric',
            name: 'Turmeric',
            teluguName: 'పసుపు',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Pre-Planting',
                    steps: [
                        { title: 'Land Preparation', details: 'Prepare raised beds of 15 cm height and 1m width. Ensure the soil is fine and friable.' },
                        { title: 'Enrichment', details: 'Apply Ghanajeevamrutham to the beds before planting.' },
                        { title: 'Seed Treatment', details: 'Treat the seed rhizomes with Beejamrutham.' },
                    ]
                },
                {
                    title: 'Phase 2: Planting and Growth',
                    steps: [
                        { title: 'Planting', details: 'Plant the rhizomes in the beds with a spacing of 30x20 cm.' },
                        { title: 'Mulching', details: 'Mulching is essential immediately after planting to protect rhizomes from sun exposure and conserve moisture.' },
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham once a month.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Rhizome Rot', details: 'Ensure excellent drainage to prevent rot. Drenching the soil with Jeevamrutham can help.' },
                        { title: 'Leaf Spot', details: 'Spray sour buttermilk solution to manage leaf spot diseases.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when the leaves and stem turn yellow and dry up, usually 7-9 months after planting.' },
                        { title: 'Method', details: 'Carefully dig up the rhizomes. Separate the mother rhizomes from the fingers.' },
                    ]
                }
            ]
        },
        {
            id: 'banana',
            name: 'Banana',
            teluguName: 'అరటి',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Planting',
                    steps: [
                        { title: 'Pit Preparation', details: 'Dig pits of 45x45x45 cm. Fill with topsoil mixed with Ghanajeevamrutham.' },
                        { title: 'Sucker Treatment', details: 'Treat the suckers by dipping them in Beejamrutham solution before planting.' },
                    ]
                },
                {
                    title: 'Phase 2: Growth and Maintenance',
                    steps: [
                        { title: 'Jeevamrutham', details: 'Banana is a heavy feeder. Apply Jeevamrutham every 15 days.' },
                        { title: 'Mulching', details: 'Apply heavy mulch around the plant basin to conserve moisture and provide organic matter.' },
                        { title: 'De-suckering', details: 'Remove unwanted suckers regularly to support the main plant.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Rhizome Weevil', details: 'Keep the plant basin clean. Drenching with Jeevamrutham helps maintain soil health.' },
                        { title: 'Leaf Spot (Sigatoka)', details: 'Remove and burn affected leaves. Spray sour buttermilk solution.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest the bunch when the fruits are plump and have turned from dark green to a lighter green.' },
                        { title: 'Method', details: 'Cut the bunch from the plant, leaving a long stalk for handling.' },
                    ]
                }
            ]
        },
        {
            id: 'mango',
            name: 'Mango',
            teluguName: 'మామిడి',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Planting (New Orchards)',
                    steps: [
                        { title: 'Pit Preparation', details: 'Dig pits of 1x1x1 meter. Fill them with topsoil mixed with Ghanajeevamrutham and let it settle.' },
                        { title: 'Planting', details: 'Plant the sapling in the center of the pit.' },
                    ]
                },
                {
                    title: 'Phase 2: Orchard Maintenance',
                    steps: [
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham to the tree basin, especially before and after the monsoon, and before flowering.' },
                        { title: 'Mulching', details: 'Keep the tree basin covered with mulch throughout the year.' },
                        { title: 'Pruning', details: 'Prune dead or diseased branches after harvesting.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Hoppers and Mealybugs', details: 'Spray Neemastram during the flowering stage to manage hoppers. Keep the basin clean to avoid mealybugs.' },
                        { title: 'Fruit Fly', details: 'Use pheromone traps to monitor and catch fruit flies.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when the fruits are physiologically mature (the "shoulder" near the stalk flattens).' },
                        { title: 'Method', details: 'Harvest with a stalk of about 2-3 cm to avoid sap burn.' },
                    ]
                }
            ]
        },
        {
            id: 'lemon',
            name: 'Lemon',
            teluguName: 'నిమ్మ',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'Phase 1: Planting',
                    steps: [
                        { title: 'Pit Preparation', details: 'Prepare pits of 60x60x60 cm. Fill with soil and Ghanajeevamrutham.' },
                        { title: 'Planting', details: 'Plant the saplings during the monsoon season.' },
                    ]
                },
                {
                    title: 'Phase 2: Maintenance',
                    steps: [
                        { title: 'Jeevamrutham', details: 'Apply Jeevamrutham to the plant basin every month.' },
                        { title: 'Mulching', details: 'Mulch the basin to conserve moisture and control weeds.' },
                        { title: 'Pruning', details: 'Lightly prune branches after harvesting to encourage new growth.' },
                    ]
                },
                {
                    title: 'Phase 3: Pest Management',
                    steps: [
                        { title: 'Leaf Miner and Aphids', details: 'Spray Neem oil or Neemastram to control these pests.' },
                        { title: 'Gummosis', details: 'Ensure good drainage and avoid injury to the bark. Keep the soil away from the main trunk.' },
                    ]
                },
                {
                    title: 'Phase 4: Harvesting',
                    steps: [
                        { title: 'Timing', details: 'Harvest when fruits are fully grown and have turned from dark green to a shiny light green or yellow.' },
                        { title: 'Method', details: 'Pick the fruits carefully without damaging the plant.' },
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
                        { title: 'రసం పీల్చే పురుగులు & ఆకు ముడత', details: 'నివారణ చర్యగా నీమాస్త్రం లేదా బ్రహ్మాస్త్రం పిచికారీ చేయాలి.' },
                        { title: 'కాండం తొలిచే పురుగు', details: 'లింగాకర్షక బుట్టలను ఏర్పాటు చేయాలి. ముట్టడికి, అగ్నిఅస్త్రం వాడాలి.' },
                        { title: 'అగ్గి తెగులు', details: 'నివారణ చర్యగా అల్లం-వెల్లుల్లి-పచ్చిమిర్చి కషాయం పిచికారీ చేయాలి.' },
                        { title: 'బాక్టీరియా ఆకు ఎండు తెగులు', details: 'వ్యాధిని నిర్వహించడానికి పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయాలి.' },
                        { title: 'నీటి యాజమాన్యం (వాఫస)', details: 'నీరు నిలిచిపోకుండా చూడాలి. పురుగుల నుండి మొక్కలను బలపరిచే సరైన గాలి ప్రసరణ (వాఫస) కోసం తేమను నిర్వహించడానికి పొలానికి నీరు పెట్టాలి.' },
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
                        { title: 'సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 400 కిలోల ఘనజీవామృతం వేసి నేలను సమృద్ధి చేయాలి మరియు వేరు పురుగులను నిర్వహించడానికి సహాయపడుతుంది.' },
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
                        { title: 'రసం పీల్చే పురుగులు (అఫిడ్స్, జాసిడ్స్)', details: 'నివారణ చర్యగా నీమాస్త్రం పిచికారీ చేయాలి.' },
                        { title: 'ఆకు తొలిచే పురుగు / స్పోడోప్టెరా', details: 'పర్యవేక్షణకు లింగాకర్షక బుట్టలను ఏర్పాటు చేయండి. ముట్టడి పెరిగితే, బ్రహ్మాస్త్రం లేదా దశపర్ణి కషాయం పిచికారీ చేయండి.' },
                        { title: 'టిక్కా ఆకుమచ్చ తెగులు', details: 'ఈ సాధారణ ఫంగల్ వ్యాధికి, పుల్లటి మజ్జిగ ద్రావణం (100 లీటర్ల నీటికి 5 లీటర్లు) పిచికారీ చేయాలి.' },
                        { title: 'వాఫస', details: 'కంఠ కుళ్ళు మరియు ఇతర ఫంగల్ సమస్యలకు కారణమయ్యే నీటి నిల్వను నివారించడానికి సరైన డ్రైనేజీని నిర్ధారించుకోండి. నేల గాలి ప్రసరణను నిర్వహించండి.' },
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
        },
        {
            id: 'maize',
            name: 'మొక్కజొన్న',
            teluguName: 'Maize',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'భూమిని 2-3 సార్లు దున్ని మెత్తగా చేయాలి. పొలాన్ని బాగా చదును చేయాలి.' },
                        { title: 'నేల సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 400 కిలోల ఘనజీవామృతం వేయాలి.' },
                        { title: 'విత్తన శుద్ధి', details: 'విత్తే ముందు విత్తనాలను బీజామృతంతో శుద్ధి చేయాలి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: '60x20 సెం.మీ దూరంలో వరుసలలో విత్తాలి. పప్పుధాన్యాలతో అంతరపంట ప్రయోజనకరం.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 25-30 రోజులకు మరియు మళ్లీ 45-50 రోజులకు ఎకరానికి 200 లీటర్ల జీవామృతం అందించాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి వరుసల మధ్య గడ్డి లేదా ఎండుటాకులతో ఆచ్ఛాదన వేయాలి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'కాండం తొలిచే పురుగు & ఫాల్ ఆర్మీవార్మ్', details: 'నివారణ చర్యగా నీమాస్త్రం పిచికారీ చేయాలి. ముట్టడికి, మొక్క సుడిపై దృష్టి పెట్టి అగ్నిఅస్త్రం వాడాలి.' },
                        { title: 'నీటి యాజమాన్యం', details: 'పూత మరియు గింజ నిండే దశలు నీటికి కీలకం. వాఫస పరిస్థితిని నిర్ధారించుకోవాలి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'కంకి పై పొట్టు పచ్చ నుండి పసుపు రంగులోకి మారి, గింజలు గట్టిపడినప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'కంకులను ఒలిచి, గింజలను వేరుచేయడానికి ముందు ఎండలో ఆరబెట్టాలి.' },
                    ]
                }
            ]
        },
        {
            id: 'pigeon-pea',
            name: 'కంది',
            teluguName: 'Pigeon Pea',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'ఇది లోతైన వేరు పంట కాబట్టి లోతైన దుక్కి సిఫార్సు చేయబడింది. మంచి డ్రైనేజీని నిర్ధారించుకోండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'ఎండు తెగులు మరియు ఇతర నేల ద్వారా సంక్రమించే వ్యాధులను నిర్వహించడానికి విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: 'వర్షాకాలం ప్రారంభంతో విత్తుకోవాలి. దీనిని తరచుగా వేరుశనగ, జొన్న లేదా చిరుధాన్యాలతో అంతరపంటగా పండిస్తారు.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 30 రోజులకు మరియు మళ్లీ పూత దశలో జీవామృతం అందించాలి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'కాయ తొలిచే పురుగుల సముదాయం', details: 'గుడ్లు పెట్టడాన్ని నివారించడానికి పూత దశలో నీమాస్త్రం పిచికారీ చేయండి. లార్వా ముట్టడికి బ్రహ్మాస్త్రం ఉపయోగించండి.' },
                        { title: 'ఎండు తెగులు', details: 'ఎండు తెగులు నిరోధక రకాలను ఎంచుకోండి మరియు పొలాల్లో నీరు నిలిచిపోకుండా చూసుకోండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: '70-80% కాయలు పక్వానికి వచ్చి గోధుమ రంగులోకి మారినప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'మొక్కలను కోసి, వారం రోజులు ఎండలో ఆరబెట్టి, ఆపై విత్తనాలను వేరు చేయడానికి నూర్పిడి చేయండి.' },
                    ]
                }
            ]
        },
        {
            id: 'pmds',
            name: 'PMDS (ముందస్తు వర్షాకాలపు విత్తనం)',
            teluguName: 'Pre-Monsoon Dry Sowing',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: PMDS భావన & ప్రయోజనాలు',
                    steps: [
                        { title: 'PMDS అంటే ఏమిటి?', details: 'వర్షాకాలం ప్రారంభం కావడానికి ముందే, సాధారణంగా మే లేదా జూన్ ప్రారంభంలో పొడి నేలలో విత్తనాలు విత్తడం. తగినంత వర్షం అందే వరకు విత్తనాలు సుప్తావస్థలో ఉంటాయి.' },
                        { title: 'ముఖ్య ప్రయోజనాలు', details: 'మొలకెత్తడానికి వేసవి జల్లులను ఉపయోగించుకుంటుంది, తొందరగా పంట కోతకు వస్తుంది, కందిలో మారుకా వంటి ప్రధాన తెగుళ్ల నుండి పంటను కాపాడుతుంది, మరియు తరచుగా అధిక దిగుబడులు, మంచి మార్కెట్ ధరలకు దారితీస్తుంది.' },
                        { title: 'అనువైన పంటలు', details: 'ప్రధానంగా కంది, ఆముదం మరియు కొన్నిసార్లు పత్తి వంటి లోతైన వేర్లు గల, గట్టి పంటలకు ఉపయోగిస్తారు.' },
                    ]
                },
                {
                    title: 'దశ 2: భూమి తయారీ (ఏప్రిల్-మే)',
                    steps: [
                        { title: 'లోతైన దుక్కి', details: 'రబీ పంట కోత తర్వాత భూమిని లోతుగా దున్నితే, వేసవి జల్లుల నుండి తేమను నిలుపుకోవచ్చు.' },
                        { title: 'మెత్తటి దుక్కి', details: 'విత్తనాలు సరైన లోతులో పడి, మట్టితో మంచి సంబంధం కలిగి ఉండేలా భూమిని మెత్తటి దుక్కిగా తయారు చేయాలి.' },
                        { title: 'ఘనజీవామృతం వాడకం', details: 'స్థిరమైన పోషణను అందించడానికి చివరి దుక్కిలో ఎకరానికి 400 కిలోల ఘనజీవామృతం వేయాలి.' },
                    ]
                },
                {
                    title: 'దశ 3: విత్తన శుద్ధి & విత్తడం (మే - జూన్ ఆరంభం)',
                    steps: [
                        { title: 'విత్తన ఎంపిక', details: 'PMDS కొరకు అనువైన రకం (ఉదా., దీర్ఘకాలిక కంది) యొక్క ఆరోగ్యకరమైన, దృఢమైన విత్తనాలను ఎంచుకోవాలి.' },
                        { title: 'కీలకమైన విత్తన శుద్ధి', details: 'ఇది అత్యంత కీలకమైన దశ. వర్షం కోసం ఎదురుచూస్తున్నప్పుడు విత్తనాలను నేల ద్వారా సంక్రమించే శిలీంధ్రాలు మరియు పురుగుల నుండి రక్షించడానికి బీజామృతంతో పూర్తిగా శుద్ధి చేయాలి.' },
                        { title: 'పొడి విత్తన పద్ధతి', details: 'శుద్ధి చేసిన విత్తనాలను సాధారణం కంటే కొంచెం లోతుగా (5-7 సెం.మీ) పొడి నేలలో విత్తాలి. ఇది వాటిని చల్లగా, తేమను నిలుపుకునే జోన్‌లో ఉంచుతుంది.' },
                    ]
                },
                {
                    title: 'దశ 4: విత్తిన తర్వాత యాజమాన్యం',
                    steps: [
                        { title: 'వర్షాకాలం కోసం వేచి ఉండటం', details: 'మొలకెత్తడానికి తగినంత వర్షం అందే వరకు విత్తనాలు బీజామృతం పూతతో రక్షించబడి సుప్తావస్థలో ఉంటాయి.' },
                        { title: 'అంకురోత్పత్తి', details: 'మొదటి భారీ వర్షపు జల్లులతో విత్తనాలు ఏకరీతిగా మరియు బలంగా మొలకెత్తుతాయి.' },
                        { title: 'మొదటి జీవామృతం', details: 'అంకురోత్పత్తి జరిగిన 20-25 రోజులకు, అందుబాటులో ఉన్న మొదటి నీటిపారుదలతో లేదా మంచి వర్షం సమయంలో ఎకరానికి 200 లీటర్ల జీవామృతం అందించాలి.' },
                        { title: 'అంతరపంట', details: 'PMDS అంతరపంటకు చాలా అనుకూలమైనది. ప్రధాన PMDS పంట మొలకెత్తిన తర్వాత, వరుసల మధ్య వేరుశనగ, మినుములు లేదా పెసలు వంటి పంటలను విత్తుకోవచ్చు.' },
                    ]
                }
            ]
        },
        {
            id: 'black-gram',
            name: 'మినుములు',
            teluguName: 'Black Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'కనీస దుక్కి అవసరం. మంచి అంకురోత్పత్తికి మెత్తటి విత్తన మడిని సిద్ధం చేయండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'విత్తన మరియు నేల ద్వారా సంక్రమించే వ్యాధుల నుండి రక్షించడానికి విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం మరియు పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: 'ఖరీఫ్ సీజన్‌లో వర్షాధార పంటగా విత్తుకోవడం ఉత్తమం. 30x10 సెం.మీ దూరం పాటించండి.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 20-25 రోజులకు ఎకరానికి 200 లీటర్ల జీవామృతాన్ని నీటిపారుదలతో పాటు అందించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'పురుగులు', details: 'అఫిడ్స్, జాసిడ్స్ మరియు కాయ తొలిచే పురుగులను నీమాస్త్రం పిచికారీ చేయడం ద్వారా నిర్వహించండి.' },
                        { title: 'వ్యాధులు', details: 'బూడిద తెగులును నియంత్రించడానికి, పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'కాయలు నల్లగా మరియు పెళుసుగా మారినప్పుడు పంట కోయాలి.' },
                        { title: 'విధానం', details: 'మొత్తం మొక్కను కోసి, ఎండలో ఆరబెట్టి, ఆపై గింజలను వేరు చేయడానికి నూర్పిడి చేయండి.' },
                    ]
                }
            ]
        },
        {
            id: 'green-gram',
            name: 'పెసలు',
            teluguName: 'Green Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'మెత్తటి దుక్కితో బాగా చదును చేసిన విత్తన మడిని సిద్ధం చేయండి. మంచి డ్రైనేజీని నిర్ధారించుకోండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'మంచి అంకురోత్పత్తి మరియు వ్యాధి నిరోధకత కోసం విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం మరియు పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: '25x10 సెం.మీ దూరంలో విత్తనాలను విత్తుకోవాలి. దీనిని ఖరీఫ్ మరియు రబీ సీజన్లలో పండించవచ్చు.' },
                        { title: 'జీవామృతం', details: 'సూక్ష్మజీవుల కార్యకలాపాలను పెంచడానికి విత్తిన 20 రోజులకు జీవామృతం అందించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'పసుపు రంగు మొజాయిక్ వైరస్', details: 'వాహకాన్ని (తెల్లదోమ) నివారణగా నీమాస్త్రం పిచికారీ చేయడం ద్వారా నియంత్రించండి.' },
                        { title: 'కాయ తొలిచే పురుగులు', details: 'కాయ తొలిచే పురుగు ముట్టడి గమనించినట్లయితే బ్రహ్మాస్త్రం పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: '80% కాయలు గోధుమ-నలుపు రంగులోకి మారినప్పుడు కోయాలి. కోత సాధారణంగా 2-3 సార్లు చేస్తారు.' },
                        { title: 'విధానం', details: 'పక్వానికి వచ్చిన కాయలను కోసి, ఎండలో ఆరబెట్టి, గింజలను తీయడానికి నూర్పిడి చేయండి.' },
                    ]
                }
            ]
        },
        {
            id: 'cotton',
            name: 'పత్తి',
            teluguName: 'Cotton',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'లోతైన దుక్కి అవసరం. భూమిని కలుపు రహితంగా సిద్ధం చేయండి.' },
                        { title: 'సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 500 కిలోల ఘనజీవామృతం వేయండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'లింట్ తీసిన విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం మరియు పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: 'సరైన దూరంలో (ఉదా., 90x60 సెం.మీ) విత్తనాలను విత్తుకోవాలి. పప్పుధాన్యాలతో అంతరపంటను పరిగణించండి.' },
                        { title: 'జీవామృతం', details: 'కాయ అభివృద్ధి దశ వరకు ప్రతి 15-20 రోజులకు జీవామృతం అందించండి.' },
                        { title: 'ఆచ్ఛాదన', details: 'నేల తేమను నిలుపుకోవడానికి ఆచ్ఛాదన వేయండి, ఇది పత్తికి చాలా ముఖ్యం.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'రసం పీల్చే పురుగులు', details: 'జాసిడ్స్ మరియు అఫిడ్స్ కోసం, నీమాస్త్రం పిచికారీ చేయండి.' },
                        { title: 'కాయ తొలిచే పురుగులు', details: 'గులాబీ రంగు పురుగును గమనించడానికి ఫెరోమోన్ ఉచ్చులు వాడండి. నియంత్రణకు బ్రహ్మాస్త్రం లేదా అగ్నిఅస్త్రం పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'కాయలు పూర్తిగా పక్వానికి వచ్చి పగిలినప్పుడు ఏరడం ప్రారంభించండి.' },
                        { title: 'విధానం', details: 'తేమను నివారించడానికి ఉదయం పూట ఏరాలి. కలుషితమైన కాయల నుండి శుభ్రమైన పత్తిని వేరుగా ఏరాలి.' },
                    ]
                }
            ]
        },
        {
            id: 'chili',
            name: 'మిరప',
            teluguName: 'Chili',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: నర్సరీ మరియు నాటడం',
                    steps: [
                        { title: 'నర్సరీ', details: 'ఎత్తైన నారుమడులను సిద్ధం చేయండి. విత్తే ముందు విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                        { title: 'నాటడం', details: '30-40 రోజుల తర్వాత నారును ప్రధాన పొలంలో నాటాలి.' },
                        { title: 'నేల సమృద్ధి', details: 'నాటడానికి ముందు గుంతలలో ఘనజీవామృతం వేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: పెరుగుదల దశ',
                    steps: [
                        { title: 'జీవామృతం', details: 'ప్రతి 10-15 రోజులకు జీవామృతం అందించండి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి మరియు నేలను చల్లగా ఉంచడానికి ఆచ్ఛాదన చాలా ముఖ్యం.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'తామర పురుగులు మరియు నల్లి', details: 'రసం పీల్చే పురుగులను నిర్వహించడానికి నీమాస్త్రం లేదా పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయండి.' },
                        { title: 'పండు తొలిచే పురుగు', details: 'పండు తొలిచే పురుగును నియంత్రించడానికి అగ్నిఅస్త్రం వాడండి.' },
                        { title: 'ఫంగల్ వ్యాధులు', details: 'ఆంత్రాక్నోస్ వంటి ఫంగల్ ఇన్ఫెక్షన్లను నివారించడానికి పలుచన చేసిన పుల్లటి మజ్జిగను పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'మార్కెట్ అవసరాన్ని బట్టి పచ్చి మరియు పండిన దశలలో కోయవచ్చు.' },
                        { title: 'విధానం', details: 'మిరపకాయలను వాటి కాడలతో సహా కోయాలి. ఎర్ర మిరపకాయలను పెళుసుగా అయ్యే వరకు ఎండలో ఆరబెట్టాలి.' },
                    ]
                }
            ]
        },
        {
            id: 'turmeric',
            name: 'పసుపు',
            teluguName: 'Turmeric',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: నాటడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: '15 సెం.మీ ఎత్తు మరియు 1 మీ వెడల్పుతో ఎత్తైన మడులను సిద్ధం చేయండి. నేల మెత్తగా మరియు గడ్డలు లేకుండా ఉండేలా చూసుకోండి.' },
                        { title: 'సమృద్ధి', details: 'నాటడానికి ముందు మడులలో ఘనజీవామృతం వేయండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'విత్తన దుంపలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: నాటడం మరియు పెరుగుదల',
                    steps: [
                        { title: 'నాటడం', details: '30x20 సెం.మీ దూరంలో మడులలో దుంపలను నాటాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'దుంపలను ఎండ నుండి రక్షించడానికి మరియు తేమను నిలుపుకోవడానికి నాటిన వెంటనే ఆచ్ఛాదన అవసరం.' },
                        { title: 'జీవామృతం', details: 'నెలకు ఒకసారి జీవామృతం అందించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'దుంప కుళ్ళు', details: 'కుళ్ళును నివారించడానికి అద్భుతమైన డ్రైనేజీని నిర్ధారించుకోండి. నేలను జీవామృతంతో తడపడం సహాయపడుతుంది.' },
                        { title: 'ఆకుమచ్చ తెగులు', details: 'ఆకుమచ్చ వ్యాధులను నిర్వహించడానికి పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'ఆకులు మరియు కాండం పసుపు రంగులోకి మారి ఎండిపోయినప్పుడు, సాధారణంగా నాటిన 7-9 నెలలకు కోయాలి.' },
                        { title: 'విధానం', details: 'దుంపలను జాగ్రత్తగా తవ్వాలి. తల్లి దుంపలను పిల్ల దుంపల నుండి వేరు చేయండి.' },
                    ]
                }
            ]
        },
        {
            id: 'banana',
            name: 'అరటి',
            teluguName: 'Banana',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: నాటడం',
                    steps: [
                        { title: 'గుంత తయారీ', details: '45x45x45 సెం.మీ గుంతలు తవ్వాలి. వాటిని పైమట్టి మరియు ఘనజీవామృతంతో నింపాలి.' },
                        { title: 'పిలకల శుద్ధి', details: 'నాటడానికి ముందు పిలకలను బీజామృతం ద్రావణంలో ముంచి శుద్ధి చేయాలి.' },
                    ]
                },
                {
                    title: 'దశ 2: పెరుగుదల మరియు నిర్వహణ',
                    steps: [
                        { title: 'జీవామృతం', details: 'అరటికి ఎక్కువ పోషకాలు అవసరం. ప్రతి 15 రోజులకు జీవామృతం అందించండి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి మరియు సేంద్రియ పదార్థాన్ని అందించడానికి మొక్క చుట్టూ మందపాటి ఆచ్ఛాదన వేయండి.' },
                        { title: 'పిలకల తొలగింపు', details: 'ప్రధాన మొక్కకు మద్దతుగా అనవసరమైన పిలకలను క్రమం తప్పకుండా తొలగించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'దుంప తొలిచే పురుగు', details: 'మొక్క పాదును శుభ్రంగా ఉంచండి. జీవామృతంతో తడపడం నేల ఆరోగ్యాన్ని నిర్వహించడానికి సహాయపడుతుంది.' },
                        { title: 'ఆకుమచ్చ (సిగటోకా)', details: 'ప్రభావిత ఆకులను తొలగించి కాల్చివేయండి. పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'పండ్లు లావుగా మరియు ముదురు ఆకుపచ్చ నుండి లేత ఆకుపచ్చ రంగులోకి మారినప్పుడు గెల కోయాలి.' },
                        { title: 'విధానం', details: 'పట్టుకోవడానికి పొడవైన కాడను వదిలి గెలను మొక్క నుండి కోయాలి.' },
                    ]
                }
            ]
        },
        {
            id: 'mango',
            name: 'మామిడి',
            teluguName: 'Mango',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: నాటడం (కొత్త తోటలు)',
                    steps: [
                        { title: 'గుంత తయారీ', details: '1x1x1 మీటర్ల గుంతలు తవ్వాలి. వాటిని పైమట్టి మరియు ఘనజీవామృతంతో నింపి స్థిరపడనివ్వాలి.' },
                        { title: 'నాటడం', details: 'గుంత మధ్యలో మొక్కను నాటాలి.' },
                    ]
                },
                {
                    title: 'దశ 2: తోట నిర్వహణ',
                    steps: [
                        { title: 'జీవామృతం', details: 'చెట్టు పాదుకు, ముఖ్యంగా వర్షాకాలానికి ముందు మరియు తర్వాత, మరియు పూతకు ముందు జీవామృతం అందించండి.' },
                        { title: 'ఆచ్ఛాదన', details: 'చెట్టు పాదును ఏడాది పొడవునా ఆచ్ఛాదనతో కప్పి ఉంచండి.' },
                        { title: 'కొమ్మల కత్తిరింపు', details: 'కోత తర్వాత ఎండిన లేదా వ్యాధి సోకిన కొమ్మలను కత్తిరించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'హాపర్స్ మరియు పిండి నల్లి', details: 'హాపర్స్‌ను నిర్వహించడానికి పూత దశలో నీమాస్త్రం పిచికారీ చేయండి. పిండి నల్లిని నివారించడానికి పాదును శుభ్రంగా ఉంచండి.' },
                        { title: 'పండు ఈగ', details: 'పండు ఈగలను గమనించడానికి మరియు పట్టుకోవడానికి ఫెరోమోన్ ఉచ్చులు వాడండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'పండ్లు శారీరకంగా పక్వానికి వచ్చినప్పుడు కోయాలి (కాడ దగ్గర "భుజం" చదునుగా మారుతుంది).' },
                        { title: 'విధానం', details: 'పాలు కారకుండా ఉండటానికి సుమారు 2-3 సెం.మీ కాడతో కోయాలి.' },
                    ]
                }
            ]
        },
        {
            id: 'lemon',
            name: 'నిమ్మ',
            teluguName: 'Lemon',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: నాటడం',
                    steps: [
                        { title: 'గుంత తయారీ', details: '60x60x60 సెం.మీ గుంతలు సిద్ధం చేయండి. మట్టి మరియు ఘనజీవామృతంతో నింపండి.' },
                        { title: 'నాటడం', details: 'వర్షాకాలంలో మొక్కలను నాటాలి.' },
                    ]
                },
                {
                    title: 'దశ 2: నిర్వహణ',
                    steps: [
                        { title: 'జీవామృతం', details: 'ప్రతి నెలా మొక్క పాదుకు జీవామృతం అందించండి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి మరియు కలుపును నియంత్రించడానికి పాదును ఆచ్ఛాదన చేయండి.' },
                        { title: 'కొమ్మల కత్తిరింపు', details: 'కొత్త పెరుగుదలను ప్రోత్సహించడానికి కోత తర్వాత కొమ్మలను తేలికగా కత్తిరించండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'ఆకు తొలిచే పురుగు మరియు అఫిడ్స్', details: 'ఈ పురుగులను నియంత్రించడానికి వేప నూనె లేదా నీమాస్త్రం పిచికారీ చేయండి.' },
                        { title: 'బంక తెగులు', details: 'మంచి డ్రైనేజీని నిర్ధారించుకోండి మరియు బెరడుకు గాయం కాకుండా చూడండి. ప్రధాన కాండం నుండి మట్టిని దూరంగా ఉంచండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'పండ్లు పూర్తిగా పెరిగి ముదురు ఆకుపచ్చ నుండి మెరిసే లేత ఆకుపచ్చ లేదా పసుపు రంగులోకి మారినప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'మొక్కకు నష్టం కలగకుండా పండ్లను జాగ్రత్తగా కోయాలి.' },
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

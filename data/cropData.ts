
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
},
{
    id: 'cotton',
    name: 'Cotton',
    teluguName: 'ప్రత్తి',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Pre-Sowing',
            steps: [
                { title: 'Land Preparation', details: 'Requires deep ploughing. Prepare the land to be free of weeds and clods.' },
                { title: 'Soil Enrichment', details: 'Apply 500 kg of Ghanajeevamrutham per acre before sowing.' },
                { title: 'Seed Treatment', details: 'Treat delinted seeds with Beejamrutham.' },
            ]
        },
        {
            title: 'Phase 2: Sowing & Growth',
            steps: [
                { title: 'Sowing', details: 'Sow at the onset of monsoon with proper spacing. Intercropping with pulses is beneficial.' },
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham every 15-20 days until the boll development stage.' },
                { title: 'Mulching', details: 'Apply mulch after the first weeding to conserve soil moisture.' },
            ]
        },
        {
            title: 'Phase 3: Pest Management',
            steps: [
                { title: 'Sucking Pests', details: 'Spray Neemastram to control aphids, jassids, and whiteflies in the early stages.' },
                { title: 'Bollworms', details: 'Install pheromone traps. For pink bollworm, use Brahmastram or Agniastram.' },
            ]
        },
        {
            title: 'Phase 4: Harvesting',
            steps: [
                { title: 'Timing', details: 'Start picking when bolls are fully mature and burst open.' },
                { title: 'Method', details: 'Picking is done by hand in several rounds as the bolls mature over time. Pick in the morning to avoid moisture.' },
            ]
        }
    ]
},
{
    id: 'sesame',
    name: 'Sesame',
    teluguName: 'నువ్వులు',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Sowing',
            steps: [
                { title: 'Land Preparation', details: 'Requires a well-prepared, fine seedbed for good germination.' },
                { title: 'Seed Treatment', details: 'Treat the small seeds carefully with Beejamrutham and dry in shade.' },
            ]
        },
        {
            title: 'Phase 2: Growth and Management',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham 20-25 days after sowing.' },
                { title: 'Pest Management', details: 'Leaf roller and capsule borer can be managed with Neemastram sprays.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest when leaves, stems, and capsules begin to turn yellow and leaves start to drop.' },
                { title: 'Method', details: 'Cut the plants at the base, bundle them, and stack them in an upright position for a few days to dry before threshing.' },
            ]
        }
    ]
},
{
    id: 'finger-millet',
    name: 'Finger Millet (Ragi)',
    teluguName: 'రాగి',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Nursery & Sowing',
            steps: [
                { title: 'Nursery', details: 'Prepare a raised nursery bed. Treat seeds with Beejamrutham before sowing.' },
                { title: 'Transplanting', details: 'Transplant 20-25 day old seedlings into the main field.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham 20 days after transplanting.' },
                { title: 'Disease Management', details: 'For blast disease, spray a solution of sour buttermilk.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest when the earheads turn brownish.' },
                { title: 'Method', details: 'Cut the earheads, dry them in the sun, and then thresh to separate the grains.' },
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
            title: 'Phase 1: Sowing',
            steps: [
                { title: 'Land Preparation', details: 'Prepare the field to a fine tilth.' },
                { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham at 20-25 days after sowing.' },
                { title: 'Pest Management', details: 'For yellow mosaic virus, control the whitefly vector by spraying Neemastram. Manage pod borers with Brahmastram.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest when most of the pods have turned black.' },
                { title: 'Method', details: 'Uproot the plants, dry them in the sun, and thresh.' },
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
            title: 'Phase 1: Sowing',
            steps: [
                { title: 'Land Preparation', details: 'Requires a well-prepared seedbed, similar to Black Gram.' },
                { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham before sowing.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham at 20 days after sowing.' },
                { title: 'Pest Management', details: 'Pest management practices are similar to those for Black Gram.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Since pods mature at different times, 2-3 pickings are usually required.' },
                { title: 'Method', details: 'Pick the mature brownish-black pods by hand.' },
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
            title: 'Phase 1: Planting',
            steps: [
                { title: 'Land Preparation', details: 'Requires deep, well-drained loamy soil. Prepare raised beds.' },
                { title: 'Rhizome Treatment', details: 'Select healthy mother rhizomes. Treat them with Beejamrutham solution before planting.' },
                { title: 'Planting', details: 'Plant the treated rhizomes on raised beds.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Heavy Mulching', details: 'Mulching is essential for turmeric. Apply a thick layer of green leaves or straw immediately after planting and repeat after 50-60 days.' },
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham every 20-25 days.' },
                { title: 'Disease Management', details: 'For rhizome rot, ensure excellent drainage. Spray sour buttermilk for leaf spot diseases.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest in 7-9 months when the leaves and stem turn yellow and dry up.' },
                { title: 'Method', details: 'Dig up the rhizomes carefully, clean them, and separate the mother rhizomes from the fingers.' },
            ]
        }
    ]
},
{
    id: 'chilli',
    name: 'Chilli',
    teluguName: 'మిరప',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Nursery & Transplanting',
            steps: [
                { title: 'Nursery', details: 'Treat seeds with Beejamrutham and sow in raised nursery beds.' },
                { title: 'Transplanting', details: 'Transplant 35-40 day old seedlings to the main field.' },
            ]
        },
        {
            title: 'Phase 2: Growth & Fruiting',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham every 15 days.' },
                { title: 'Mulching', details: 'Mulch the beds to conserve moisture and control weeds.' },
                { title: 'Pest Management', details: 'For thrips and mites, spray Neemastram. For fruit borer, use Brahmastram. For fungal diseases, spray sour buttermilk.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvesting can be done for green chillies or can be left to mature and turn red.' },
                { title: 'Method', details: 'Pick chillies by hand. Multiple pickings are required.' },
            ]
        }
    ]
},
{
    id: 'peppers',
    name: 'Peppers (Capsicum)',
    teluguName: 'క్యాప్సికమ్',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Nursery & Transplanting',
            steps: [
                { title: 'Nursery', details: 'Sow Beejamrutham-treated seeds in pro-trays for better seedling health.' },
                { title: 'Transplanting', details: 'Transplant 30-35 day old seedlings to well-prepared beds.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Jeevamrutham & Mulching', details: 'Provide liquid Jeevamrutham weekly and maintain a thick mulch layer.' },
                { title: 'Pest Management', details: 'Control aphids with Neemastram. Manage fruit borer with Brahmastram.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest when the fruits have reached a marketable size and have a firm, glossy skin.' },
                { title: 'Method', details: 'Cut the peppers from the plant using a sharp knife, leaving a short stem attached.' },
            ]
        }
    ]
},
{
    id: 'papaya',
    name: 'Papaya',
    teluguName: 'బొప్పాయి',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Planting',
            steps: [
                { title: 'Pit Preparation', details: 'Dig pits and fill them with topsoil mixed with a good amount of Ghanajeevamrutham.' },
                { title: 'Planting', details: 'Plant healthy saplings. Ensure the field has excellent drainage as papaya is sensitive to waterlogging.' },
            ]
        },
        {
            title: 'Phase 2: Orchard Management',
            steps: [
                { title: 'Jeevamrutham', details: 'Apply Jeevamrutham to the plant basin every month.' },
                { title: 'Pest Management', details: 'For Ring Spot Virus, control the aphid vectors with Neemastram. For root rot, avoid water stagnation at all costs.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest fruits when they are fully grown and show a slight yellow tinge at the blossom end.' },
                { title: 'Method', details: 'Twist the fruit gently or use a sharp knife to harvest.' },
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
                { title: 'Sucker Treatment', details: 'Select healthy sword suckers and treat them by dipping in Beejamrutham solution.' },
                { title: 'Pit Preparation', details: 'Prepare pits and fill with topsoil and Ghanajeevamrutham.' },
            ]
        },
        {
            title: 'Phase 2: Growth Management',
            steps: [
                { title: 'Nutrition & Mulching', details: 'Banana is a heavy feeder. Apply Jeevamrutham every 15 days. Mulch heavily with dried banana leaves and other organic matter.' },
                { title: 'De-suckering', details: 'Remove extra suckers periodically, retaining only one follower sucker.' },
                { title: 'Pest Management', details: 'For Rhizome weevil, use healthy planting material. For wilt diseases, ensure soil is rich in microbes.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest the bunch when the fruits are plump, and the ridges have turned from angular to round.' },
                { title: 'Method', details: 'Cut the bunch from the plant, leaving a long stalk for handling.' },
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
            title: 'Phase 1: Planting & Early Care',
            steps: [
                { title: 'Planting', details: 'Plant healthy saplings in well-prepared pits with Ghanajeevamrutham.' },
                { title: 'Young Plant Care', details: 'Provide regular Jeevamrutham and protect from pests and diseases.' },
            ]
        },
        {
            title: 'Phase 2: Orchard Management',
            steps: [
                { title: 'Nutrition', details: 'Apply Ghanajeevamrutham to the tree basin once a year and liquid Jeevamrutham every month.' },
                { title: 'Pruning', details: 'Prune dead and diseased branches after harvesting.' },
                { title: 'Pest Management', details: 'For citrus canker, spray sour buttermilk. For leaf miner, spray Neemastram.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Pick fruits when they have reached the desired size and have turned from dark green to a lighter green or yellow.' },
                { title: 'Method', details: 'Harvest by hand, twisting the fruit off the stem.' },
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
            title: 'Phase 1: Planting & Establishment',
            steps: [
                { title: 'Planting', details: 'Plant healthy grafts in large pits prepared with Ghanajeevamrutham.' },
                { title: 'Intercropping', details: 'In the initial years, grow intercrops like pulses to enrich the soil.' },
            ]
        },
        {
            title: 'Phase 2: Orchard Management',
            steps: [
                { title: 'Nutrition', details: 'Apply Jeevamrutham and Ghanajeevamrutham to the tree basin, especially before flowering.' },
                { title: 'Pest Management', details: 'To manage hoppers, spray Neemastram before flowers open. Use fruit fly traps to reduce fruit fly damage.' },
            ]
        },
        {
            title: 'Phase 3: Harvesting',
            steps: [
                { title: 'Timing', details: 'Harvest when the fruits are physiologically mature (the "shoulder" near the stem flattens).' },
                { title: 'Method', details: 'Harvest with a long pole harvester, leaving a small stalk attached to the fruit.' },
            ]
        }
    ]
},
{
    id: 'leafy-vegetables',
    name: 'Leafy Vegetables',
    teluguName: 'ఆకుకూరలు',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Sowing',
            steps: [
                { title: 'Bed Preparation', details: 'Prepare raised beds and enrich with Ghanajeevamrutham.' },
                { title: 'Seed Treatment', details: 'Treat seeds with Beejamrutham and sow them directly into the beds.' },
            ]
        },
        {
            title: 'Phase 2: Growth and Harvesting',
            steps: [
                { title: 'Jeevamrutham', details: 'Spray diluted liquid Jeevamrutham every 10 days for rapid growth.' },
                { title: 'Pest Management', details: 'Manage leaf-eating caterpillars with Neemastram.' },
                { title: 'Harvesting', details: 'Harvest by cutting the leaves. Many varieties allow for multiple cuttings.' },
            ]
        }
    ]
},
{
    id: 'pmds',
    name: 'PMDS',
    teluguName: 'ముందుస్తు ఖరీఫ్ కంది సాగు',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'Phase 1: Land Prep & Sowing (Summer)',
            steps: [
                { title: 'Deep Ploughing', details: 'Plough the land deeply during the summer to expose pests and weed seeds to the sun.' },
                { title: 'Ghanajeevamrutham', details: 'Apply 400-500 kg of Ghanajeevamrutham per acre during the final ploughing.' },
                { title: 'Seed Mix (Navadhanyam)', details: 'Prepare a mix of 9 types of seeds (cereals, legumes, oilseeds) for biodiversity. This is the core of PMDS.' },
                { title: 'Beejamrutham Treatment', details: 'Treat the entire seed mix with Beejamrutham before sowing.' },
                { title: 'Dry Sowing', details: 'Sow the treated seeds into the dry soil before the first monsoon rains arrive.' }
            ]
        },
        {
            title: 'Phase 2: Germination & Management',
            steps: [
                { title: 'Germination', details: 'The seeds will germinate naturally with the first monsoon rains.' },
                { title: 'Jeevamrutham Application', details: 'Apply 200 litres of Jeevamrutham per acre with rainwater or through spraying 20-25 days after germination.' },
                { title: 'Waaphasa', details: 'The soil, rich in organic matter from deep ploughing, maintains good Waaphasa (aeration), crucial for root development.' }
            ]
        },
        {
            title: 'Phase 3: Benefits & Harvesting',
            steps: [
                { title: 'Weed Suppression', details: 'The dense crop cover from the Navadhanyam mix naturally suppresses weeds.' },
                { title: 'Pest Management', details: 'The biodiversity confuses pests, reducing the chances of a major infestation on the main crop.' },
                { title: 'Harvesting', details: 'Harvest the short-duration intercrops (like pulses) first. The main crop (like pigeon pea) continues to grow and is harvested at the end of the season.' },
                { title: 'Soil Fertility', details: 'After harvesting, the crop residues are left on the field as mulch, building up soil carbon and fertility for the next season.' }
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
                        { title: 'భూమి తయారీ', details: 'భూమిని 2-3 సార్లు దున్ని మెత్తగా చేయాలి. పొలం బాగా చదునుగా ఉండేలా చూసుకోండి.' },
                        { title: 'నేల సమృద్ధి', details: 'చివరి దుక్కిలో ఎకరానికి 400 కిలోల ఘనజీవామృతాన్ని నేలలో కలపండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'విత్తే ముందు విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: '60x20 సెం.మీ దూరంలో వరుసలలో విత్తనాలను విత్తుకోవాలి. పప్పుధాన్యాలతో అంతర పంట ప్రయోజనకరం.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 25-30 రోజులకు మరియు మళ్లీ 45-50 రోజులకు నీటిపారుదలతో పాటు ఎకరానికి 200 లీటర్ల జీవామృతం అందించాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి వరుసల మధ్య గడ్డి లేదా ఎండు ఆకుల ఆచ్ఛాదన వేయండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'కాండం తొలిచే పురుగు & ఫాల్ ఆర్మీవార్మ్', details: 'నివారణ చర్యగా నీమాస్త్రం పిచికారీ చేయండి. ముట్టడులకు, మొక్క సుడిపై దృష్టి పెట్టి అగ్ని అస్త్రం ప్రయోగించండి.' },
                        { title: 'నీటి యాజమాన్యం', details: 'పూత మరియు గింజ నింపే దశలు క్లిష్టమైన నీటి దశలు. వాఫస పరిస్థితిని నిర్ధారించుకోండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'కంకుల పై కవర్ ఆకుపచ్చ నుండి పసుపు రంగులోకి మారినప్పుడు మరియు గింజలు గట్టిగా ఉన్నప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'కంకుల పొట్టు తీసి, గింజలను వేరుచేయడానికి ముందు కొన్ని రోజులు ఎండలో ఆరబెట్టాలి.' },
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
                        { title: 'విత్తడం', details: 'వర్షాకాలం ప్రారంభంతో విత్తుకోవాలి. దీనిని తరచుగా వేరుశనగ, జొన్న లేదా చిరుధాన్యాలతో అంతర పంటగా పండిస్తారు.' },
                        { title: 'జీవామృతం', details: 'విత్తిన 30 రోజులకు మరియు మళ్లీ పూత దశలో జీవామృతం అందించాలి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'కాయ తొలిచే పురుగు', details: 'గుడ్లు పెట్టకుండా నివారించడానికి పూత దశలో నీమాస్త్రం పిచికారీ చేయండి. లార్వా ముట్టడికి బ్రహ్మాస్త్రం ఉపయోగించండి.' },
                        { title: 'ఎండు తెగులు', details: 'ఎండు తెగులు నిరోధక రకాలను ఎంచుకోండి మరియు పొలాల్లో నీరు నిలిచిపోకుండా చూసుకోండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: '70-80% కాయలు పక్వానికి వచ్చి గోధుమ రంగులోకి మారినప్పుడు కోయాలి.' },
                        { title: 'విధానం', details: 'మొక్కలను కోసి, ఒక వారం ఎండలో ఆరబెట్టి, ఆపై విత్తనాలను వేరు చేయడానికి నూర్పిడి చేయండి.' },
                    ]
                }
            ]
        },
        {
            id: 'cotton',
            name: 'ప్రత్తి',
            teluguName: 'Cotton',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'దశ 1: విత్తడానికి ముందు',
                    steps: [
                        { title: 'భూమి తయారీ', details: 'లోతైన దుక్కి అవసరం. కలుపు మరియు గడ్డలు లేకుండా భూమిని సిద్ధం చేయండి.' },
                        { title: 'నేల సమృద్ధి', details: 'విత్తే ముందు ఎకరానికి 500 కిలోల ఘనజీవామృతం వేయండి.' },
                        { title: 'విత్తన శుద్ధి', details: 'డీలింటెడ్ విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                    ]
                },
                {
                    title: 'దశ 2: విత్తడం & పెరుగుదల',
                    steps: [
                        { title: 'విత్తడం', details: 'సరైన దూరంలో వర్షాకాలం ప్రారంభంలో విత్తుకోవాలి. పప్పుధాన్యాలతో అంతర పంట ప్రయోజనకరం.' },
                        { title: 'జీవామృతం', details: 'కాయ అభివృద్ధి దశ వరకు ప్రతి 15-20 రోజులకు జీవామృతం అందించాలి.' },
                        { title: 'ఆచ్ఛాదన', details: 'నేల తేమను నిలుపుకోవడానికి మొదటి కలుపు తీసిన తర్వాత ఆచ్ఛాదన వేయండి.' },
                    ]
                },
                {
                    title: 'దశ 3: తెగుళ్ల నిర్వహణ',
                    steps: [
                        { title: 'రసం పీల్చే పురుగులు', details: 'ప్రారంభ దశలలో అఫిడ్స్, జాసిడ్స్ మరియు తెల్ల దోమలను నియంత్రించడానికి నీమాస్త్రం పిచికారీ చేయండి.' },
                        { title: 'కాయ తొలిచే పురుగులు', details: 'ఫెరోమోన్ ఉచ్చులను ఏర్పాటు చేయండి. గులాబీ రంగు పురుగుకు, బ్రహ్మాస్త్రం లేదా అగ్ని అస్త్రం ఉపయోగించండి.' },
                    ]
                },
                {
                    title: 'దశ 4: కోత',
                    steps: [
                        { title: 'సమయం', details: 'కాయలు పూర్తిగా పక్వానికి వచ్చి పగిలినప్పుడు ఏరడం ప్రారంభించండి.' },
                        { title: 'విధానం', details: 'కాయలు కాలక్రమేణా పక్వానికి వస్తున్నందున అనేక రౌండ్లలో చేతితో ఏరాలి. తేమను నివారించడానికి ఉదయం పూట ఏరండి.' },
            ]
        }
    ]
},
{
    id: 'sesame',
    name: 'నువ్వులు',
    teluguName: 'Sesame',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: విత్తడం',
            steps: [
                { title: 'భూమి తయారీ', details: 'మంచి అంకురోత్పత్తి కోసం బాగా సిద్ధం చేసిన, మెత్తటి విత్తన మడి అవసరం.' },
                { title: 'విత్తన శుద్ధి', details: 'చిన్న విత్తనాలను బీజామృతంతో జాగ్రత్తగా శుద్ధి చేసి నీడలో ఆరబెట్టండి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల మరియు నిర్వహణ',
            steps: [
                { title: 'జీవామృతం', details: 'విత్తిన 20-25 రోజులకు జీవామృతం అందించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'ఆకు చుట్టే పురుగు మరియు కాయ తొలిచే పురుగును నీమాస్త్రం పిచికారీల ద్వారా నిర్వహించవచ్చు.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'ఆకులు, కాండం మరియు కాయలు పసుపు రంగులోకి మారి ఆకులు రాలడం ప్రారంభించినప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'మొక్కలను అడుగు నుండి కోసి, కట్టలుగా కట్టి, నూర్పిడికి ముందు కొన్ని రోజులు నిటారుగా నిలబెట్టి ఆరబెట్టండి.' },
            ]
        }
    ]
},
{
    id: 'finger-millet',
    name: 'రాగి',
    teluguName: 'Finger Millet (Ragi)',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: నర్సరీ & విత్తడం',
            steps: [
                { title: 'నర్సరీ', details: 'ఎత్తైన నారుమడిని సిద్ధం చేయండి. విత్తే ముందు విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
                { title: 'నాటడం', details: '20-25 రోజుల వయస్సు గల నారును ప్రధాన పొలంలో నాటాలి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'జీవామృతం', details: 'నాటిన 20 రోజులకు జీవామృతం అందించండి.' },
                { title: 'వ్యాధి నిర్వహణ', details: 'అగ్గి తెగులుకు, పుల్లటి మజ్జిగ ద్రావణాన్ని పిచికారీ చేయండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కంకులు గోధుమ రంగులోకి మారినప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'కంకులను కోసి, ఎండలో ఆరబెట్టి, ఆపై గింజలను వేరు చేయడానికి నూర్పిడి చేయండి.' },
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
            title: 'దశ 1: విత్తడం',
            steps: [
                { title: 'భూమి తయారీ', details: 'పొలాన్ని మెత్తటి దుక్కికి సిద్ధం చేయండి.' },
                { title: 'విత్తన శుద్ధి', details: 'విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'జీవామృతం', details: 'విత్తిన 20-25 రోజులకు జీవామృతం అందించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'పసుపు మొజాయిక్ వైరస్ కోసం, నీమాస్త్రం పిచికారీ చేయడం ద్వారా తెల్ల దోమ వాహకాన్ని నియంత్రించండి. కాయ తొలిచే పురుగులను బ్రహ్మాస్త్రంతో నిర్వహించండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'చాలా కాయలు నల్లగా మారినప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'మొక్కలను పెకలించి, ఎండలో ఆరబెట్టి, నూర్పిడి చేయండి.' },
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
            title: 'దశ 1: విత్తడం',
            steps: [
                { title: 'భూమి తయారీ', details: 'మినుముల్లాగే బాగా సిద్ధం చేసిన విత్తన మడి అవసరం.' },
                { title: 'విత్తన శుద్ధి', details: 'విత్తే ముందు విత్తనాలను బీజామృతంతో శుద్ధి చేయండి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'జీవామృతం', details: 'విత్తిన 20 రోజులకు జీవామృతం అందించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'తెగుళ్ల నిర్వహణ పద్ధతులు మినుముల్లాంటివే.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు వేర్వేరు సమయాల్లో పక్వానికి వస్తాయి కాబట్టి, సాధారణంగా 2-3 సార్లు ఏరడం అవసరం.' },
                { title: 'విధానం', details: 'పక్వానికి వచ్చిన గోధుమ-నలుపు కాయలను చేతితో ఏరండి.' },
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
            title: 'దశ 1: నాటడం',
            steps: [
                { title: 'భూమి తయారీ', details: 'లోతైన, బాగా నీరు ఇంకిపోయే ఒండ్రు నేల అవసరం. ఎత్తైన మడులను సిద్ధం చేయండి.' },
                { title: 'కొమ్ముల శుద్ధి', details: 'ఆరోగ్యకరమైన తల్లి కొమ్ములను ఎంచుకోండి. నాటే ముందు వాటిని బీజామృతం ద్రావణంతో శుద్ధి చేయండి.' },
                { title: 'నాటడం', details: 'శుద్ధి చేసిన కొమ్ములను ఎత్తైన మడులపై నాటండి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'భారీ ఆచ్ఛాదన', details: 'పసుపుకు ఆచ్ఛాదన చాలా అవసరం. నాటిన వెంటనే మరియు 50-60 రోజుల తర్వాత పచ్చి ఆకులు లేదా గడ్డితో మందపాటి పొర వేయండి.' },
                { title: 'జీవామృతం', details: 'ప్రతి 20-25 రోజులకు జీవామృతం అందించండి.' },
                { title: 'వ్యాధి నిర్వహణ', details: 'కొమ్ము కుళ్ళుకు, అద్భుతమైన డ్రైనేజీని నిర్ధారించుకోండి. ఆకుమచ్చ వ్యాధులకు పుల్లటి మజ్జిగ పిచికారీ చేయండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: '7-9 నెలల్లో ఆకులు మరియు కాండం పసుపు రంగులోకి మారి ఎండిపోయినప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'కొమ్ములను జాగ్రత్తగా తవ్వి, శుభ్రపరిచి, తల్లి కొమ్ములను పిల్ల కొమ్ముల నుండి వేరు చేయండి.' },
            ]
        }
    ]
},
{
    id: 'chilli',
    name: 'మిరప',
    teluguName: 'Chilli',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: నర్సరీ & నాటడం',
            steps: [
                { title: 'నర్సరీ', details: 'విత్తనాలను బీజామృతంతో శుద్ధి చేసి ఎత్తైన నారుమడులలో విత్తుకోవాలి.' },
                { title: 'నాటడం', details: '35-40 రోజుల వయస్సు గల నారును ప్రధాన పొలంలో నాటాలి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల & కాయ దశ',
            steps: [
                { title: 'జీవామృతం', details: 'ప్రతి 15 రోజులకు జీవామృతం అందించండి.' },
                { title: 'ఆచ్ఛాదన', details: 'తేమను నిలుపుకోవడానికి మరియు కలుపును నియంత్రించడానికి మడులను ఆచ్ఛాదన చేయండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'తామర పురుగులు మరియు నల్లులకు, నీమాస్త్రం పిచికారీ చేయండి. కాయ తొలిచే పురుగుకు, బ్రహ్మాస్త్రం ఉపయోగించండి. ఫంగల్ వ్యాధులకు, పుల్లటి మజ్జిగ పిచికారీ చేయండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'పచ్చి మిరపకాయల కోసం కోయవచ్చు లేదా పక్వానికి వచ్చి ఎరుపు రంగులోకి మారడానికి వదిలేయవచ్చు.' },
                { title: 'విధానం', details: 'మిరపకాయలను చేతితో ఏరండి. అనేకసార్లు ఏరడం అవసరం.' },
            ]
        }
    ]
},
{
    id: 'peppers',
    name: 'క్యాప్సికమ్',
    teluguName: 'Peppers (Capsicum)',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: నర్సరీ & నాటడం',
            steps: [
                { title: 'నర్సరీ', details: 'మంచి నారు ఆరోగ్యం కోసం బీజామృతంతో శుద్ధి చేసిన విత్తనాలను ప్రో-ట్రేలలో విత్తుకోవాలి.' },
                { title: 'నాటడం', details: '30-35 రోజుల వయస్సు గల నారును బాగా సిద్ధం చేసిన మడులలో నాటాలి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'జీవామృతం & ఆచ్ఛాదన', details: 'ప్రతి వారం ద్రవ జీవామృతం అందించండి మరియు మందపాటి ఆచ్ఛాదన పొరను నిర్వహించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'అఫిడ్స్‌ను నీమాస్త్రంతో నియంత్రించండి. కాయ తొలిచే పురుగును బ్రహ్మాస్త్రంతో నిర్వహించండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు మార్కెట్ పరిమాణానికి చేరుకున్నప్పుడు మరియు గట్టి, మెరిసే చర్మం కలిగి ఉన్నప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'పదునైన కత్తిని ఉపయోగించి మొక్క నుండి కాయలను కోయండి, చిన్న కాడను జతచేసి వదిలేయండి.' },
            ]
        }
    ]
},
{
    id: 'papaya',
    name: 'బొప్పాయి',
    teluguName: 'Papaya',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: నాటడం',
            steps: [
                { title: 'గుంతల తయారీ', details: 'గుంతలు తవ్వి, వాటిని మంచి మొత్తంలో ఘనజీవామృతంతో కలిపిన పైమట్టితో నింపండి.' },
                { title: 'నాటడం', details: 'ఆరోగ్యకరమైన మొక్కలను నాటండి. బొప్పాయి నీటి నిల్వకు సున్నితంగా ఉంటుంది కాబట్టి పొలంలో అద్భుతమైన డ్రైనేజీ ఉండేలా చూసుకోండి.' },
            ]
        },
        {
            title: 'దశ 2: తోట నిర్వహణ',
            steps: [
                { title: 'జీవామృతం', details: 'ప్రతి నెల మొక్క పాదుకు జీవామృతం అందించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'రింగ్ స్పాట్ వైరస్ కోసం, నీమాస్త్రంతో అఫిడ్ వాహకాలను నియంత్రించండి. వేరు కుళ్ళుకు, నీటి నిల్వను అన్ని విధాలా నివారించండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు పూర్తిగా పెరిగి, తొడిమ వైపు కొద్దిగా పసుపు రంగులోకి మారినప్పుడు కోయాలి.' },
                { title: 'విధానం', details: 'కాయను మెల్లగా తిప్పండి లేదా కోయడానికి పదునైన కత్తిని ఉపయోగించండి.' },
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
                { title: 'పిలకల శుద్ధి', details: 'ఆరోగ్యకరమైన కత్తి పిలకలను ఎంచుకుని, వాటిని బీజామృతం ద్రావణంలో ముంచి శుద్ధి చేయండి.' },
                { title: 'గుంతల తయారీ', details: 'గుంతలను సిద్ధం చేసి పైమట్టి మరియు ఘనజీవామృతంతో నింపండి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల నిర్వహణ',
            steps: [
                { title: 'పోషణ & ఆచ్ఛాదన', details: 'అరటికి ఎక్కువ పోషకాలు అవసరం. ప్రతి 15 రోజులకు జీవామృతం అందించండి. ఎండిన అరటి ఆకులు మరియు ఇతర సేంద్రియ పదార్థాలతో భారీగా ఆచ్ఛాదన చేయండి.' },
                { title: 'పిలకల తొలగింపు', details: 'ఒక అనుచర పిలకను మాత్రమే ఉంచి, అదనపు పిలకలను క్రమానుగతంగా తొలగించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'దుంప పురుగుకు, ఆరోగ్యకరమైన నాటడం సామగ్రిని వాడండి. ఎండు తెగుళ్లకు, నేల సూక్ష్మజీవులతో సమృద్ధిగా ఉండేలా చూసుకోండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు లావుగా, మరియు గెలలోని పళ్లు కోణీయంగా కాకుండా గుండ్రంగా మారినప్పుడు గెలను కోయాలి.' },
                { title: 'విధానం', details: 'పట్టుకోవడానికి పొడవైన కాడను వదిలి, మొక్క నుండి గెలను కోయండి.' },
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
            title: 'దశ 1: నాటడం & ప్రారంభ సంరక్షణ',
            steps: [
                { title: 'నాటడం', details: 'ఘనజీవామృతంతో బాగా సిద్ధం చేసిన గుంతలలో ఆరోగ్యకరమైన మొక్కలను నాటండి.' },
                { title: 'చిన్న మొక్కల సంరక్షణ', details: 'క్రమం తప్పకుండా జీవామృతం అందించండి మరియు తెగుళ్లు మరియు వ్యాధుల నుండి రక్షించండి.' },
            ]
        },
        {
            title: 'దశ 2: తోట నిర్వహణ',
            steps: [
                { title: 'పోషణ', details: 'సంవత్సరానికి ఒకసారి చెట్టు పాదుకు ఘనజీవామృతం మరియు ప్రతి నెల ద్రవ జీవామృతం అందించండి.' },
                { title: 'కత్తిరింపు', details: 'కోత తర్వాత చనిపోయిన మరియు వ్యాధిగ్రస్తమైన కొమ్మలను కత్తిరించండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'సిట్రస్ క్యాంకర్ కోసం, పుల్లటి మజ్జిగ పిచికారీ చేయండి. ఆకు తొలిచే పురుగుకు, నీమాస్త్రం పిచికారీ చేయండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు కావలసిన పరిమాణానికి చేరుకుని, ముదురు ఆకుపచ్చ నుండి లేత ఆకుపచ్చ లేదా పసుపు రంగులోకి మారినప్పుడు కోయండి.' },
                { title: 'విధానం', details: 'కాడ నుండి కాయను తిప్పి చేతితో కోయండి.' },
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
            title: 'దశ 1: నాటడం & స్థాపన',
            steps: [
                { title: 'నాటడం', details: 'ఘనజీవామృతంతో సిద్ధం చేసిన పెద్ద గుంతలలో ఆరోగ్యకరమైన అంట్లను నాటండి.' },
                { title: 'అంతర పంట', details: 'ప్రారంభ సంవత్సరాల్లో, నేలను సమృద్ధి చేయడానికి పప్పుధాన్యాల వంటి అంతర పంటలను పండించండి.' },
            ]
        },
        {
            title: 'దశ 2: తోట నిర్వహణ',
            steps: [
                { title: 'పోషణ', details: 'చెట్టు పాదుకు జీవామృతం మరియు ఘనజీవామృతం అందించండి, ముఖ్యంగా పూతకు ముందు.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'దోమలను నిర్వహించడానికి, పువ్వులు వికసించే ముందు నీమాస్త్రం పిచికారీ చేయండి. పండు ఈగ నష్టాన్ని తగ్గించడానికి పండు ఈగ ఉచ్చులను ఉపయోగించండి.' },
            ]
        },
        {
            title: 'దశ 3: కోత',
            steps: [
                { title: 'సమయం', details: 'కాయలు శారీరకంగా పక్వానికి వచ్చినప్పుడు (కాడ దగ్గర "భుజం" చదునుగా మారినప్పుడు) కోయాలి.' },
                { title: 'విధానం', details: 'పొడవైన కోత పరికరంతో కోయండి, కాయకు చిన్న కాడను జతచేసి వదిలేయండి.' },
            ]
        }
    ]
},
{
    id: 'leafy-vegetables',
    name: 'ఆకుకూరలు',
    teluguName: 'Leafy Vegetables',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: విత్తడం',
            steps: [
                { title: 'మడి తయారీ', details: 'ఎత్తైన మడులను సిద్ధం చేసి ఘనజీవామృతంతో సమృద్ధి చేయండి.' },
                { title: 'విత్తన శుద్ధి', details: 'విత్తనాలను బీజామృతంతో శుద్ధి చేసి నేరుగా మడులలో విత్తుకోవాలి.' },
            ]
        },
        {
            title: 'దశ 2: పెరుగుదల మరియు కోత',
            steps: [
                { title: 'జీవామృతం', details: 'వేగవంతమైన పెరుగుదల కోసం ప్రతి 10 రోజులకు పలుచబరిచిన ద్రవ జీవామృతం పిచికారీ చేయండి.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'ఆకు తినే గొంగళి పురుగులను నీమాస్త్రంతో నిర్వహించండి.' },
                { title: 'కోత', details: 'ఆకులను కోయడం ద్వారా కోయండి. అనేక రకాలు బహుళ కోతలకు అనుమతిస్తాయి.' },
            ]
        }
    ]
},
{
    id: 'pmds',
    name: 'పీఎండీఎస్',
    teluguName: 'Pre Monsoon Dry Sowing',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'దశ 1: భూమి తయారీ & విత్తడం (వేసవి)',
            steps: [
                { title: 'లోతైన దుక్కి', details: 'వేసవిలో భూమిని లోతుగా దున్నడం ద్వారా పురుగులు మరియు కలుపు విత్తనాలను ఎండకు గురిచేయండి.' },
                { title: 'ఘనజీవామృతం', details: 'చివరి దుక్కిలో ఎకరానికి 400-500 కిలోల ఘనజీవామృతం వేయండి.' },
                { title: 'విత్తన మిశ్రమం (నవధాన్యం)', details: 'జీవవైవిధ్యం కోసం 9 రకాల విత్తనాల (తృణధాన్యాలు, పప్పుధాన్యాలు, నూనెగింజలు) మిశ్రమాన్ని సిద్ధం చేయండి. ఇదే పీఎండీఎస్ యొక్క మూలం.' },
                { title: 'బీజామృతంతో విత్తన శుద్ధి', details: 'విత్తే ముందు మొత్తం విత్తన మిశ్రమాన్ని బీజామృతంతో శుద్ధి చేయండి.' },
                { title: 'పొడి విత్తనం', details: 'మొదటి వర్షాకాలం రాకముందే శుద్ధి చేసిన విత్తనాలను పొడి నేలలో విత్తుకోవాలి.' }
            ]
        },
        {
            title: 'దశ 2: అంకురోత్పత్తి & నిర్వహణ',
            steps: [
                { title: 'అంకురోత్పత్తి', details: 'మొదటి వర్షాకాలపు వానలతో విత్తనాలు సహజంగా మొలకెత్తుతాయి.' },
                { title: 'జీవామృతం వాడకం', details: 'మొలకెత్తిన 20-25 రోజుల తర్వాత ఎకరానికి 200 లీటర్ల జీవామృతాన్ని వర్షపునీటితో లేదా పిచికారీ ద్వారా అందించండి.' },
                { title: 'వాఫస', details: 'లోతైన దుక్కి నుండి సేంద్రియ పదార్థంతో సమృద్ధిగా ఉన్న నేల, మంచి వాఫస (గాలి ప్రసరణ)ను నిర్వహిస్తుంది, ఇది వేరు అభివృద్ధికి చాలా ముఖ్యం.' }
            ]
        },
        {
            title: 'దశ 3: ప్రయోజనాలు & కోత',
            steps: [
                { title: 'కలుపు నివారణ', details: 'నవధాన్య మిశ్రమం నుండి వచ్చే దట్టమైన పంట కవర్ సహజంగా కలుపు మొక్కలను అణిచివేస్తుంది.' },
                { title: 'తెగుళ్ల నిర్వహణ', details: 'జీవవైవిధ్యం పురుగులను గందరగోళానికి గురి చేస్తుంది, ప్రధాన పంటపై పెద్ద ముట్టడి అవకాశాలను తగ్గిస్తుంది.' },
                { title: 'కోత', details: 'మొదట తక్కువ-కాల అంతర పంటలను (పప్పుధాన్యాల వంటివి) కోయండి. ప్రధాన పంట (కంది వంటిది) పెరుగుతూనే ఉంటుంది మరియు సీజన్ చివరలో కోయబడుతుంది.' },
                { title: 'నేల సారం', details: 'కోత తర్వాత, పంట అవశేషాలను పొలంలో ఆచ్ఛాదనగా వదిలివేయబడతాయి, ఇది నేల కార్బన్ మరియు తదుపరి సీజన్ కోసం సారాన్ని పెంచుతుంది.' }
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
                {
                    title: 'चरण 3: कीट और रोग प्रबंधन',
                    steps: [
                        { title: 'नीमास्त्रम', details: 'रस चूसने वाले कीटों और पत्ती मोड़ने वाले कीटों के लिए निवारक उपाय के रूप में नीमास्त्रम (5 लीटर प्रति 100 लीटर पानी) का छिड़काव करें।' },
                        { title: 'अग्निअस्त्रम', details: 'तना छेदक और अन्य अधिक प्रतिरोधी कीटों के लिए, यदि नीमास्त्रम प्रभावी नहीं है तो अग्निअस्त्रम का उपयोग करें।' },
                        { title: 'जल प्रबंधन (वाफसा)', details: 'पानी के ठहराव से बचें। मिट्टी में नमी बनाए रखने के लिए खेत की सिंचाई करें, जिससे उचित वातन (वाफसा) हो सके।' },
                    ],
                    teachingPoints: [
                        "रोकथाम इलाज से बेहतर है; हमलों से पहले कीट विकर्षक का उपयोग करें।",
                        "जड़ स्वास्थ्य और बीमारियों को रोकने के लिए वाफसा (मिट्टी का वातन) महत्वपूर्ण है।",
                        "कीटों की शीघ्र पहचान के लिए खेत का नियमित निरीक्षण करें।"
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब 80% बालियां सुनहरी पीली हो जाएं तब फसल की कटाई करें। देरी से कटाई करने पर दाने झड़ सकते हैं।' },
                        { title: 'विधि', details: 'फसल को जमीन के करीब से काटें। थ्रेसिंग से पहले 2-3 दिनों के लिए धूप में सुखाएं।' },
                        { title: 'कटाई के बाद', details: 'फंगल वृद्धि को रोकने के लिए उचित सुखाने के बाद अनाज को ठंडी, सूखी जगह पर स्टोर करें।' },
                    ],
                    teachingPoints: [
                        "सही कटाई का समय अधिकतम उपज और गुणवत्ता सुनिश्चित करता है।",
                        "कटाई के बाद के नुकसान को रोकने के लिए उचित सुखाना और भंडारण आवश्यक है।"
                    ]
                }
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
                {
                    title: 'चरण 2: बुवाई और विकास',
                    steps: [
                        { title: 'बुवाई का समय', details: 'मानसून की बारिश शुरू होने के साथ खरीफ सीजन (जून-जुलाई) के दौरान बोएं।' },
                        { title: 'विधि', details: 'बीजों को 5-6 सेमी की गहराई पर, 30x10 सेमी के अंतराल पर बोएं।' },
                        { title: 'पहला जीवामृत अनुप्रयोग', details: 'बुवाई के 20-25 दिनों में सिंचाई के पानी के साथ प्रति एकड़ 200 लीटर जीवामृत डालें।' },
                        { title: 'पलवार (आच्छादन)', details: 'नमी बनाए रखने के लिए पंक्तियों के बीच पुआल, मूंगफली के छिलके या अन्य जैविक अवशेषों की एक मोटी परत लगाएं।' },
                    ],
                    teachingPoints: [
                        "मानसून के साथ बुवाई करने से अच्छा अंकुरण सुनिश्चित होता है।",
                        "पानी के संरक्षण और खरपतवारों को नियंत्रित करने के लिए मूंगफली के लिए पलवार बहुत महत्वपूर्ण है।"
                    ]
                },
                {
                    title: 'चरण 3: कीट और रोग प्रबंधन',
                    steps: [
                        { title: 'पत्ती सुरंगक/रस चूसने वाले कीट', details: 'निवारक उपाय के रूप में नीमास्त्रम या ब्रह्मास्त्रम का छिड़काव करें।' },
                        { title: 'टिक्का पत्ती धब्बा', details: 'टिक्का पत्ती धब्बा जैसे फंगल रोगों के लिए, खट्टे छाछ के घोल (100 लीटर पानी में 5 लीटर) का छिड़काव करें।' },
                        { title: 'वाफसा', details: 'जड़ सड़न का कारण बनने वाले जलभराव से बचने के लिए उचित जल निकासी सुनिश्चित करें। मिट्टी का वातन बनाए रखें।' },
                    ],
                    teachingPoints: [
                        "खट्टा छाछ एक प्रभावी, कम लागत वाला कवकनाशी है।",
                        "टिक्का पत्ती धब्बे के लिए निगरानी करें, क्योंकि यह उपज को काफी कम कर सकता है।"
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब पत्तियां पीली होने लगें और गिरने लगें, और भीतरी छिलका गहरा हो जाए, तब कटाई की जानी चाहिए।' },
                        { title: 'विधि', details: 'पौधों को उखाड़ें। फलियों को अलग करने से पहले उन्हें ठीक करने के लिए कुछ दिनों के लिए ढेर लगा दें।' },
                        { title: 'सुखाना', details: 'भंडारण से पहले नमी की मात्रा 10% से कम होने तक फलियों को 4-5 दिनों के लिए धूप में अच्छी तरह सुखाएं।' },
                    ],
                    teachingPoints: [
                        "कटाई से पहले परिपक्वता की पुष्टि के लिए भीतरी छिलके के रंग की जांच करें।",
                        "कुछ दिनों के लिए पौधों को ठीक करने से फली की गुणवत्ता में सुधार होता है।"
                    ]
                }
            ]
        },
        {
            id: 'bengal-gram',
            name: 'चना',
            teluguName: 'Bengal Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'एक अच्छी तरह से भुरभुरी बीज-क्यारी तैयार करें। यह फसल बेहतर वातन के लिए ढेलेदार मिट्टी पसंद करती है।' },
                        { title: 'मृदा संवर्धन', details: 'अंतिम जुताई के दौरान प्रति एकड़ 200 किलोग्राम घनजीवामृत डालें।' },
                        { title: 'बीजोपचार', details: 'उकठा जैसे बीज जनित रोगों से बचाने के लिए बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: बुवाई और विकास',
                    steps: [
                        { title: 'बुवाई का समय', details: 'नवंबर के पहले पखवाड़े (रबी सीजन) में बोएं।' },
                        { title: 'जीवामृत अनुप्रयोग', details: 'बुवाई के 30-35 दिनों में पहली सिंचाई के साथ प्रति एकड़ 200 लीटर जीवामृत डालें।' },
                        { title: 'खुंटाई (Nipping)', details: 'अधिक शाखाओं और फूलों को प्रोत्साहित करने के लिए बुवाई के 30-40 दिनों बाद शीर्षस्थ कलियों को तोड़ दें।' },
                    ]
                },
                {
                    title: 'चरण 3: कीट प्रबंधन',
                    steps: [
                        { title: 'फली छेदक', details: 'रोकथाम के लिए, नीमास्त्रम का छिड़काव करें। यदि संक्रमण होता है, तो ब्रह्मास्त्रम या अग्निअस्त्रम का उपयोग करें।' },
                        { title: 'उकठा रोग', details: 'अच्छी जल निकासी सुनिश्चित करें और उकठा के प्रबंधन के लिए बीजामृत-उपचारित बीजों का उपयोग करें। फूल आने के दौरान सिंचाई से बचें।' },
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब पत्तियां लाल-भूरी हो जाएं और झड़ने लगें तब कटाई करें।' },
                        { title: 'विधि', details: 'पूरे पौधे को उखाड़ लें, उन्हें धूप में सूखने दें, और फिर दानों को अलग करने के लिए थ्रेसिंग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'maize',
            name: 'मक्का',
            teluguName: 'Maize',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'खेत की 2-3 बार जुताई करें ताकि मिट्टी भुरभुरी हो जाए। सुनिश्चित करें कि खेत अच्छी तरह से समतल हो।' },
                        { title: 'मृदा संवर्धन', details: 'अंतिम जुताई के दौरान प्रति एकड़ 400 किलोग्राम घनजीवामृत मिट्टी में मिलाएं।' },
                        { title: 'बीजोपचार', details: 'बुवाई से पहले बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: बुवाई और विकास',
                    steps: [
                        { title: 'बुवाई', details: 'बीजों को 60x20 सेमी के अंतराल पर पंक्तियों में बोएं। फलियों के साथ अंतर-फसल फायदेमंद है।' },
                        { title: 'जीवामृत अनुप्रयोग', details: 'बुवाई के 25-30 दिनों में और फिर 45-50 दिनों में सिंचाई के साथ प्रति एकड़ 200 लीटर जीवामृत डालें।' },
                        { title: 'पलवार', details: 'नमी बनाए रखने के लिए पंक्तियों के बीच पुआल या सूखी पत्ती की पलवार लगाएं।' },
                    ]
                },
                {
                    title: 'चरण 3: कीट प्रबंधन',
                    steps: [
                        { title: 'तना छेदक और फॉल आर्मीवॉर्म', details: 'निवारक उपाय के रूप में नीमास्त्रम का छिड़काव करें। संक्रमण के लिए, पौधे के चक्र पर ध्यान केंद्रित करते हुए अग्निअस्त्रम लागू करें।' },
                        { title: 'जल प्रबंधन', details: 'नरमंजरी और दाना भरने के चरण महत्वपूर्ण जल चरण हैं। वाफसा की स्थिति सुनिश्चित करें।' },
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब भुट्टों का बाहरी आवरण हरे से पीला हो जाए और दाने सख्त हो जाएं तब कटाई करें।' },
                        { title: 'विधि', details: 'भुट्टों से छिलका उतारें और दानों को निकालने से पहले उन्हें धूप में सुखाएं।' },
                    ]
                }
            ]
        },
        {
            id: 'pigeon-pea',
            name: 'अरहर',
            teluguName: 'Pigeon Pea',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'गहरी जुताई की सिफारिश की जाती है क्योंकि यह एक गहरी जड़ वाली फसल है। अच्छी जल निकासी सुनिश्चित करें।' },
                        { title: 'बीजोपचार', details: 'उकठा और अन्य मिट्टी जनित रोगों के प्रबंधन के लिए बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: बुवाई और विकास',
                    steps: [
                        { title: 'बुवाई', details: 'मानसून की शुरुआत के साथ बोएं। इसे अक्सर मूंगफली, ज्वार या बाजरा के साथ अंतर-फसल के रूप में उगाया जाता है।' },
                        { title: 'जीवामृत अनुप्रयोग', details: 'बुवाई के 30 दिनों बाद और फिर फूल आने की अवस्था में जीवामृत डालें।' },
                    ]
                },
                {
                    title: 'चरण 3: कीट प्रबंधन',
                    steps: [
                        { title: 'फली छेदक कॉम्प्लेक्स', details: 'अंडे देने से रोकने के लिए फूल आने की अवस्था के दौरान नीमास्त्रम का छिड़काव करें। लार्वा संक्रमण के लिए ब्रह्मास्त्रम का उपयोग करें।' },
                        { title: 'उकठा रोग', details: 'उकठा-प्रतिरोधी किस्में चुनें और सुनिश्चित करें कि खेतों में पानी न भरे।' },
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब 70-80% फलियां पक जाएं और भूरी हो जाएं तब कटाई करें।' },
                        { title: 'विधि', details: 'पौधों को काटें, उन्हें एक सप्ताह तक धूप में सुखाएं, और फिर बीजों को अलग करने के लिए थ्रेसिंग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'cotton',
            name: 'कपास',
            teluguName: 'Cotton',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई से पहले',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'गहरी जुताई की आवश्यकता है। भूमि को खरपतवारों और ढेलों से मुक्त तैयार करें।' },
                        { title: 'मृदा संवर्धन', details: 'बुवाई से पहले प्रति एकड़ 500 किलोग्राम घनजीवामृत डालें।' },
                        { title: 'बीजोपचार', details: 'बिना लिंट वाले बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: बुवाई और विकास',
                    steps: [
                        { title: 'बुवाई', details: 'मानसून की शुरुआत में उचित दूरी के साथ बोएं। दालों के साथ अंतर-फसल फायदेमंद है।' },
                        { title: 'जीवामृत', details: 'बोल विकास चरण तक हर 15-20 दिनों में जीवामृत डालें।' },
                        { title: 'पलवार', details: 'मिट्टी की नमी बनाए रखने के लिए पहली निराई के बाद पलवार लगाएं।' },
                    ]
                },
                {
                    title: 'चरण 3: कीट प्रबंधन',
                    steps: [
                        { title: 'रस चूसने वाले कीट', details: 'शुरुआती चरणों में एफिड्स, जैसिड्स और सफेद मक्खियों को नियंत्रित करने के लिए नीमास्त्रम का छिड़काव करें।' },
                        { title: 'बोलवर्म', details: 'फेरोमोन ट्रैप स्थापित करें। गुलाबी बोलवर्म के लिए, ब्रह्मास्त्रम या अग्निअस्त्रम का उपयोग करें।' },
                    ]
                },
                {
                    title: 'चरण 4: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब बोल पूरी तरह से पक जाएं और खुल जाएं तब चुनाई शुरू करें।' },
                        { title: 'विधि', details: 'चुनाई हाथ से कई चरणों में की जाती है क्योंकि बोल समय के साथ पकते हैं। नमी से बचने के लिए सुबह में चुनें।' },
                    ]
                }
            ]
        },
        {
            id: 'sesame',
            name: 'तिल',
            teluguName: 'Sesame',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'अच्छे अंकुरण के लिए एक अच्छी तरह से तैयार, महीन बीज-क्यारी की आवश्यकता होती है।' },
                        { title: 'बीजोपचार', details: 'छोटे बीजों को बीजामृत से सावधानीपूर्वक उपचारित करें और छाया में सुखाएं।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास और प्रबंधन',
                    steps: [
                        { title: 'जीवामृत', details: 'बुवाई के 20-25 दिनों बाद जीवामृत डालें।' },
                        { title: 'कीट प्रबंधन', details: 'पत्ती मोड़ने वाले और कैप्सूल छेदक को नीमास्त्रम के छिड़काव से प्रबंधित किया जा सकता है।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब पत्तियां, तने और कैप्सूल पीले होने लगें और पत्तियां गिरने लगें तब कटाई करें।' },
                        { title: 'विधि', details: 'पौधों को आधार से काटें, उन्हें बंडल करें, और थ्रेसिंग से पहले कुछ दिनों के लिए सीधी स्थिति में सुखाने के लिए ढेर लगा दें।' },
                    ]
                }
            ]
        },
        {
            id: 'finger-millet',
            name: 'रागी',
            teluguName: 'Finger Millet (Ragi)',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: नर्सरी और बुवाई',
                    steps: [
                        { title: 'नर्सरी', details: 'एक उठी हुई नर्सरी बेड तैयार करें। बुवाई से पहले बीजों को बीजामृत से उपचारित करें।' },
                        { title: 'रोपाई', details: '20-25 दिन पुराने पौधों को मुख्य खेत में रोपित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'जीवामृत', details: 'रोपाई के 20 दिनों बाद जीवामृत डालें।' },
                        { title: 'रोग प्रबंधन', details: 'ब्लास्ट रोग के लिए, खट्टे छाछ के घोल का छिड़काव करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब बालियां भूरी हो जाएं तब कटाई करें।' },
                        { title: 'विधि', details: 'बालियों को काटें, उन्हें धूप में सुखाएं, और फिर दानों को अलग करने के लिए थ्रेसिंग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'black-gram',
            name: 'उड़द',
            teluguName: 'Black Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'खेत को महीन जुताई के लिए तैयार करें।' },
                        { title: 'बीजोपचार', details: 'बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'जीवामृत', details: 'बुवाई के 20-25 दिनों बाद जीवामृत डालें।' },
                        { title: 'कीट प्रबंधन', details: 'पीले मोज़ेक वायरस के लिए, नीमास्त्रम का छिड़काव करके सफेद मक्खी वाहक को नियंत्रित करें। फली छेदक को ब्रह्मास्त्रम से प्रबंधित करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब अधिकांश फलियां काली हो जाएं तब कटाई करें।' },
                        { title: 'विधि', details: 'पौधों को उखाड़ें, उन्हें धूप में सुखाएं, और थ्रेसिंग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'green-gram',
            name: 'मूंग',
            teluguName: 'Green Gram',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'उड़द की तरह एक अच्छी तरह से तैयार बीज-क्यारी की आवश्यकता है।' },
                        { title: 'बीजोपचार', details: 'बुवाई से पहले बीजों को बीजामृत से उपचारित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'जीवामृत', details: 'बुवाई के 20 दिनों बाद जीवामृत डालें।' },
                        { title: 'कीट प्रबंधन', details: 'कीट प्रबंधन प्रथाएं उड़द के समान हैं।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'चूंकि फलियां अलग-अलग समय पर पकती हैं, इसलिए आमतौर पर 2-3 चुनाई की आवश्यकता होती है।' },
                        { title: 'विधि', details: 'पकी हुई भूरी-काली फलियों को हाथ से चुनें।' },
                    ]
                }
            ]
        },
        {
            id: 'turmeric',
            name: 'हल्दी',
            teluguName: 'Turmeric',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: रोपण',
                    steps: [
                        { title: 'भूमि की तैयारी', details: 'गहरी, अच्छी जल निकासी वाली दोमट मिट्टी की आवश्यकता है। उठी हुई क्यारियां तैयार करें।' },
                        { title: 'प्रकंद उपचार', details: 'स्वस्थ मातृ प्रकंद चुनें। रोपण से पहले उन्हें बीजामृत के घोल से उपचारित करें।' },
                        { title: 'रोपण', details: 'उपचारित प्रकंदों को उठी हुई क्यारियों पर लगाएं।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'भारी पलवार', details: 'हल्दी के लिए पलवार आवश्यक है। रोपण के तुरंत बाद और 50-60 दिनों के बाद हरी पत्तियों या पुआल की एक मोटी परत लगाएं।' },
                        { title: 'जीवामृत', details: 'हर 20-25 दिनों में जीवामृत डालें।' },
                        { title: 'रोग प्रबंधन', details: 'प्रकंद सड़न के लिए, उत्कृष्ट जल निकासी सुनिश्चित करें। पत्ती धब्बा रोगों के लिए खट्टे छाछ का छिड़काव करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: '7-9 महीनों में जब पत्तियां और तना पीले हो जाएं और सूख जाएं तब कटाई करें।' },
                        { title: 'विधि', details: 'प्रकंदों को सावधानी से खोदें, उन्हें साफ करें, और मातृ प्रकंदों को उंगलियों से अलग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'chilli',
            name: 'मिर्च',
            teluguName: 'Chilli',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: नर्सरी और रोपाई',
                    steps: [
                        { title: 'नर्सरी', details: 'बीजों को बीजामृत से उपचारित करें और उठी हुई नर्सरी क्यारियों में बोएं।' },
                        { title: 'रोपाई', details: '35-40 दिन पुराने पौधों को मुख्य खेत में रोपित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास और फलन',
                    steps: [
                        { title: 'जीवामृत', details: 'हर 15 दिनों में जीवामृत डालें।' },
                        { title: 'पलवार', details: 'नमी बनाए रखने और खरपतवारों को नियंत्रित करने के लिए क्यारियों पर पलवार करें।' },
                        { title: 'कीट प्रबंधन', details: 'थ्रिप्स और मकड़ियों के लिए, नीमास्त्रम का छिड़काव करें। फल छेदक के लिए, ब्रह्मास्त्रम का उपयोग करें। फंगल रोगों के लिए, खट्टे छाछ का छिड़काव करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'हरी मिर्च के लिए कटाई की जा सकती है या पकने और लाल होने के लिए छोड़ा जा सकता है।' },
                        { title: 'विधि', details: 'मिर्च को हाथ से चुनें। कई चुनाई की आवश्यकता होती है।' },
                    ]
                }
            ]
        },
        {
            id: 'peppers',
            name: 'शिमला मिर्च',
            teluguName: 'Peppers (Capsicum)',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: नर्सरी और रोपाई',
                    steps: [
                        { title: 'नर्सरी', details: 'बेहतर पौध स्वास्थ्य के लिए बीजामृत-उपचारित बीजों को प्रो-ट्रे में बोएं।' },
                        { title: 'रोपाई', details: '30-35 दिन पुराने पौधों को अच्छी तरह से तैयार क्यारियों में रोपित करें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'जीवामृत और पलवार', details: 'साप्ताहिक रूप से तरल जीवामृत प्रदान करें और एक मोटी पलवार परत बनाए रखें।' },
                        { title: 'कीट प्रबंधन', details: 'एफिड्स को नीमास्त्रम से नियंत्रित करें। फल छेदक को ब्रह्मास्त्रम से प्रबंधित करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब फल विपणन योग्य आकार तक पहुंच जाएं और उनकी त्वचा दृढ़, चमकदार हो, तब कटाई करें।' },
                        { title: 'विधि', details: 'एक तेज चाकू का उपयोग करके मिर्च को पौधे से काटें, एक छोटा डंठल जुड़ा हुआ छोड़ दें।' },
                    ]
                }
            ]
        },
        {
            id: 'papaya',
            name: 'पपीता',
            teluguName: 'Papaya',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: रोपण',
                    steps: [
                        { title: 'गड्ढे की तैयारी', details: 'गड्ढे खोदें और उन्हें अच्छी मात्रा में घनजीवामृत के साथ मिली ऊपरी मिट्टी से भरें।' },
                        { title: 'रोपण', details: 'स्वस्थ पौधे लगाएं। सुनिश्चित करें कि खेत में उत्कृष्ट जल निकासी हो क्योंकि पपीता जलभराव के प्रति संवेदनशील है।' },
                    ]
                },
                {
                    title: 'चरण 2: बाग प्रबंधन',
                    steps: [
                        { title: 'जीवामृत', details: 'हर महीने पौधे के थाले में जीवामृत डालें।' },
                        { title: 'कीट प्रबंधन', details: 'रिंग स्पॉट वायरस के लिए, नीमास्त्रम से एफिड वैक्टर को नियंत्रित करें। जड़ सड़न के लिए, हर कीमत पर पानी के ठहराव से बचें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब फल पूरी तरह से विकसित हो जाएं और फूल के सिरे पर हल्का पीला रंग दिखाने लगें, तब कटाई करें।' },
                        { title: 'विधि', details: 'फल को धीरे से घुमाएं या कटाई के लिए एक तेज चाकू का उपयोग करें।' },
                    ]
                }
            ]
        },
        {
            id: 'banana',
            name: 'केला',
            teluguName: 'Banana',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: रोपण',
                    steps: [
                        { title: 'सकर उपचार', details: 'स्वस्थ तलवार सकर चुनें और उन्हें बीजामृत के घोल में डुबोकर उपचारित करें।' },
                        { title: 'गड्ढे की तैयारी', details: 'गड्ढे तैयार करें और ऊपरी मिट्टी और घनजीवामृत से भरें।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास प्रबंधन',
                    steps: [
                        { title: 'पोषण और पलवार', details: 'केला एक भारी फीडर है। हर 15 दिनों में जीवामृत डालें। सूखी केले की पत्तियों और अन्य जैविक पदार्थों से भारी पलवार करें।' },
                        { title: 'डी-सकरिंग', details: 'अतिरिक्त सकर्स को समय-समय पर हटा दें, केवल एक अनुयायी सकर को बनाए रखें।' },
                        { title: 'कीट प्रबंधन', details: 'प्रकंद घुन के लिए, स्वस्थ रोपण सामग्री का उपयोग करें। उकठा रोगों के लिए, सुनिश्चित करें कि मिट्टी रोगाणुओं से समृद्ध है।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब फल मोटे हो जाएं, और लकीरें कोणीय से गोल हो जाएं, तब गुच्छे की कटाई करें।' },
                        { title: 'विधि', details: 'संभालने के लिए एक लंबा डंठल छोड़कर, पौधे से गुच्छा काटें।' },
                    ]
                }
            ]
        },
        {
            id: 'lemon',
            name: 'नींबू',
            teluguName: 'Lemon',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: रोपण और प्रारंभिक देखभाल',
                    steps: [
                        { title: 'रोपण', details: 'घनजीवामृत के साथ अच्छी तरह से तैयार गड्ढों में स्वस्थ पौधे लगाएं।' },
                        { title: 'युवा पौधे की देखभाल', details: 'नियमित जीवामृत प्रदान करें और कीटों और रोगों से बचाएं।' },
                    ]
                },
                {
                    title: 'चरण 2: बाग प्रबंधन',
                    steps: [
                        { title: 'पोषण', details: 'साल में एक बार पेड़ के थाले में घनजीवामृत और हर महीने तरल जीवामृत डालें।' },
                        { title: 'छंटाई', details: 'कटाई के बाद मृत और रोगग्रस्त शाखाओं की छंटाई करें।' },
                        { title: 'कीट प्रबंधन', details: 'सिट्रस कैंकर के लिए, खट्टे छाछ का छिड़काव करें। पत्ती सुरंगक के लिए, नीमास्त्रम का छिड़काव करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब फल वांछित आकार तक पहुंच जाएं और गहरे हरे से हल्के हरे या पीले रंग में बदल जाएं, तब तोड़ें।' },
                        { title: 'विधि', details: 'फल को तने से घुमाकर हाथ से कटाई करें।' },
                    ]
                }
            ]
        },
        {
            id: 'mango',
            name: 'आम',
            teluguName: 'Mango',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: रोपण और स्थापना',
                    steps: [
                        { title: 'रोपण', details: 'घनजीवामृत के साथ तैयार बड़े गड्ढों में स्वस्थ ग्राफ्ट लगाएं।' },
                        { title: 'अंतर-फसल', details: 'शुरुआती वर्षों में, मिट्टी को समृद्ध करने के लिए दालों जैसी अंतर-फसलें उगाएं।' },
                    ]
                },
                {
                    title: 'चरण 2: बाग प्रबंधन',
                    steps: [
                        { title: 'पोषण', details: 'पेड़ के थाले में जीवामृत और घनजीवामृत डालें, खासकर फूल आने से पहले।' },
                        { title: 'कीट प्रबंधन', details: 'हॉपर्स को प्रबंधित करने के लिए, फूल खुलने से पहले नीमास्त्रम का छिड़काव करें। फल मक्खी के नुकसान को कम करने के लिए फल मक्खी जाल का उपयोग करें।' },
                    ]
                },
                {
                    title: 'चरण 3: कटाई',
                    steps: [
                        { title: 'समय', details: 'जब फल शारीरिक रूप से परिपक्व हो जाएं (तने के पास "कंधा" चपटा हो जाए) तब कटाई करें।' },
                        { title: 'विधि', details: 'एक लंबे पोल हार्वेस्टर के साथ कटाई करें, फल से एक छोटा डंठल जुड़ा हुआ छोड़ दें।' },
                    ]
                }
            ]
        },
        {
            id: 'leafy-vegetables',
            name: 'पत्तेदार सब्जियां',
            teluguName: 'Leafy Vegetables',
            icon: LeafIcon as ComponentType<{ className?: string }>,
            phases: [
                {
                    title: 'चरण 1: बुवाई',
                    steps: [
                        { title: 'क्यारी की तैयारी', details: 'उठी हुई क्यारियां तैयार करें और घनजीवामृत से समृद्ध करें।' },
                        { title: 'बीजोपचार', details: 'बीजों को बीजामृत से उपचारित करें और उन्हें सीधे क्यारियों में बोएं।' },
                    ]
                },
                {
                    title: 'चरण 2: विकास और कटाई',
                    steps: [
                        { title: 'जीवामृत', details: 'तेजी से विकास के लिए हर 10 दिनों में पतला तरल जीवामृत का छिड़काव करें।' },
                        { title: 'कीट प्रबंधन', details: 'पत्ती खाने वाले कैटरपिलर को नीमास्त्रम से प्रबंधित करें।' },
                        { title: 'कटाई', details: 'पत्तियों को काटकर कटाई करें। कई किस्में कई कटाई की अनुमति देती हैं।' },
            ]
        }
    ]
},
{
    id: 'pmds',
    name: 'पीएमडीएस',
    teluguName: 'Pre Monsoon Dry Sowing',
    icon: LeafIcon as ComponentType<{ className?: string }>,
    phases: [
        {
            title: 'चरण 1: भूमि की तैयारी और बुवाई (गर्मी)',
            steps: [
                { title: 'गहरी जुताई', details: 'गर्मियों के दौरान भूमि की गहरी जुताई करें ताकि कीट और खरपतवार के बीज धूप में आ जाएं।' },
                { title: 'घनजीवामृत', details: 'अंतिम जुताई के दौरान प्रति एकड़ 400-500 किलोग्राम घनजीवामृत डालें।' },
                { title: 'बीज मिश्रण (नवधान्य)', details: 'जैव विविधता के लिए 9 प्रकार के बीजों (अनाज, फलियां, तिलहन) का मिश्रण तैयार करें। यह पीएमडीएस का मूल है।' },
                { title: 'बीजामृत उपचार', details: 'बुवाई से पहले पूरे बीज मिश्रण को बीजामृत से उपचारित करें।' },
                { title: 'सूखी बुवाई', details: 'पहली मानसूनी बारिश आने से पहले उपचारित बीजों को सूखी मिट्टी में बोएं।' }
            ]
        },
        {
            title: 'चरण 2: अंकुरण और प्रबंधन',
            steps: [
                { title: 'अंकुरण', details: 'पहली मानसूनी बारिश के साथ बीज स्वाभाविक रूप से अंकुरित होंगे।' },
                { title: 'जीवामृत अनुप्रयोग', details: 'अंकुरण के 20-25 दिनों के बाद वर्षा जल के साथ या छिड़काव के माध्यम से प्रति एकड़ 200 लीटर जीवामृत डालें।' },
                { title: 'वाफसा', details: 'गहरी जुताई से कार्बनिक पदार्थों से भरपूर मिट्टी, अच्छे वाफसा (वातन) को बनाए रखती है, जो जड़ विकास के लिए महत्वपूर्ण है।' }
            ]
        },
        {
            title: 'चरण 3: लाभ और कटाई',
            steps: [
                { title: 'खरपतवार दमन', details: 'नवधान्य मिश्रण से घने फसल का आवरण स्वाभाविक रूप से खरपतवारों को दबा देता है।' },
                { title: 'कीट प्रबंधन', details: 'जैव विविधता कीटों को भ्रमित करती है, जिससे मुख्य फसल पर बड़े संक्रमण की संभावना कम हो जाती है।' },
                { title: 'कटाई', details: 'पहले कम अवधि की अंतर-फसलों (जैसे दालों) की कटाई करें। मुख्य फसल (जैसे अरहर) बढ़ती रहती है और मौसम के अंत में काटी जाती है।' },
                { title: 'मृदा उर्वरता', details: 'कटाई के बाद, फसल अवशेषों को खेत पर पलवार के रूप में छोड़ दिया जाता है, जिससे अगले मौसम के लिए मिट्टी में कार्बन और उर्वरता का निर्माण होता है।' }
            ]
        }
    ]
}
    ]
};

export { cropDataContent };

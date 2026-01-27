
import { BugAntIcon, BeakerIcon, UserGroupIcon, GlobeAltIcon } from '../components/icons';
import type { InfoCardData } from '../types';

type Language = 'en' | 'te' | 'hi';

type PestSolutionsData = {
    [key in Language]: InfoCardData[];
}

const pestSolutionsData: PestSolutionsData = {
    en: [
        {
            icon: GlobeAltIcon,
            title: "Cultural & Mechanical Methods",
            mainText: "These are preventive measures that create an unfavorable environment for pests.",
            points: [
                "Trap Crops: Plant susceptible crops like marigold (for nematodes) or castor (for Spodoptera) on borders to attract pests away from the main crop.",
                "Pheromone Traps: Use species-specific traps to monitor and catch male moths (e.g., for bollworms, fruit borers). Use 8-10 per acre.",
                "Light Traps: Set up light traps to attract and kill nocturnal insects.",
                "Bird Perches: Install T-shaped perches (10-15 per acre) to encourage birds, which are natural predators of many pests.",
                "Sticky Traps: Use yellow and blue sticky traps to catch sucking pests like whiteflies, aphids, and thrips."
            ]
        },
        {
            icon: UserGroupIcon,
            title: "Biological Control (Farmer's Friends)",
            mainText: "Protect and encourage a healthy population of beneficial insects that prey on or parasitize pests.",
            points: [
                "Avoid chemical pesticides, which kill beneficial insects along with pests.",
                "Grow a diversity of flowering plants (polyculture) to provide nectar and shelter for predators like ladybugs, spiders, and dragonflies.",
                "Jeevamrutham and healthy soil ecosystems naturally boost the populations of these 'farmer's friends'.",
                "Identify and conserve common predators and parasitoids in your field."
            ]
        },
        {
            icon: BeakerIcon,
            title: "Using Natural Preparations",
            mainText: "Use homemade botanical extracts as repellents and controllers. The goal is to manage pests, not eliminate them entirely.",
            points: [
                "Preventive Sprays: Regularly spray milder preparations like Neemastram to repel pests before they attack.",
                "Curative Sprays: Use stronger concoctions like Brahmastram or Agniastram only when pest populations cross a threshold.",
                "For fungal diseases, sprays like Sour Buttermilk solution are effective.",
                "Always spray during morning or evening hours for maximum effectiveness and to avoid harming pollinators."
            ]
        }
    ],
    te: [
        {
            icon: GlobeAltIcon,
            title: "యాజమాన్య & యాంత్రిక పద్ధతులు",
            mainText: "ఇవి పురుగులకు ప్రతికూల వాతావరణాన్ని సృష్టించే నివారణ చర్యలు.",
            points: [
                "ఎర పంటలు: ప్రధాన పంట నుండి పురుగులను దూరం చేయడానికి, సరిహద్దులలో బంతి (నెమటోడ్ల కోసం) లేదా ఆముదం (స్పోడోప్టెరా కోసం) వంటి పంటలను నాటండి.",
                "లింగాకర్షక బుట్టలు: మగ పురుగులను (ఉదా. కాయ తొలిచే పురుగులు, పండు తొలిచే పురుగులు) పర్యవేక్షించడానికి మరియు పట్టుకోవడానికి జాతి-నిర్దిష్ట బుట్టలను వాడండి. ఎకరానికి 8-10 వాడండి.",
                "కాంతి ఎరలు: రాత్రిపూట కీటకాలను ఆకర్షించి చంపడానికి కాంతి ఎరలను ఏర్పాటు చేయండి.",
                "పక్షి స్థావరాలు: అనేక పురుగుల సహజ శత్రువులైన పక్షులను ప్రోత్సహించడానికి T-ఆకారపు స్థావరాలను (ఎకరానికి 10-15) ఏర్పాటు చేయండి.",
                "జిగురు అట్టలు: తెల్లదోమ, అఫిడ్స్, మరియు తామర పురుగుల వంటి రసం పీల్చే పురుగులను పట్టుకోవడానికి పసుపు మరియు నీలం రంగు జిగురు అట్టలను వాడండి."
            ]
        },
        {
            icon: UserGroupIcon,
            title: "జీవ నియంత్రణ (రైతు మిత్రులు)",
            mainText: "పురుగులను వేటాడే లేదా పరాన్నజీవులుగా మార్చే ప్రయోజనకరమైన కీటకాల ఆరోగ్యకరమైన జనాభాను రక్షించండి మరియు ప్రోత్సహించండి.",
            points: [
                "పురుగులతో పాటు ప్రయోజనకరమైన కీటకాలను చంపే రసాయన పురుగుమందులను నివారించండి.",
                "లేడీబగ్స్, సాలెపురుగులు, మరియు తూనీగల వంటి వేటగాళ్లకు మకరందం మరియు ఆశ్రయం అందించడానికి వివిధ రకాల పూల మొక్కలను (బహుళపంట) పెంచండి.",
                "జీవామృతం మరియు ఆరోగ్యకరమైన నేల పర్యావరణ వ్యవస్థలు ఈ 'రైతు మిత్రుల' జనాభాను సహజంగా పెంచుతాయి.",
                "మీ పొలంలోని సాధారణ వేటగాళ్లు మరియు పరాన్నజీవులను గుర్తించి సంరక్షించండి."
            ]
        },
        {
            icon: BeakerIcon,
            title: "సహజ ఉత్పాదకాల వాడకం",
            mainText: "ఇంట్లో తయారుచేసిన వృక్ష కషాయాలను వికర్షకాలుగా మరియు నియంత్రకాలుగా వాడండి. లక్ష్యం పురుగులను నిర్వహించడం, పూర్తిగా నిర్మూలించడం కాదు.",
            points: [
                "నివారణ పిచికారీలు: పురుగులు దాడి చేయడానికి ముందే వాటిని వికర్షించడానికి నీమాస్త్రం వంటి తేలికపాటి కషాయాలను క్రమం తప్పకుండా పిచికారీ చేయండి.",
                "నియంత్రణ పిచికారీలు: పురుగుల జనాభా ఒక స్థాయిని దాటినప్పుడు మాత్రమే బ్రహ్మాస్త్రం లేదా అగ్నిఅస్త్రం వంటి బలమైన కషాయాలను వాడండి.",
                "ఫంగల్ వ్యాధుల కోసం, పుల్లటి మజ్జిగ ద్రావణం వంటివి ప్రభావవంతంగా ఉంటాయి.",
                "గరిష్ట ప్రభావం కోసం మరియు పరాగసంపర్క కీటకాలకు హాని కలగకుండా ఉండటానికి ఎల్లప్పుడూ ఉదయం లేదా సాయంత్రం వేళల్లో పిచికారీ చేయండి."
            ]
        }
    ],
    hi: [
        {
            icon: GlobeAltIcon,
            title: "सांस्कृतिक और यांत्रिक तरीके",
            mainText: "ये निवारक उपाय हैं जो कीटों के लिए एक प्रतिकूल वातावरण बनाते हैं।",
            points: [
                "ट्रैप फसलें: मुख्य फसल से कीटों को दूर आकर्षित करने के लिए सीमाओं पर गेंदा (नेमाटोड के लिए) या अरंडी (स्पोडोप्टेरा के लिए) जैसी फसलें लगाएं।",
                "फेरोमोन ट्रैप: नर पतंगों (जैसे कि सुंडी, फल छेदक) की निगरानी और पकड़ने के लिए प्रजाति-विशिष्ट ट्रैप का उपयोग करें। प्रति एकड़ 8-10 का प्रयोग करें।",
                "लाइट ट्रैप: रात के कीड़ों को आकर्षित करने और मारने के लिए लाइट ट्रैप स्थापित करें।",
                "पक्षी बसेरा: पक्षियों को प्रोत्साहित करने के लिए टी-आकार के बसेरा (10-15 प्रति एकड़) स्थापित करें, जो कई कीटों के प्राकृतिक शिकारी हैं।",
                "चिपचिपे ट्रैप: सफेद मक्खी, एफिड्स और थ्रिप्स जैसे चूसने वाले कीटों को पकड़ने के लिए पीले और नीले चिपचिपे ट्रैप का उपयोग करें।"
            ]
        },
        {
            icon: UserGroupIcon,
            title: "जैविक नियंत्रण (किसान के मित्र)",
            mainText: "हानिकारक कीटों का शिकार करने वाले या उन पर परजीवी बनने वाले लाभकारी कीड़ों की एक स्वस्थ आबादी को सुरक्षित रखें और प्रोत्साहित करें।",
            points: [
                "रासायनिक कीटनाशकों से बचें, जो कीटों के साथ-साथ लाभकारी कीड़ों को भी मारते हैं।",
                "लेडीबग, मकड़ी और ड्रैगनफ्लाई जैसे शिकारियों को अमृत और आश्रय प्रदान करने के लिए विभिन्न प्रकार के फूलों के पौधे (बहुसंस्कृति) उगाएं।",
                "जीवामृत और स्वस्थ मिट्टी पारिस्थितिकी तंत्र स्वाभाविक रूप से इन 'किसान के दोस्तों' की आबादी को बढ़ाते हैं।",
                "अपने खेत में आम शिकारियों और परजीवियों को पहचानें और उनका संरक्षण करें।"
            ]
        },
        {
            icon: BeakerIcon,
            title: "प्राकृतिक तैयारियों का उपयोग",
            mainText: "घर पर बने वानस्पतिक अर्क का उपयोग विकर्षक और नियंत्रक के रूप में करें। लक्ष्य कीटों का प्रबंधन करना है, उन्हें पूरी तरह से खत्म करना नहीं।",
            points: [
                "निवारक स्प्रे: कीटों के हमला करने से पहले उन्हें भगाने के लिए नियमित रूप से नीमास्त्रम जैसी हल्की तैयारियों का छिड़काव करें।",
                "उपचारात्मक स्प्रे: जब कीटों की आबादी एक सीमा पार कर जाए तभी ब्रह्मास्त्रम या अग्निअस्त्रम जैसे मजबूत मिश्रणों का उपयोग करें।",
                "फंगल रोगों के लिए, खट्टे छाछ के घोल जैसे स्प्रे प्रभावी होते हैं।",
                "अधिकतम प्रभावशीलता के लिए और परागणकों को नुकसान पहुँचाने से बचने के लिए हमेशा सुबह या शाम के समय छिड़काव करें।"
            ]
        }
    ]
};

export { pestSolutionsData };

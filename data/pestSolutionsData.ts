
import { BugAntIcon, BeakerIcon } from '../components/icons';
import type { InfoCardData } from '../types';

type Language = 'en' | 'te' | 'hi';

type PestSolutionsData = {
    [key in Language]: InfoCardData[];
}

const pestSolutionsData: PestSolutionsData = {
    en: [
        {
            icon: BugAntIcon,
            title: "Sucking Pests (Aphids, Jassids)",
            mainText: "These pests suck the sap from leaves and stems, weakening the plant. Early detection is key.",
            points: [
                "Solution: Spray Neemastram (5 litres in 100 litres of water).",
                "For severe infestation, use Agniastram.",
                "Encourage beneficial insects like ladybugs by planting marigolds.",
                "Ensure proper Waaphasa (soil aeration) as healthy plants are less susceptible."
            ]
        },
        {
            icon: BeakerIcon,
            title: "Neemastram Preparation",
            mainText: "A powerful, broad-spectrum pest repellent that is effective against a wide range of common pests.",
            points: [
                "Ingredients: 5 kg neem leaves or 5 kg neem seed powder, 5 litres cow urine, 2 kg cow dung, 100 litres water.",
                "Method: Mix all ingredients in a large drum, stir well and let it ferment for 48 hours.",
                "Application: Filter the solution and spray on the crops during morning or evening hours.",
                "Effective for 30 days."
            ]
        }
    ],
    te: [
        {
            icon: BugAntIcon,
            title: "రసం పీల్చే పురుగులు (అఫిడ్స్, జాసిడ్స్)",
            mainText: "ఈ పురుగులు ఆకులు మరియు కాండాల నుండి రసాన్ని పీల్చి, మొక్కను బలహీనపరుస్తాయి. ముందుగా గుర్తించడం ముఖ్యం.",
            points: [
                "పరిష్కారం: నీమాస్త్రం (100 లీటర్ల నీటిలో 5 లీటర్లు) పిచికారీ చేయండి.",
                "తీవ్రమైన ముట్టడికి, అగ్నిఅస్త్రం ఉపయోగించండి.",
                "బంతి పువ్వులను నాటడం ద్వారా లేడీబగ్స్ వంటి ప్రయోజనకరమైన కీటకాలను ప్రోత్సహించండి.",
                "ఆరోగ్యకరమైన మొక్కలు తక్కువగా ప్రభావితమవుతాయి కాబట్టి సరైన వాఫస (నేల గాలి ప్రసరణ) ఉండేలా చూసుకోండి."
            ]
        },
        {
            icon: BeakerIcon,
            title: "నీమాస్త్రం తయారీ",
            mainText: "అనేక రకాల సాధారణ పురుగులపై ప్రభావవంతంగా పనిచేసే శక్తివంతమైన, విస్తృత-శ్రేణి పురుగుల వికర్షకం.",
            points: [
                "పదార్థాలు: 5 కిలోల వేప ఆకులు లేదా 5 కిలోల వేప గింజల పొడి, 5 లీటర్ల ఆవు మూత్రం, 2 కిలోల ఆవు పేడ, 100 లీటర్ల నీరు.",
                "విధానం: అన్ని పదార్థాలను ఒక పెద్ద డ్రమ్ములో కలపండి, బాగా కలిపి 48 గంటలు పులియబెట్టండి.",
                "వాడకం: ద్రావణాన్ని వడపోసి ఉదయం లేదా సాయంత్రం వేళల్లో పంటలపై పిచికారీ చేయండి.",
                "30 రోజుల వరకు ప్రభావవంతంగా ఉంటుంది."
            ]
        }
    ],
    hi: [
        {
            icon: BugAntIcon,
            title: "रस चूसने वाले कीट (एफिड्स, जैसिड्स)",
            mainText: "ये कीट पत्तियों और तनों से रस चूसते हैं, जिससे पौधा कमजोर हो जाता है। जल्दी पता लगाना महत्वपूर्ण है।",
            points: [
                "समाधान: नीमास्त्रम (100 लीटर पानी में 5 लीटर) का छिड़काव करें।",
                "गंभीर संक्रमण के लिए, अग्नियास्त्रम का उपयोग करें।",
                "गेंदे के फूल लगाकर लेडीबग जैसे लाभकारी कीड़ों को प्रोत्साहित करें।",
                "उचित वाफसा (मिट्टी का वातन) सुनिश्चित करें क्योंकि स्वस्थ पौधे कम संवेदनशील होते हैं।"
            ]
        }
    ]
};

export { pestSolutionsData };

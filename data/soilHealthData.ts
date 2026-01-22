
import { DropletIcon, SparklesIcon, GlobeAltIcon } from '../components/icons';
import type { InfoCardData } from '../types';

type Language = 'en' | 'te' | 'hi';

type SoilHealthData = {
    [key in Language]: InfoCardData[];
}

const soilHealthData: SoilHealthData = {
    en: [
        {
            icon: DropletIcon,
            title: "Waaphasa (Soil Aeration)",
            mainText: "Waaphasa is the condition where the soil has a perfect balance of 50% air and 50% water vapor, creating the ideal environment for roots and microbes.",
            points: [
                "It is not about the quantity of water, but the presence of moisture.",
                "Achieved by mulching and applying Jeevamrutham, not by flood irrigation.",
                "Healthy Waaphasa reduces water requirement by up to 90%.",
                "It allows roots to breathe and access nutrients efficiently."
            ]
        },
        {
            icon: SparklesIcon,
            title: "The Role of Microbes",
            mainText: "Soil is a living entity teeming with billions of microbes. These organisms are the true workers of the farm, making nutrients available to plants.",
            points: [
                "Jeevamrutham acts as a microbial culture to inoculate the soil.",
                "Chemical fertilizers and pesticides destroy this vital microbial life.",
                "Microbes decompose organic matter (mulch) into humus.",
                "A healthy microbial population protects plants from diseases."
            ]
        },
        {
            icon: GlobeAltIcon,
            title: "Building Organic Matter (Humus)",
            mainText: "Humus is the dark, organic material in soil that is rich in carbon. It is the key to soil fertility, structure, and water retention.",
            points: [
                "Mulching (Acchadana) is the primary way to add organic matter.",
                "Humus acts like a sponge, holding water and nutrients.",
                "It improves soil structure, preventing erosion and compaction.",
                "Tilling the soil destroys humus and releases carbon into the atmosphere."
            ]
        }
    ],
    te: [
        {
            icon: DropletIcon,
            title: "వాఫస (నేల గాలి ప్రసరణ)",
            mainText: "వాఫస అంటే నేలలో 50% గాలి మరియు 50% నీటి ఆవిరి యొక్క సరైన సమతుల్యం ఉండటం, ఇది వేర్లు మరియు సూక్ష్మజీవులకు ఆదర్శవంతమైన వాతావరణాన్ని సృష్టిస్తుంది.",
            points: [
                "ఇది నీటి పరిమాణం గురించి కాదు, తేమ ఉండటం గురించి.",
                "ముంపు నీటిపారుదల ద్వారా కాకుండా, ఆచ్ఛాదన మరియు జీవామృతం వేయడం ద్వారా సాధించబడుతుంది.",
                "ఆరోగ్యకరమైన వాఫస నీటి అవసరాన్ని 90% వరకు తగ్గిస్తుంది.",
                "ఇది వేర్లు శ్వాసించడానికి మరియు పోషకాలను సమర్థవంతంగా గ్రహించడానికి అనుమతిస్తుంది."
            ]
        },
        {
            icon: SparklesIcon,
            title: "సూక్ష్మజీవుల పాత్ర",
            mainText: "నేల అనేది బిలియన్ల కొద్దీ సూక్ష్మజీవులతో నిండిన ఒక జీవరాశి. ఈ జీవులు పొలం యొక్క నిజమైన కార్మికులు, మొక్కలకు పోషకాలను అందుబాటులోకి తెస్తాయి.",
            points: [
                "జీవామృతం నేలను టీకా చేయడానికి ఒక సూక్ష్మజీవుల కల్చర్‌గా పనిచేస్తుంది.",
                "రసాయన ఎరువులు మరియు పురుగుమందులు ఈ కీలకమైన సూక్ష్మజీవుల జీవితాన్ని నాశనం చేస్తాయి.",
                "సూక్ష్మజీవులు సేంద్రీయ పదార్థాన్ని (ఆచ్ఛాదన) హ్యూమస్‌గా విచ్ఛిన్నం చేస్తాయి.",
                "ఆరోగ్యకరమైన సూక్ష్మజీవుల జనాభా మొక్కలను వ్యాధుల నుండి రక్షిస్తుంది."
            ]
        },
        {
            icon: GlobeAltIcon,
            title: "సేంద్రీయ పదార్థం (హ్యూమస్) నిర్మించడం",
            mainText: "హ్యూమస్ అనేది నేలలోని ముదురు, సేంద్రీయ పదార్థం, ఇది కార్బన్‌తో సమృద్ధిగా ఉంటుంది. ఇది నేల సారం, నిర్మాణం మరియు నీటి నిలుపుదలకు కీలకం.",
            points: [
                "ఆచ్ఛాదన సేంద్రీయ పదార్థాన్ని జోడించడానికి ప్రాథమిక మార్గం.",
                "హ్యూమస్ ఒక స్పాంజ్ లాగా పనిచేస్తుంది, నీరు మరియు పోషకాలను పట్టి ఉంచుతుంది.",
                "ఇది నేల నిర్మాణాన్ని మెరుగుపరుస్తుంది, కోత మరియు గట్టిపడటాన్ని నివారిస్తుంది.",
                "నేలను దున్నడం హ్యూమస్‌ను నాశనం చేస్తుంది మరియు కార్బన్‌ను వాతావరణంలోకి విడుదల చేస్తుంది."
            ]
        }
    ],
    hi: [
        {
            icon: DropletIcon,
            title: "वाफसा (मृदा वातन)",
            mainText: "वाफसा वह स्थिति है जहां मिट्टी में 50% हवा और 50% जल वाष्प का सही संतुलन होता है, जो जड़ों और रोगाणुओं के लिए आदर्श वातावरण बनाता है।",
            points: [
                "यह पानी की मात्रा के बारे में नहीं, बल्कि नमी की उपस्थिति के बारे में है।",
                "यह बाढ़ सिंचाई से नहीं, बल्कि पलवार और जीवामृत लगाने से प्राप्त होता है।",
                "स्वस्थ वाफसा पानी की आवश्यकता को 90% तक कम कर देता है।",
                "यह जड़ों को सांस लेने और पोषक तत्वों को कुशलता से प्राप्त करने की अनुमति देता है।"
            ]
        },
        {
            icon: SparklesIcon,
            title: "रोगाणुओं की भूमिका",
            mainText: "मिट्टी एक जीवित इकाई है जो अरबों रोगाणुओं से भरी है। ये जीव खेत के असली कार्यकर्ता हैं, जो पौधों को पोषक तत्व उपलब्ध कराते हैं।",
            points: [
                "जीवामृत मिट्टी को टीका लगाने के लिए एक माइक्रोबियल कल्चर के रूप में कार्य करता है।",
                "रासायनिक उर्वरक और कीटनाशक इस महत्वपूर्ण माइक्रोबियल जीवन को नष्ट कर देते हैं।",
                "रोगाणु कार्बनिक पदार्थ (पलवार) को ह्यूमस में विघटित करते हैं।",
                "एक स्वस्थ माइक्रोबियल आबादी पौधों को बीमारियों से बचाती है।"
            ]
        },
        {
            icon: GlobeAltIcon,
            title: "कार्बनिक पदार्थ (ह्यूमस) का निर्माण",
            mainText: "ह्यूमस मिट्टी में गहरा, कार्बनिक पदार्थ है जो कार्बन से भरपूर होता है। यह मिट्टी की उर्वरता, संरचना और जल प्रतिधारण की कुंजी है।",
            points: [
                "पलवार (आच्छादन) कार्बनिक पदार्थ जोड़ने का प्राथमिक तरीका है।",
                "ह्यूमस एक स्पंज की तरह काम करता है, जो पानी और पोषक तत्वों को धारण करता है।",
                "यह मिट्टी की संरचना में सुधार करता है, कटाव और संघनन को रोकता है।",
                "मिट्टी की जुताई ह्यूमस को नष्ट कर देती है और कार्बन को वायुमंडल में छोड़ती है।"
            ]
        }
    ]
};

export { soilHealthData };

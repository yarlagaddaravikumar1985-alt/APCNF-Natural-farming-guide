
import type { LearnItem } from '../types';
import { SeedlingIcon, SunIcon, DropletIcon, SparklesIcon, UserGroupIcon, CurrencyRupeeIcon } from '../components/icons';
import { ComponentType } from 'react';

type Language = 'en' | 'te' | 'hi';

type PillarData = {
    [key in Language]: LearnItem[]
}

const pillarsData: PillarData = {
    en: [
        {
            name: 'Beejamrutham',
            teluguName: 'బీజామృతం',
            description: 'A treatment for seeds, tubers, and seedlings to protect them from soil and seed-borne diseases.',
            icon: SeedlingIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'Jeevamrutham',
            teluguName: 'జీవామృతం',
            description: 'A microbial culture that provides nutrients, promotes soil microbe activity, and fights pathogens.',
            icon: SparklesIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'Acchadana (Mulching)',
            teluguName: 'ఆచ్ఛాదన',
            description: 'Covering the soil with crops or crop residues to conserve moisture, improve soil health, and suppress weeds.',
            icon: SunIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'Waaphasa (Soil Aeration)',
            teluguName: 'వాఫస',
            description: 'Maintaining a balance of air and water molecules in the soil to create the perfect microclimate for root growth.',
            icon: DropletIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'Biodiversity (Polyculture)',
            teluguName: 'జీవవైవిధ్యం',
            description: 'Growing multiple crops together in the same space. This mimics natural ecosystems, improves soil health, and provides insurance against the failure of a single crop.',
            icon: UserGroupIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'Economic Benefits',
            teluguName: 'ఆర్థిక ప్రయోజనాలు',
            description: 'Natural farming drastically reduces input costs by eliminating the need for chemical fertilizers and pesticides, leading to higher net income and debt-free farming.',
            icon: CurrencyRupeeIcon as ComponentType<{ className?: string }>,
        },
    ],
    te: [
        {
            name: 'బీజామృతం',
            teluguName: 'Beejamrutham',
            description: 'విత్తనాలు, దుంపలు మరియు మొలకలను నేల మరియు విత్తన ద్వారా సంక్రమించే వ్యాధుల నుండి రక్షించడానికి ఒక చికిత్స.',
            icon: SeedlingIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'జీవామృతం',
            teluguName: 'Jeevamrutham',
            description: 'పోషకాలను అందించే, నేల సూక్ష్మజీవుల కార్యకలాపాలను ప్రోత్సహించే మరియు వ్యాధికారకాలతో పోరాడే సూక్ష్మజీవుల కల్చర్.',
            icon: SparklesIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'ఆచ్ఛాదన (Mulching)',
            teluguName: 'Acchadana',
            description: 'తేమను నిలుపుకోవడానికి, నేల ఆరోగ్యాన్ని మెరుగుపరచడానికి మరియు కలుపు మొక్కలను అణచివేయడానికి నేలను పంటలతో లేదా పంట అవశేషాలతో కప్పడం.',
            icon: SunIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'వాఫస (Soil Aeration)',
            teluguName: 'Waaphasa',
            description: 'వేరు పెరుగుదలకు సరైన సూక్ష్మ వాతావరణాన్ని సృష్టించడానికి నేలలో గాలి మరియు నీటి అణువుల సమతుల్యతను నిర్వహించడం.',
            icon: DropletIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'జీవవైవిధ్యం (బహుళ పంటలు)',
            teluguName: 'Biodiversity',
            description: 'ఒకే స్థలంలో బహుళ పంటలను కలిపి పండించడం. ఇది సహజ పర్యావరణ వ్యవస్థలను అనుకరిస్తుంది, నేల ఆరోగ్యాన్ని మెరుగుపరుస్తుంది మరియు ఒకే పంట విఫలమైనప్పుడు నష్ట నివారణ అందిస్తుంది.',
            icon: UserGroupIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'ఆర్థిక ప్రయోజనాలు',
            teluguName: 'Economic Benefits',
            description: 'ప్రకృతి వ్యవసాయం రసాయన ఎరువులు మరియు పురుగుమందుల అవసరాన్ని తొలగించడం ద్వారా ఉత్పాదక ఖర్చులను గణనీయంగా తగ్గిస్తుంది, ఇది అధిక నికర ఆదాయానికి మరియు రుణరహిత వ్యవసాయానికి దారితీస్తుంది.',
            icon: CurrencyRupeeIcon as ComponentType<{ className?: string }>,
        },
    ],
    hi: [
        {
            name: 'बीजामृत',
            teluguName: 'Beejamrutham',
            description: 'बीज, कंद और पौधों को मिट्टी और बीज जनित रोगों से बचाने के लिए एक उपचार।',
            icon: SeedlingIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'जीवामृत',
            teluguName: 'Jeevamrutham',
            description: 'एक माइक्रोबियल कल्चर जो पोषक तत्व प्रदान करता है, मिट्टी में सूक्ष्मजीवों की गतिविधि को बढ़ावा देता है, और रोगजनकों से लड़ता है।',
            icon: SparklesIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'आच्छादन (पलवार)',
            teluguName: 'Acchadana',
            description: 'नमी बनाए रखने, मिट्टी के स्वास्थ्य में सुधार करने और खरपतवारों को दबाने के लिए मिट्टी को फसलों या फसल अवशेषों से ढकना।',
            icon: SunIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'वाफसा (मृदा वातन)',
            teluguName: 'Waaphasa',
            description: 'जड़ों के विकास के लिए सही सूक्ष्म जलवायु बनाने के लिए मिट्टी में हवा और पानी के अणुओं का संतुलन बनाए रखना।',
            icon: DropletIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'जैव विविधता (बहुफसली)',
            teluguName: 'Biodiversity',
            description: 'एक ही स्थान पर एक साथ कई फसलें उगाना। यह प्राकृतिक पारिस्थितिक तंत्र की नकल करता है, मिट्टी के स्वास्थ्य में सुधार करता है, और एक ही फसल की विफलता के खिलाफ बीमा प्रदान करता है।',
            icon: UserGroupIcon as ComponentType<{ className?: string }>,
        },
        {
            name: 'आर्थिक लाभ',
            teluguName: 'Economic Benefits',
            description: 'प्राकृतिक खेती रासायनिक उर्वरकों और कीटनाशकों की आवश्यकता को समाप्त करके इनपुट लागत को बहुत कम कर देती है, जिससे उच्च शुद्ध आय और ऋण-मुक्त खेती होती है।',
            icon: CurrencyRupeeIcon as ComponentType<{ className?: string }>,
        },
    ]
};

export { pillarsData };

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const FAQ = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const faqData: FAQItem[] = [
    {
      question: "Cela va-t-il me demander d'y consacrer beaucoup de temps chaque jour ?",
      answer: "Vous pouvez déjà vivre une amélioration impressionnante avec peu de temps et d'énergie à intégrer LIPONEXT© à votre vie. Cela dit, selon vos objectifs, il faudra y mettre du temps pour avoir les résultats les plus puissants. Certaines personnes sont sorties de problèmes de santé sérieux. C'est vous qui décidez, mais nous parions que votre enthousiasme vous portera naturellement vers plus de soin de vous-même."
    },
    {
      question: "Comment embarquer ma famille pour tenir sur la durée ?",
      answer: "Ce programme est une rééducation pour vous faire du bien, mais le cadeau inattendu, c'est que vous allez faire aussi du bien à votre famille en les régalant. De plus, sentant leur propre mieux-être, ils vont vouloir continuer, voire apprendre à leur tour. Notre conseil : n'imposez pas le changement, expliquez votre démarche pour qu'elle soit comprise comme un acte d'avoir envers eux."
    },
    {
      question: "Vais-je devoir apprendre à cuisiner et acheter du matériel ?",
      answer: "Cuisiner ? C'est vous qui voyez, car Christine est \"chef crusine*\". Si vous voulez aller loin, elle vous en donne les moyens. Ceci dit, ce n'est pas une obligation. En revanche, préparer vous-même OUI. C'est la condition pour ne plus vous empoisonner avec la nourriture industrielle. *Crusine = cuisine santé spécialisée dans le cru"
    },
    {
      question: "En combien de temps vais-je avoir des résultats sur mon niveau d'énergie ?",
      answer: "Les résultats sont rapides quand on active les leviers avec précision. Tout dépend aussi de votre point de départ. Dans tous les cas, le mieux être arrive dans les premiers jours. Imaginez ne plus ressentir les articulations rouillées au lever ou l'inconfort intestinal. C'est une affaire de jours !"
    },
    {
      question: "Et si je dérape, est-ce grave ? J'ai du mal avec la discipline.",
      answer: "Les écarts font partie du chemin comme la vie n'est pas une ligne droite parfaitement lisse. Cela dit, il faut le limiter pour ne pas ralentir trop le retour à un métabolisme vivant et pleinement actif. Les écarts ne brisent pas l'effort, mais ralentissent la sortie de l'inflammation."
    }
  ]

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Questions fréquentes
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqData.map((item, index) => (
            <motion.div
              key={index}
              className="border-b-2 border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.button
                className="w-full py-6 px-2 flex justify-between items-center text-left focus:outline-none group"
                onClick={() => toggleFAQ(index)}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors pr-4">
                  {item.question}
                </h3>
                <motion.span
                  className="text-2xl text-primary-500 flex-shrink-0"
                  animate={{ 
                    rotate: activeIndex === index ? 45 : 0,
                    scale: activeIndex === index ? 1.1 : 1
                  }}
                  transition={{ duration: 0.2 }}
                >
                  +
                </motion.span>
              </motion.button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <motion.div
                      className="pb-6 px-2"
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      exit={{ y: -10 }}
                    >
                      <p className="text-gray-600 leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
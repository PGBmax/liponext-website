import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const ApproachComparison = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const oldApproach = [
    'Contrôle et privation drastiques',
    'Fatigue et baisse de performance',
    'Difficulté à le faire accepter',
    'Effet yoyo presque inévitable'
  ]

  const newApproach = [
    'Sortie rapide de la fatigue',
    'Disparition des douleurs intestinales',
    'Retour de la bonne humeur',
    'Perte de poids durable'
  ]

  return (
    <section className="py-20 bg-white" id="approach-comparison">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Une nouvelle approche qui marche
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 font-light">
            … même après 40 ans
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Old Approach */}
          <motion.div
            className="bg-gradient-to-br from-red-500 to-red-600 text-white p-8 rounded-3xl shadow-2xl"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.02, rotateY: 2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-center">
              Les régimes à la mode
            </h3>
            <ul className="space-y-4">
              {oldApproach.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <span className="text-red-200 text-xl font-bold flex-shrink-0 mt-1">
                    ✗
                  </span>
                  <span className="text-lg leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* New Approach */}
          <motion.div
            className="bg-gradient-to-br from-teal-500 to-teal-600 text-white p-8 rounded-3xl shadow-2xl"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: -2 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-center">
              L'approche LIPONEXT©
            </h3>
            <ul className="space-y-4">
              {newApproach.map((item, index) => (
                <motion.li
                  key={index}
                  className="flex items-start space-x-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <motion.span
                    className="text-teal-200 text-xl font-bold flex-shrink-0 mt-1"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity, 
                      delay: index * 0.3 
                    }}
                  >
                    ✓
                  </motion.span>
                  <span className="text-lg leading-relaxed">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href="https://go.liponext.fr/replaywebconfmicrobiote"
            className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(231, 76, 60, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Regarder la Webconférence
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default ApproachComparison
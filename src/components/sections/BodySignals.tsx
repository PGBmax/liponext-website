import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const BodySignals = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const signals = [
    { icon: '😴', title: 'FATIGUE INEXPLIQUÉE' },
    { icon: '😔', title: 'MORAL EN BERNE' },
    { icon: '💔', title: 'LIBIDO À L\'ARRÊT' },
    { icon: '🔴', title: 'PROBLÈMES DE PEAU' },
    { icon: '🦴', title: 'ARTICULATIONS ROUILLÉES' },
    { icon: '😣', title: 'INTESTINS DOULOUREUX' },
    { icon: '🍫', title: 'COMPULSIONS ALIMENTAIRES' },
    { icon: '😠', title: 'IRRITABILITÉ INHABITUELLE' },
    { icon: '🦠', title: 'INFECTIONS À RÉPÉTITION' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  }

  return (
    <section className="py-20 bg-gray-50" id="body-signals">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Les cris du corps
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 font-light">
            pour vous prévenir qu'il est en inflammation chronique
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {signals.map((signal, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg text-center group hover:shadow-2xl transition-all duration-300"
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                rotateY: 5,
                z: 50
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="text-6xl mb-4"
                animate={{ 
                  rotateZ: [0, -5, 5, -5, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                  repeatType: "reverse"
                }}
              >
                {signal.icon}
              </motion.div>
              <motion.h3
                className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
              >
                {signal.title}
              </motion.h3>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <motion.a
            href="https://test.liponext.com/inflammatoire-fatigue-alimentation"
            className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(231, 76, 60, 0.4)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.span
              animate={{ 
                textShadow: [
                  "0 0 0px rgba(255,255,255,0)",
                  "0 0 10px rgba(255,255,255,0.5)",
                  "0 0 0px rgba(255,255,255,0)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Je teste mon niveau d'inflammation
            </motion.span>
          </motion.a>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <motion.div
        className="absolute top-20 left-10 w-20 h-20 bg-primary-100 rounded-full opacity-50"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-16 h-16 bg-teal-100 rounded-full opacity-50"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      />
    </section>
  )
}

export default BodySignals
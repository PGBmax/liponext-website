import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const Hero = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  }

  const featureItems = [
    'Le meilleur des programmes à succès enrichi et corrigé par un Professeur en sciences (basé sur la science, pas les croyances)',
    'Pas de restriction ou de punition, on garde le plaisir',
    'Spécialement conçu pour les femmes très occupées',
    'Simple, naturel et sans pilule miracle'
  ]

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-purple-800 text-white pt-20 md:pt-24">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-black/10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          ref={ref}
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            variants={itemVariants}
          >
            Retrouve ton énergie, ta silhouette et un bien être global !
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl font-light mb-8 opacity-90"
            variants={itemVariants}
          >
            Comment reprendre le pouvoir sur ton corps grâce au pouvoir de ton Microbiote
          </motion.p>

          {/* Features list */}
          <motion.div className="space-y-4 mb-12" variants={itemVariants}>
            {featureItems.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3"
                variants={itemVariants}
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <motion.span
                  className="text-teal-300 text-xl font-bold flex-shrink-0 mt-1"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  ✓
                </motion.span>
                <span className="text-lg leading-relaxed">{feature}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div className="space-y-6" variants={itemVariants}>
            <motion.a
              href="https://go.liponext.fr/replaywebconfmicrobiote"
              className="inline-block bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 40px rgba(231, 76, 60, 0.4)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              En savoir Plus
            </motion.a>

            <motion.div
              className="pt-8 border-t border-white/30"
              variants={itemVariants}
            >
              <h3 className="text-xl font-semibold mb-4">
                Profite de tes premiers contenus offerts :
              </h3>
              <motion.a
                href="https://liponext.circle.so/join?invitation_token=b67d0417e223f28883a9e9b9f30d3e7bf1a94e01-afd4eaee-a777-41b7-8c6a-8e148ecd217a"
                className="inline-block border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-4 px-8 rounded-full text-lg transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: "rgba(255, 255, 255, 1)",
                  color: "rgb(17, 24, 39)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                Accède à la plateforme LIPONEXT®
              </motion.a>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          className="absolute top-20 right-10 w-4 h-4 bg-teal-300 rounded-full"
          animate={{
            y: [0, -20, 0],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-32 left-10 w-6 h-6 bg-red-400 rounded-full"
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div
          className="absolute top-1/2 right-1/4 w-3 h-3 bg-yellow-300 rounded-full"
          animate={{
            y: [0, -15, 0],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
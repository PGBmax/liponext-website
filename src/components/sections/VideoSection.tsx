import { useState } from 'react'
import { motion } from 'framer-motion'

const VideoSection = () => {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)
  const [showVideo, setShowVideo] = useState(false)

  const handlePlayVideo = () => {
    setShowVideo(true)
    setTimeout(() => setIsVideoLoaded(true), 500)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            8 MINUTES POUR TOUT SAVOIR
          </h2>
          <p className="text-2xl md:text-3xl text-gray-600 font-light">
            LIPONEXT© en deux coups de cuillère à pot !
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            className="relative overflow-hidden rounded-2xl shadow-2xl group"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="relative pb-[56.25%] h-0">
              {!showVideo ? (
                // Video Thumbnail with Play Button
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-blue-900 flex items-center justify-center cursor-pointer rounded-2xl">
                  <motion.button
                    onClick={handlePlayVideo}
                    className="relative z-10"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border-2 border-white/30"
                      animate={{ 
                        boxShadow: [
                          "0 0 20px rgba(255,255,255,0.3)",
                          "0 0 40px rgba(255,255,255,0.6)",
                          "0 0 20px rgba(255,255,255,0.3)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <motion.div
                        className="text-white text-3xl ml-1"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        ▶
                      </motion.div>
                    </motion.div>
                  </motion.button>
                  <div className="absolute bottom-6 left-6 right-6 text-center text-white">
                    <h3 className="text-xl font-semibold mb-2">8 MINUTES POUR TOUT SAVOIR</h3>
                    <p className="text-sm opacity-90">Cliquez pour regarder la présentation</p>
                  </div>
                  {/* Decorative elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-3 h-3 bg-white/40 rounded-full"
                    animate={{ opacity: [0.4, 0.8, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                  <motion.div
                    className="absolute bottom-4 left-4 w-2 h-2 bg-white/30 rounded-full"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  />
                </div>
              ) : (
                // Actual Vimeo Video
                <motion.div
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <iframe
                    src="https://player.vimeo.com/video/83b2a20d-59f6-4ad8-9d17-47be5ff693df?badge=0&autoplay=1&autopause=0&player_id=0&app_id=58479"
                    className="w-full h-full rounded-2xl"
                    allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                    title="LIPONEXT© - 8 minutes pour tout savoir"
                    onLoad={() => setIsVideoLoaded(true)}
                  />
                  {!isVideoLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-blue-900 flex items-center justify-center rounded-2xl">
                      <motion.div
                        className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h4 className="text-2xl font-bold text-gray-900 mb-4">Dans cet extrait</h4>
            <ul className="space-y-3 mb-8 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-500 mr-2">→</span>
                Microbiote et inflammation : que dit la science ?
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2">→</span>
                Pourquoi la volonté ne peut pas nous sauver
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2">→</span>
                Quelles sont le limites des programmes à la mode ?
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2">→</span>
                La solution pour sortir du cercle infernal de la souffrance
              </li>
              <li className="flex items-start">
                <span className="text-primary-500 mr-2">→</span>
                Le petit secret derrière les grands changements durables
              </li>
            </ul>

            <div className="border-t-2 border-gray-200 pt-6">
              <h4 className="text-xl font-bold text-gray-900 mb-3">Vos hôtes</h4>
              <p className="text-gray-600 leading-relaxed mb-4">
                Pr Christine Salem cumule des années d'expériences en sciences de la nutrition et de la cuisine… Elle a été intervenante à l'OMS et a collaboré avec le Pr Henry Joyeux.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Pauline est une ancienne cliente de Christine. Elle s'est libérée de toutes ses douleurs liées au lipœdème, de ses troubles pré-menstruels, de sa boulimie et de sa fatigue chronique.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.a
            href="https://liponext.com/offres"
            className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrez les programmes
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default VideoSection
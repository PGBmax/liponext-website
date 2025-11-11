import { motion } from 'framer-motion'

const MainQuote = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.blockquote
          className="text-4xl md:text-5xl font-light mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          "Quand le micr🦠biote va, l'inflamm🔥tion s'en va !"
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold">Pr Christine SALEM - Fondatrice de LIPONEXT©</h4>
        </motion.div>
      </div>
    </section>
  )
}

export default MainQuote
import { motion } from 'framer-motion'

const QuoteSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-800 to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.blockquote
          className="text-3xl md:text-4xl font-light italic mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          "Lorsque tu es épuisée 😩 tout semble être une mont⛰️gne insurmontable"
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-xl font-semibold mb-6">Pauline BAYOD - Master Coach LIPONEXT©</h4>
          <motion.a
            href="https://liponext.com/offres"
            className="inline-block border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold py-3 px-6 rounded-full transition-all duration-300"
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

export default QuoteSection
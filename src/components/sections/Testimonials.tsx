import { motion } from 'framer-motion'

const Testimonials = () => {
  const testimonials = [
    {
      badge: '-12 Kilos !',
      text: 'Je ne l\'ai pas fait pour ça, mais mon corps, une fois libéré de l\'inflammation, a fondu naturellement. Mon chéri et mes enfants m\'ont suivi sur le chemin.',
      author: 'Maryse'
    },
    {
      badge: 'J\'avais tout essayé',
      text: 'Je suis un boulimique… d\'informations. Je connais tout sur la nutrition et je pensais bien faire…Et pourtant LIPONEXT© a tout changé. Merci Pauline, merci Christine !',
      author: 'Bruno'
    },
    {
      badge: 'Je rajeunis !',
      text: 'J\'adore manger, donc renoncer au plaisir aurait été impensable. Je suis sortie de l\'inflammation sans faim ni frustration.',
      author: 'Anne'
    }
  ]

  return (
    <section className="py-20 bg-white" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Serez-vous la prochaine à témoigner ?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-8 rounded-2xl relative"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block">
                {testimonial.badge}
              </div>
              <blockquote className="text-gray-700 italic mb-4 text-lg leading-relaxed">
                "{testimonial.text}"
              </blockquote>
              <div className="font-semibold text-gray-600">- {testimonial.author}</div>
            </motion.div>
          ))}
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

export default Testimonials
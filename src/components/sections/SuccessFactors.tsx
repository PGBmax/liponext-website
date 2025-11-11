import { motion } from 'framer-motion'

const SuccessFactors = () => {
  const factors = [
    {
      icon: '🔬',
      title: 'Une méthode "des petits pas" basée sur la science',
      description: 'Exit les croyances ! Le Professeur Christine Salem déteste les vendeurs de rêve qui exploitent la douleur des gens désemparés et perdus dans l\'avalanche d\'informations. On simplifie et on organise l\'essentiel de la connaissance pour vous !'
    },
    {
      icon: '👥',
      title: 'Des coachs présentes et à l\'écoute',
      description: 'L\'énergie volcanique de Pauline (une ancienne cliente !), contraste avec la sagesse de maître Christine. Vous allez adorer les avoir dans votre entourage pour veiller sur vous et vous secouer quand vous vous oubliez. On veut votre bien et on ne vous lâche pas.'
    },
    {
      icon: '🤝',
      title: 'Un environnement bienveillant et soutenant',
      description: 'Votre partenaire, votre famille, vos amis vous aiment, mais ils ne vous comprennent pas. Pour garantir votre réussite, il faut un environnement qui partage vos difficultés, vos rêves et le programme LIPONEXT©. Marcher tous dans le même sens, c\'est s\'assurer d\'avancer.'
    }
  ]

  return (
    <section className="py-20 bg-gray-50" id="success-factors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Toutes les chances de votre côté
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {factors.map((factor, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="text-6xl mb-4">{factor.icon}</div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">{factor.title}</h3>
              <p className="text-gray-600 leading-relaxed">{factor.description}</p>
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
          <p className="text-lg text-gray-600 mb-4">↓ Cliquez sur le bouton ci-dessous ↓</p>
          <motion.a
            href="https://go.liponext.fr/replaywebconfmicrobiote"
            className="inline-block bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Regarder la présentation
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default SuccessFactors
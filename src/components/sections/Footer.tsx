import { motion } from 'framer-motion'
import logo from '../../assets/images/logo.webp'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="mb-8"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={logo}
              alt="LIPONEXT Logo"
              className="h-20 mx-auto mb-6"
            />
          </motion.div>

          <div className="space-y-4 text-gray-400">
            <p>Copyright ©2024 | Tous droits réservés</p>
            <p className="text-sm">
              Ce site utilise des cookies pour optimiser votre expérience utilisateur. En continuant de naviguer sur ce site, vous acceptez explicitement que vos données soient traitées conformément aux finalités mentionnées précédemment.
            </p>
          </div>

          <div className="my-8 py-8 border-t border-b border-gray-700">
            <div className="space-y-2 text-gray-400 text-sm">
              <p>LIPONEXT - immatriculée au RCS de Toulouse n°925219693 et dont le siège social est situé 39 rue des prés - 31620 Cepet</p>
              <p>Dirigeants : Christine Salem & Pauline Bayod</p>
              <p>Contact : info@liponext.net</p>
            </div>
          </div>

          <p className="text-gray-500 text-sm mb-6">
            Ce site est indépendant et en aucun cas lié par ses propos ou ses offres à Meta, Google, ou Linked In. Le contenu de ce site web n'a pas été vérifié par Check-Out Tradeta, Google, ou Linked In.
          </p>

          <div className="flex justify-center space-x-6">
            {[
              { label: 'CGV', href: 'https://liponext.com/cgv' },
              { label: 'Mentions Légales', href: 'https://liponext.com/mentions-legales' },
              { label: 'Politique de confidentialité', href: 'https://liponext.com/politique-de-confidentialite' }
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-blue-400 hover:text-blue-300 transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
import { motion } from 'framer-motion'
import BrandLogo from './BrandLogo'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative z-50 px-6 md:px-12 lg:px-20 py-6"
    >
      <div className="max-w-7xl mx-auto flex items-center">
        <BrandLogo href="#" />
      </div>
    </motion.nav>
  )
}

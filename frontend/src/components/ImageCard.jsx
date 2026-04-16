import { motion } from 'framer-motion'
import { Download } from 'lucide-react'

export function ImageCard({ src, index }) {
  return (
    <motion.div
      className="imageCard"
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.25) }}
    >
      <img src={src} alt={`generated-${index}`} />
      <div className="imageCardFooter">
        <a className="btn ghost" href={src} download={`pearmedia-${index + 1}.png`}>
          <Download size={16} />
          Download
        </a>
      </div>
    </motion.div>
  )
}


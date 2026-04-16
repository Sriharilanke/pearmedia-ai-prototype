import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function Navbar({ activeTab, onChangeTab }) {
  return (
    <div className="nav">
      <div className="brand">
        <div className="brandMark">
          <Sparkles size={16} />
        </div>
        <div className="brandText">
          <div className="brandName">Pear Media</div>
          <div className="brandSub">AI Prototype Lab</div>
        </div>
      </div>

      <div className="tabs">
        <TabButton
          label="Creative Studio"
          active={activeTab === 'text'}
          onClick={() => onChangeTab('text')}
        />
        <TabButton
          label="Style Lab"
          active={activeTab === 'image'}
          onClick={() => onChangeTab('image')}
        />
      </div>
    </div>
  )
}

function TabButton({ label, active, onClick }) {
  return (
    <button className={`tab ${active ? 'active' : ''}`} onClick={onClick} type="button">
      <span>{label}</span>
      {active ? (
        <motion.span
          className="tabPill"
          layoutId="tabPill"
          transition={{ type: 'spring', stiffness: 520, damping: 38 }}
        />
      ) : null}
    </button>
  )
}


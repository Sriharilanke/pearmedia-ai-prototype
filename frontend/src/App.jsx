import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { WorkflowText } from './components/WorkflowText'
import { WorkflowImage } from './components/WorkflowImage'
import './App.css'

export default function App() {
  const [activeTab, setActiveTab] = useState('text')
  const title = useMemo(() => (activeTab === 'text' ? 'Creative Studio' : 'Style Lab'), [activeTab])

  return (
    <div className="appShell">
      <div className="bgGlow" aria-hidden="true" />

      <Navbar activeTab={activeTab} onChangeTab={setActiveTab} />

      <div className="content">
        <div className="headline">
          <motion.h1
            key={title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            {title}
          </motion.h1>
          <div className="subtitle">
            Text workflow: enhance + approve + generate. Image workflow: analyze + variations.
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="tab-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <WorkflowText />
            </motion.div>
          ) : (
            <motion.div
              key="tab-image"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <WorkflowImage />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="footer">
          <div className="footerLeft">Built for Pear Media assignment • MERN prototype</div>
          <div className="footerRight">Tip: keep your API keys in backend `.env` only.</div>
        </div>
      </div>
    </div>
  )
}


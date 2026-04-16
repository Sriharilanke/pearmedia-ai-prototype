import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Sparkles, Wand2 } from 'lucide-react'
import { enhancePrompt, generateImage } from '../utils/api'
import { ImageCard } from './ImageCard'

export function WorkflowText() {
  const [userPrompt, setUserPrompt] = useState('')
  const [enhanced, setEnhanced] = useState('')
  const [approved, setApproved] = useState(false)
  const [images, setImages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState('')

  const canEnhance = useMemo(() => userPrompt.trim().length >= 3, [userPrompt])
  const canGenerate = useMemo(() => enhanced.trim().length >= 3 && approved, [enhanced, approved])

  async function onEnhance() {
    setIsLoading(true)
    setStatus('Enhancing prompt…')
    setApproved(false)
    setImages([])
    try {
      const out = await enhancePrompt(userPrompt)
      setEnhanced(out.enhancedPrompt || '')
      setStatus('Review the enhanced prompt and approve.')
    } catch (e) {
      setStatus(e?.response?.data?.error || 'Enhancement failed. Check backend/API key.')
    } finally {
      setIsLoading(false)
    }
  }

  async function onGenerate() {
    setIsLoading(true)
    setStatus('Generating image…')
    setImages([])
    try {
      const out = await generateImage(enhanced, '1024x1024')
      setImages(out.images || [])
      setStatus('Done.')
    } catch (e) {
      setStatus(e?.response?.data?.error || 'Image generation failed. Check backend/API key.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="paneGrid">
      <div className="panel">
        <div className="panelHeader">
          <div className="panelTitle">
            <Sparkles size={18} /> Text → Enhance → Approve → Generate
          </div>
          <div className="panelSub">Human-in-the-loop prompt engineering to get better images.</div>
        </div>

        <div className="field">
          <label>Your prompt</label>
          <textarea
            value={userPrompt}
            onChange={(e) => setUserPrompt(e.target.value)}
            placeholder="Example: A futuristic city skyline at sunset…"
            rows={5}
          />
        </div>

        <div className="row">
          <button className="btn" onClick={onEnhance} disabled={!canEnhance || isLoading} type="button">
            <Wand2 size={16} />
            Enhance Prompt
          </button>
          <span className="hint">Tip: keep it short; we’ll expand it.</span>
        </div>

        <motion.div
          className={`panelDivider ${enhanced ? 'show' : ''}`}
          initial={false}
          animate={{ opacity: enhanced ? 1 : 0, height: enhanced ? 'auto' : 0 }}
        >
          <div className="field">
            <label>Enhanced prompt (editable)</label>
            <textarea
              value={enhanced}
              onChange={(e) => {
                setEnhanced(e.target.value)
                setApproved(false)
              }}
              rows={6}
            />
          </div>

          <div className="row">
            <button
              className={`btn ${approved ? 'success' : ''}`}
              onClick={() => setApproved(true)}
              disabled={!enhanced.trim() || isLoading}
              type="button"
            >
              <CheckCircle2 size={16} />
              {approved ? 'Approved' : 'Approve Prompt'}
            </button>

            <button className="btn primary" onClick={onGenerate} disabled={!canGenerate || isLoading} type="button">
              Generate Image
            </button>
          </div>
        </motion.div>

        <StatusBar isLoading={isLoading} status={status} />
      </div>

      <div className="panel">
        <div className="panelHeader">
          <div className="panelTitle">Results</div>
          <div className="panelSub">Generated images will appear here.</div>
        </div>

        {images.length ? (
          <div className="imageGrid">
            {images.map((src, i) => (
              <ImageCard key={src.slice(0, 40) + i} src={src} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState title="No images yet" subtitle="Enhance + approve a prompt, then generate." />
        )}
      </div>
    </div>
  )
}

function StatusBar({ isLoading, status }) {
  return (
    <div className="status">
      <motion.div
        className="statusBar"
        initial={false}
        animate={{ width: isLoading ? '70%' : status ? '100%' : '0%' }}
        transition={{ type: 'spring', stiffness: 240, damping: 30 }}
      />
      <div className="statusText">{status || 'Ready.'}</div>
    </div>
  )
}

function EmptyState({ title, subtitle }) {
  return (
    <div className="empty">
      <div className="emptyTitle">{title}</div>
      <div className="emptySub">{subtitle}</div>
    </div>
  )
}


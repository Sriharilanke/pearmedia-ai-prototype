import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { ImagePlus, Search, Sparkles } from 'lucide-react'
import { analyzeImage, generateVariations } from '../utils/api'
import { ImageCard } from './ImageCard'

export function WorkflowImage() {
  const [file, setFile] = useState(null)
  const [imageBase64, setImageBase64] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [images, setImages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState('')

  const canAnalyze = useMemo(() => Boolean(imageBase64), [imageBase64])

  async function onPickFile(f) {
    setFile(f || null)
    setImages([])
    setAnalysis(null)
    setStatus('')

    if (!f) {
      setImageBase64('')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      setImageBase64(String(reader.result || ''))
      setStatus('Image loaded. Ready to analyze.')
    }
    reader.readAsDataURL(f)
  }

  async function onAnalyze() {
    setIsLoading(true)
    setStatus('Analyzing image…')
    setAnalysis(null)
    setImages([])
    try {
      const out = await analyzeImage(imageBase64)
      setAnalysis(out.analysis || null)
      setStatus('Analysis complete. Generate variations.')
    } catch (e) {
      setStatus(e?.response?.data?.error || 'Analysis failed. Check backend/API key.')
    } finally {
      setIsLoading(false)
    }
  }

  async function onVariations() {
    setIsLoading(true)
    setStatus('Generating variations…')
    setImages([])
    try {
      const out = await generateVariations(imageBase64, 3)
      setAnalysis(out.analysis || analysis)
      setImages(out.images || [])
      setStatus('Done.')
    } catch (e) {
      setStatus(e?.response?.data?.error || 'Variation generation failed. Check backend/API key.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="paneGrid">
      <div className="panel">
        <div className="panelHeader">
          <div className="panelTitle">
            <Search size={18} /> Image → Analysis → Variations
          </div>
          <div className="panelSub">Reverse-engineer style and generate similar outputs.</div>
        </div>

        <div className="uploader">
          <label className="uploadBtn">
            <ImagePlus size={16} />
            <span>{file ? 'Change image' : 'Upload image'}</span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onPickFile(e.target.files?.[0])}
            />
          </label>

          {imageBase64 ? (
            <motion.img
              className="preview"
              src={imageBase64}
              alt="preview"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
            />
          ) : (
            <div className="preview placeholder">
              Drop an image to analyze objects, palette and style.
            </div>
          )}
        </div>

        <div className="row">
          <button className="btn" onClick={onAnalyze} disabled={!canAnalyze || isLoading} type="button">
            Analyze
          </button>
          <button className="btn primary" onClick={onVariations} disabled={!canAnalyze || isLoading} type="button">
            <Sparkles size={16} />
            Generate Variations
          </button>
        </div>

        <StatusBar isLoading={isLoading} status={status} />
      </div>

      <div className="panel">
        <div className="panelHeader">
          <div className="panelTitle">Results</div>
          <div className="panelSub">Analysis + generated variations.</div>
        </div>

        {analysis ? (
          <AnalysisCard analysis={analysis} />
        ) : (
          <EmptyState title="No analysis yet" subtitle="Upload and analyze an image." />
        )}

        <div style={{ height: 16 }} />

        {images.length ? (
          <div className="imageGrid">
            {images.map((src, i) => (
              <ImageCard key={src.slice(0, 40) + i} src={src} index={i} />
            ))}
          </div>
        ) : (
          <EmptyState title="No variations yet" subtitle="Run analysis, then generate variations." />
        )}
      </div>
    </div>
  )
}

function AnalysisCard({ analysis }) {
  const pretty = typeof analysis === 'string' ? analysis : JSON.stringify(analysis, null, 2)
  return (
    <motion.div
      className="analysis"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="analysisTitle">Analysis</div>
      <pre className="analysisPre">{pretty}</pre>
    </motion.div>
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


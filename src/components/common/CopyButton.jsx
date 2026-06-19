import { useState } from 'react'
import { FiCheck, FiCopy } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

export function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  const { t } = useTranslation()

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setFailed(false)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setFailed(true)
      window.setTimeout(() => setFailed(false), 1800)
    }
  }

  return (
    <button onClick={handleCopy} type="button" aria-label={t('copyLabel')} className="btn btn-ghost btn-xs rounded-md text-base-content/80">
      {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
      {failed ? t('copyFailed') : copied ? t('copied') : t('copy')}
    </button>
  )
}

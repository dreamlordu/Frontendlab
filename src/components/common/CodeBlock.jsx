import { CopyButton } from './CopyButton'

export function CodeBlock({ code, title = 'Kod örneği' }) {
  return (
    <div className="min-w-0 w-full max-w-full overflow-hidden rounded-lg border border-base-300 bg-neutral text-neutral-content shadow-code">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <span className="text-sm font-bold">{title}</span>
        <CopyButton text={code} />
      </div>
      <pre className="block max-h-[520px] w-full max-w-full overflow-auto p-4 text-sm leading-7"><code>{code}</code></pre>
    </div>
  )
}

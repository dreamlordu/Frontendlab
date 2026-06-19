const toneClass = {
  info: 'alert-info',
  warning: 'alert-warning',
  success: 'alert-success',
  tip: 'alert-success',
}

export function InfoBox({ title, children, tone = 'info' }) {
  return (
    <div className={`alert ${toneClass[tone] || toneClass.info} items-start rounded-lg shadow-sm`}>
      <div>
        <h3 className="font-black">{title}</h3>
        <div className="mt-1 text-sm leading-6">{children}</div>
      </div>
    </div>
  )
}

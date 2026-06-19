import { Link } from 'react-router-dom'
import { SpotlightCard } from '../reactbits/SpotlightCard'

export function FeatureCard({ icon: Icon, title, text, to }) {
  return (
    <Link to={to} className="group block h-full rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary">
      <SpotlightCard className="card h-full rounded-lg border border-base-300 bg-base-100 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-code">
        <div className="card-body">
          <div className="mb-2 grid h-12 w-12 place-items-center rounded-lg bg-primary text-primary-content transition-transform duration-300 group-hover:rotate-3">
            <Icon size={24} />
          </div>
          <h3 className="card-title">{title}</h3>
          <p className="text-sm leading-6 text-base-content/70">{text}</p>
        </div>
      </SpotlightCard>
    </Link>
  )
}

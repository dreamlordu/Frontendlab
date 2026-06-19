import { useEffect } from 'react'
import { FiActivity, FiArrowRight, FiBookOpen, FiBox, FiCode, FiLayers, FiZap } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

import { FeatureCard } from '../components/cards/FeatureCard'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { AnimatedContent } from '../components/reactbits/AnimatedContent'

const features = [
  { icon: FiCode, titleKey: 'featureReactTitle', textKey: 'featureReactText', to: '/docs/react-hooks/use-state' },
  { icon: FiBookOpen, titleKey: 'featureHooksTitle', textKey: 'featureHooksText', to: '/docs/react-hooks/use-effect' },
  { icon: FiBox, title: 'Redux', textKey: 'featureReduxText', to: '/docs/redux/redux-nedir' },
  { icon: FiActivity, title: 'GSAP', textKey: 'featureGsapText', to: '/docs/gsap/gsap-nedir' },
  { icon: FiZap, title: 'TailwindCSS', textKey: 'featureTailwindText', to: '/docs/tailwind/tailwind-nedir' },
  { icon: FiLayers, title: 'DaisyUI', textKey: 'featureDaisyText', to: '/docs/daisyui/daisyui-nedir' },
]

export function Home() {
  const { t, i18n } = useTranslation()

  useEffect(() => {
    document.title = `FrontendLab — ${t('brandTagline')}`
  }, [i18n.language, t])

  return (
    <div className="min-h-screen bg-base-100">
      <Navbar />
      <main>
        <section className="mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl items-center gap-10 overflow-hidden px-4 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <AnimatedContent className="min-w-0" distance={28}>
            <div className="badge badge-primary h-auto max-w-full whitespace-normal rounded-md py-2 text-center font-bold">{t('brandTagline')}</div>
            <h1 className="mt-6 max-w-4xl break-words text-4xl font-black leading-tight tracking-normal sm:text-6xl">
              {t('heroTitle')}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-base-content/70">
              {t('heroText')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/docs" className="btn btn-primary rounded-md">{t('goDocs')} <FiArrowRight size={18} /></Link>
              <Link to="/docs/react-hooks/use-state" className="btn btn-outline rounded-md">{t('startState')}</Link>
            </div>
          </AnimatedContent>
          <AnimatedContent direction="horizontal" distance={38} delay={0.12}>
            <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-base-300 bg-neutral p-2 text-neutral-content shadow-code sm:p-4">
              <div className="mockup-code max-w-full overflow-x-auto bg-transparent">
                <pre data-prefix="$"><code>npm create vite@latest frontendlab</code></pre>
                <pre data-prefix="$"><code>npm install @reduxjs/toolkit daisyui gsap</code></pre>
                <pre data-prefix=">"><code>JSON + Router + Redux + GSAP hazır</code></pre>
                <pre data-prefix=">"><code>Portfolyo kalitesinde dokümantasyon</code></pre>
              </div>
            </div>
          </AnimatedContent>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
          <div className="mb-7">
            <h2 className="text-3xl font-black">{t('learningPath')}</h2>
            <p className="mt-2 text-base-content/70">{t('learningOrder')}</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <AnimatedContent key={feature.title || feature.titleKey} distance={24} delay={index * 0.06} className="h-full">
                <FeatureCard {...feature} title={feature.title || t(feature.titleKey)} text={t(feature.textKey)} />
              </AnimatedContent>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

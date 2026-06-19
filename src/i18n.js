import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  tr: { translation: {
    brandTagline: 'Modern Türkçe Frontend Dokümantasyonu', home: 'Ana Sayfa', docs: 'Dokümantasyon', start: 'Başla',
    search: 'Konu ara...', searchLabel: 'Dokümantasyonda ara', noResults: 'Sonuç bulunamadı.',
    docsHome: 'Dokümantasyon Ana Sayfası', docsIntro: 'Başlangıç için önerilen sıra: React Hooks, Redux, TailwindCSS, DaisyUI ve GSAP. Her konu kullanım amacı, syntax, örnek, hata, ipucu ve mini görev içerir.',
    heroTitle: "React, Redux, GSAP ve TailwindCSS'i profesyonel şekilde öğren.",
    heroText: 'Modern UI/UX ile hazırlanmış; arama, tema, favori, kod kopyalama ve dinamik JSON içerik sistemine sahip frontend öğrenme platformu.',
    goDocs: 'Dokümantasyona Git', startState: 'useState ile Başla', learningPath: 'Öğrenme yolu',
    learningOrder: 'React Temelleri → Hooklar → Router → Redux → TailwindCSS → DaisyUI → GSAP Animasyonları',
    purpose: 'Kullanım amacı', task: 'Mini görev', tips: 'Profesyonel ipuçları', mistakes: 'Sık yapılan hatalar',
    favorite: 'Favori', favorited: 'Favoride', previous: 'Önceki', next: 'Sonraki', notFound: 'Konu bulunamadı.',
    onThisPage: 'Bu sayfada', copy: 'Kopyala', copied: 'Kopyalandı', copyFailed: 'Kopyalanamadı', copyLabel: 'Kodu panoya kopyala',
    closeMenu: 'Menüyü kapat', openMenu: 'Menüyü aç', language: 'Dil', footer: 'React, Redux, TailwindCSS, DaisyUI ve GSAP için Türkçe öğrenme platformu.',
    example: 'örneği', codeExample: 'Kod örneği', pageMissing: 'Sayfa bulunamadı', pageMissingText: 'Aradığın doküman taşınmış veya adres yanlış yazılmış olabilir.', backHome: 'Ana sayfaya dön',
    featureReactTitle: 'React Öğren', featureReactText: 'Component, props, state ve router mantığını uygulamalı öğren.',
    featureHooksTitle: 'Hooklar', featureHooksText: 'useState, useEffect, useRef, useMemo ve ileri hookları derinlemesine incele.',
    featureReduxText: 'Redux Toolkit ile store, slice, selector ve dispatch yapısını kur.', featureGsapText: 'Timeline, stagger ve React entegrasyonu ile modern animasyonlar yaz.',
    featureTailwindText: 'Utility-first yaklaşım ile responsive arayüzler oluştur.', featureDaisyText: 'Tema sistemi ve hazır componentlerle profesyonel UI kur.',
    prerequisites: 'Başlamadan önce', stepByStep: 'Adım adım uygulama', deepDive: 'Nasıl çalışır?', checklist: 'Kontrol listesi',
    favorites: 'Favoriler', favoritesIntro: '{{count}} kayıtlı konu', noFavorites: 'Henüz favori konu yok', noFavoritesText: 'Ders sayfalarındaki Favori butonuna basarak daha sonra dönmek istediğin konuları burada toplayabilirsin.', exploreDocs: 'Konuları keşfet', removeFavorite: 'Favorilerden kaldır', openTopic: 'Konuyu aç',
  } },
  en: { translation: {
    brandTagline: 'Modern Frontend Documentation', home: 'Home', docs: 'Documentation', start: 'Get Started',
    search: 'Search topics...', searchLabel: 'Search documentation', noResults: 'No results found.',
    docsHome: 'Documentation Home', docsIntro: 'Recommended path: React Hooks, Redux, TailwindCSS, DaisyUI and GSAP. Every topic includes its purpose, syntax, examples, common mistakes, tips and a mini task.',
    heroTitle: 'Learn React, Redux, GSAP and TailwindCSS professionally.',
    heroText: 'A frontend learning platform with modern UI/UX, search, themes, favorites, code copying and dynamic JSON-powered content.',
    goDocs: 'Open Documentation', startState: 'Start with useState', learningPath: 'Learning path',
    learningOrder: 'React Fundamentals → Hooks → Router → Redux → TailwindCSS → DaisyUI → GSAP Animations',
    purpose: 'Purpose', task: 'Mini task', tips: 'Professional tips', mistakes: 'Common mistakes',
    favorite: 'Favorite', favorited: 'Favorited', previous: 'Previous', next: 'Next', notFound: 'Topic not found.',
    onThisPage: 'On this page', copy: 'Copy', copied: 'Copied', copyFailed: 'Copy failed', copyLabel: 'Copy code to clipboard',
    closeMenu: 'Close menu', openMenu: 'Open menu', language: 'Language', footer: 'A learning platform for React, Redux, TailwindCSS, DaisyUI and GSAP.',
    example: 'example', codeExample: 'Code example', pageMissing: 'Page not found', pageMissingText: 'The document may have moved or the address may be incorrect.', backHome: 'Back to home',
    featureReactTitle: 'Learn React', featureReactText: 'Learn components, props, state and routing through practical examples.',
    featureHooksTitle: 'Hooks', featureHooksText: 'Explore useState, useEffect, useRef, useMemo and advanced hooks in depth.',
    featureReduxText: 'Build stores, slices, selectors and dispatch flows with Redux Toolkit.', featureGsapText: 'Create modern animations with timelines, stagger and React integration.',
    featureTailwindText: 'Build responsive interfaces with the utility-first approach.', featureDaisyText: 'Create professional UIs with themes and ready-made components.',
    prerequisites: 'Before you start', stepByStep: 'Step-by-step implementation', deepDive: 'How does it work?', checklist: 'Checklist',
    favorites: 'Favorites', favoritesIntro: '{{count}} saved topics', noFavorites: 'No favorite topics yet', noFavoritesText: 'Use the Favorite button on a lesson page to collect topics you want to revisit.', exploreDocs: 'Explore topics', removeFavorite: 'Remove from favorites', openTopic: 'Open topic',
  } },
}

const savedLanguage = localStorage.getItem('frontendlab-language') || 'tr'

i18n.use(initReactI18next).init({ resources, lng: savedLanguage, fallbackLng: 'tr', interpolation: { escapeValue: false } })

i18n.on('languageChanged', (language) => {
  localStorage.setItem('frontendlab-language', language)
  document.documentElement.lang = language
})

document.documentElement.lang = savedLanguage

export default i18n

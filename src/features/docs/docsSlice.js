import { createSlice } from '@reduxjs/toolkit'

import docs from '../../data/docs.json'
import docsEn from '../../data/docs.en.json'
import i18n from '../../i18n'

const savedFavorites = JSON.parse(localStorage.getItem('frontendlab-favorites') || localStorage.getItem('reactlab-favorites') || '[]')

const flattenDocs = (categories) =>
  categories.flatMap((category) =>
    category.items.map((item) => ({
      ...item,
      category: category.category,
      categorySlug: category.categorySlug,
      categoryDescription: category.description,
    })),
  )

const docsSlice = createSlice({
  name: 'docs',
  initialState: {
    categories: docs,
    allDocs: flattenDocs(docs),
    categoriesEn: docsEn,
    allDocsEn: flattenDocs(docsEn),
    language: i18n.resolvedLanguage === 'en' ? 'en' : 'tr',
    favorites: savedFavorites,
  },
  reducers: {
    setDocsLanguage(state, action) {
      state.language = action.payload
    },
    toggleFavorite(state, action) {
      const key = action.payload
      state.favorites = state.favorites.includes(key)
        ? state.favorites.filter((item) => item !== key)
        : [...state.favorites, key]
      localStorage.setItem('frontendlab-favorites', JSON.stringify(state.favorites))
    },
  },
})

export const { setDocsLanguage, toggleFavorite } = docsSlice.actions
export const selectCategories = (state) => state.docs.language === 'en' ? state.docs.categoriesEn : state.docs.categories
export const selectAllDocs = (state) => state.docs.language === 'en' ? state.docs.allDocsEn : state.docs.allDocs
export const selectFavorites = (state) => state.docs.favorites
export const selectDocsByCategory = (categorySlug) => (state) =>
  selectAllDocs(state).filter((doc) => doc.categorySlug === categorySlug)
export const selectDocBySlug = (categorySlug, slug) => (state) =>
  selectAllDocs(state).find((doc) => doc.categorySlug === categorySlug && doc.slug === slug)
export default docsSlice.reducer

import { createSlice } from '@reduxjs/toolkit'

const savedTheme = localStorage.getItem('frontendlab-theme') || localStorage.getItem('reactlab-theme') || 'light'
document.documentElement.setAttribute('data-theme', savedTheme)

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    activeTheme: savedTheme,
    themes: ['light', 'dark', 'cupcake', 'synthwave', 'cyberpunk', 'luxury', 'forest'],
  },
  reducers: {
    setTheme(state, action) {
      state.activeTheme = action.payload
      localStorage.setItem('frontendlab-theme', action.payload)
      document.documentElement.setAttribute('data-theme', action.payload)
    },
  },
})

export const { setTheme } = themeSlice.actions
export default themeSlice.reducer

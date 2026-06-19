import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isSidebarOpen: false,
    isMobileMenuOpen: false,
    activeCategory: 'react-hooks',
    searchTerm: '',
  },
  reducers: {
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen
    },
    closeSidebar(state) {
      state.isSidebarOpen = false
    },
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen
    },
    closeMobileMenu(state) {
      state.isMobileMenuOpen = false
    },
    setActiveCategory(state, action) {
      state.activeCategory = action.payload
    },
    setSearchTerm(state, action) {
      state.searchTerm = action.payload
    },
  },
})

export const { toggleSidebar, closeSidebar, toggleMobileMenu, closeMobileMenu, setActiveCategory, setSearchTerm } = uiSlice.actions
export default uiSlice.reducer

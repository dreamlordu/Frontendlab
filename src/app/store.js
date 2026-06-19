import { configureStore } from '@reduxjs/toolkit'

import docsReducer from '../features/docs/docsSlice'
import themeReducer from '../features/theme/themeSlice'
import uiReducer from '../features/ui/uiSlice'

// Redux store tum global UI durumlarini tek merkezden yonetir.
export const store = configureStore({
  reducer: {
    theme: themeReducer,
    ui: uiReducer,
    docs: docsReducer,
  },
})

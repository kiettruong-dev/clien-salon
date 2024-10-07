import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import globalSlice from "./global/slice"
import productSlice from './products/slice'
import homeSlice from './home/slice'



const PERSISTED_KEYS: string[] = ["global", "products", "home"]

const persistConfig = {
    key: 'primary-client',
    whitelist: PERSISTED_KEYS,
    blacklist: [],
    storage,
    version: 1,
}

const persistedReducer = persistReducer(
    persistConfig,
    combineReducers({
        global: globalSlice,
        products: productSlice,
        home: homeSlice,

    }),
)

let store: ReturnType<typeof makeStore>

export function makeStore(preloadedState: any) {
    return configureStore({
        reducer: persistedReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                thunk: true,
                serializableCheck: {
                    ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
                },
            }),
        devTools: true,
        preloadedState,
    })
}

export const initializeStore = (preloadedState?: any) => {
    let _store = store ?? makeStore(preloadedState)

    // After navigating to a page with an initial Redux state, merge that state
    // with the current state in the store, and create a new store
    if (preloadedState && store) {
        _store = makeStore({
            ...store.getState(),
            ...preloadedState,
        })
    }

    // For SSG and SSR always create a new store
    if (typeof window === 'undefined') return _store

    // Create the store once in the client
    if (!store) {
        store = _store
    }

    return _store
}

store = initializeStore()


export default store
export const persistor = persistStore(store)
export type AppDispatch = typeof store.dispatch
export type AppState = ReturnType<typeof store.getState>
export const useAppDispatch = () => useDispatch<AppDispatch>()


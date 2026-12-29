import {applyMiddleware, compose, createStore} from 'redux';
import rootReducer from './reducers/index.reducer';
import thunk from "redux-thunk";

const configureStore = (preloadedState: any) => {
    const composeEnhancers = (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
    const store = createStore(
        rootReducer,
        composeEnhancers(applyMiddleware(thunk))
    )

    return store;
}

export default configureStore;
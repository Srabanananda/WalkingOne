import 'react-native-gesture-handler';
import React from 'react';
import Router from '../Route';
import { Provider } from 'react-redux';
import reducers from './Reducers';
import { applyMiddleware, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga';
import rootSaga from './Sagas';


const sagaMiddleware = createSagaMiddleware()
const store = createStore(
    reducers,
    applyMiddleware(sagaMiddleware)
)
sagaMiddleware.run(rootSaga)


export default class App extends React.Component {
   
    render() {
        return (
            <Provider store={store} >
                <Router />
            </Provider>
        );
    }
}

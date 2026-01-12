import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Redux from './Redux';
import Reducer from './Reducer';
import CustomReducer from './CustomReducer';
import ContextApp from './ContextApp';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import RouterExample from "./RouterExample";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <>
        {/*Redux*/}
        <Provider store={store}>
            <Redux />
        </Provider>

        {/*Reducer*/}
        <Reducer />

        {/*Custom Reducer*/}
        <CustomReducer />

        {/*Context API*/}
        <ContextApp/>

        <hr/>

        {/*Router Example*/}
        <RouterExample />
    </>

);
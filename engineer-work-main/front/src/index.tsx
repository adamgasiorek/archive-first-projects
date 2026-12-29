import * as React from 'react';
import * as ReactDOM from 'react-dom';
import App from './components/app.component';
import registerServiceWorker from './registerServiceWorker';
import configureStore from './logic/store'
import { Provider } from 'react-redux';
// @ts-ignore
const store = configureStore();

ReactDOM.render(<Provider store={store}><App /></Provider>,document.getElementById('root') as HTMLElement);
registerServiceWorker();

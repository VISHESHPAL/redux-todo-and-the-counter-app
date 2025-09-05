import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './Counter.jsx'
import { Provider } from 'react-redux'
// import { Store } from './reduxcounter/CreateStore.jsx'
import Todo from './Todo.jsx'
import { todoStore } from './reduxaTodo/TodoStore.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={todoStore}>
    <Todo />
  </Provider>,
)

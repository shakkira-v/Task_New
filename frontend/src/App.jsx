import Login from './pages/Login'

import {BrowserRouter,Routes,Route} from "react-router-dom"
import TaskList from './pages/TaskList'


function App() {
  return (
    <div>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login/>}/>
     
      <Route path='/task' element={<TaskList/>}/>
    </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App
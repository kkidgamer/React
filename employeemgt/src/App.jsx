import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route,Routes, BrowserRouter as Router } from 'react-router-dom'
import GetDepartment from './components/GetDepartment'
import AddDepartment from './components/AddDepartment'

function App() {
  const [count, setCount] = useState(0)

  return(
    <Router>
      <Routes>
        <Route path='/getdepartment' element={<GetDepartment/>}/>
        <Route path='/adddepartment' element={<AddDepartment/>}/>
      </Routes>
    </Router>
  )
}

export default App

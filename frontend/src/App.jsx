import { Routes, Route, Navigate } from 'react-router-dom'

import Login from './pages/Login'
import Registro from './pages/Registro'
import UsersList from './pages/UsersList'
import HousesList from './pages/HousesList'
import RoutesComponent from './routes/RoutesComponent'
import { UserProvider } from './contex/user-context'
import axiosInterceptor from './utils/axios.js'
import SessionLoad from './components/SessionLoad'

axiosInterceptor()

function App() {
  return (
    
      <UserProvider> 
        <SessionLoad>
          <RoutesComponent />
        </SessionLoad>
      </UserProvider>
  )
}

export default App

import {useState} from 'react'
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom'
import { useUsuario } from '../contex/user-context'
import Login from '../pages/Login'
import Registro from '../pages/Registro'
import UsersList from '../pages/UsersList'
import HousesList from '../pages/HousesList'
import { getLocal } from '../utils/localStore'


function RoutesComponent() {

  const {stateSesion} = useUsuario()

  const navigate = useNavigate();
  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/users" element={stateSesion ? <UsersList /> : <Navigate to="/login" replace />} />
        <Route path="/houses" element={stateSesion ? <HousesList /> : <Navigate to="/login" replace />} />
        <Route path="/" element={stateSesion ? <Navigate to="/users" replace /> : <Navigate to="/login" replace />} />
      </Routes>
  )
}

export default RoutesComponent
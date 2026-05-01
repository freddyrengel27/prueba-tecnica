import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import HouseModal from '../components/HouseModal'
import ViewHouseModal from '../components/ViewHouseModal'
import axios from 'axios'
import dayjs from 'dayjs'
import { useUsuario } from '../contex/user-context'
import Swal from 'sweetalert2'

export default function HousesList() {
  
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState(0)
  const [userFilter, setUserFilter] = useState(true)
  const [houseModalOpen, setHouseModalOpen] = useState(false)
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [viewHouseData, setViewHouseData] = useState(null)
  const [houses, setHouses] = useState([])
  const [houseEditData, setHouseEditData] = useState({})
  const [status, setStatus] = useState([])
  

const fecthData = async () => {
  const params = new URLSearchParams()
  params.append('status', statusFilter)
  params.append('address', query)
  params.append('filterByUser', userFilter)
  const { data } = await axios.get(`${import.meta.env.VITE_API_URL}houses?` + params.toString())
  setHouses(data)
} 

useEffect(() => {
    const fetchStatus = async () => {
      try {
        const {data} = await axios.get(import.meta.env.VITE_API_URL + "status");
        setStatus(data);
      } catch (error) {
        console.error("Error fetching status options:", error);
      }
    }
    fetchStatus();
  }, [])

  useEffect(() => {
    fecthData();
  }, [houseModalOpen, statusFilter, query, userFilter])



  const deleteHouse = async (h) => {

    const confirm = await Swal.fire({
      title: "Esta apunto de eliminar esta propiedad",
      text: "Se seguro que desea eliminar esta propiedad? Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "si, eliminar",
      cancelButtonText: "No, cancelar"
    })
    if(confirm.isConfirmed){
      await axios.delete(import.meta.env.VITE_API_URL + "houses/" + h.id);
      Swal.fire("Eliminada!", "La propiedad ha sido eliminada.", "success");
      fecthData();
    }

  }
   
  const editHouse = (house) => {
    setHouseEditData({address: house.address, price: house.price, status: house.status_id, id: house.id})
    setHouseModalOpen(true)
  }

  const closeModal = () => {
    setHouseEditData({})
    setHouseModalOpen(false)
  }

  const clearFilters = () => {
    setQuery('')
    setStatusFilter(0)
    setUserFilter(true)
  }

  return (
    <>
      <Nav />
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Listado de Propiedades</h2>
          <button className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md" onClick={() => setHouseModalOpen(true)}>
            Registrar nueva propiedad
          </button>
        </div>

        {/* Barra de filtros */}
        <div className="mb-4 bg-white p-4 rounded-lg shadow flex flex-col md:flex-row md:items-center md:space-x-4 gap-3">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">Buscar</label>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por dirección..."
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>

          <div className="w-48">
            <label className="block text-sm font-medium text-gray-700">Usuario</label>
            <select value={userFilter} onChange={(e) => setUserFilter(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md px-2 py-2">
              <option value={true}>Mis ventas</option>
              <option value={false} >Todas</option>
            </select>
          </div>

          <div className="w-48">
            <label className="block text-sm font-medium text-gray-700">Estado</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md px-2 py-2">
              <option key={0} value={0} >Todas</option>
              {status.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-end gap-4">
            <div className="flex items-end gap-2">
              <button onClick={clearFilters} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-2 rounded-md">Limpiar</button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dirección</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Precio</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creado</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Usuario</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">

              
              {(!houses || houses.length === 0) ?(
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                      No hay propiedades disponibles
                    </td>
                  </tr>
                ) : (
                houses.map((h) => (
                  <tr key={h.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{h.address}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{h.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={"inline-flex px-2 text-xs rounded-full " + (h.status_id == 1 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800')}>{h.status.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dayjs(h.createdAt).format('DD/MM/YYYY')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{h.user.names}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-indigo-600 hover:text-blue-900 mr-3" onClick={() => { setViewHouseData(h); setViewModalOpen(true); }}>Ver</button>
                      {h.isOwner === true && 
                      <>
                        <button className="text-green-600 hover:text-green-900 mr-3" onClick={() => editHouse(h)}>Editar</button>
                        <button className="text-red-600 hover:text-red-900" onClick={() => deleteHouse(h)}>Eliminar</button>
                      </>
                      }
                      
                    </td>
                  </tr>
                ))
              )}


            </tbody>
          </table>
        </div>
        <HouseModal open={houseModalOpen} onClose={closeModal} initialData={houseEditData} />
        <ViewHouseModal open={viewModalOpen} onClose={() => { setViewModalOpen(false); setViewHouseData(null); }} data={viewHouseData} />

      </div>
      
    </>
  )
}

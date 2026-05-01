import axios from 'axios';
import React, { useEffect } from 'react'

export default function ViewUserModal({ open = false, onClose = () => {}, id = null }) {
  if (!open || !id) return null

    const [userData, setUserData] = React.useState(null)

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const { data } = await axios.get(`${import.meta.env.VITE_API_URL}users/${id}`)
                setUserData(data)
            } catch (error) {
                console.error('Error fetching user data:', error)
            }
        }
        if(id){
            fetchUserData()
        };
    }, [id]);
            

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-lg shadow-lg z-10">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Detalle del usuario</h3>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700">Cerrar</button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombres</label>
              <div className="mt-1 text-gray-900">{userData?.names}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <div className="mt-1 text-gray-900">{userData?.email}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Total de propiedades</label>
              <div className="mt-1 text-gray-900">{userData?.houseCount}</div>
            </div>

            <div className="flex gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Houses vendidas</label>
                <div className="mt-1 text-gray-900">{userData?.soldHouseCount}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Houses libres</label>
                <div className="mt-1 text-gray-900">{userData?.activeHouseCount}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button onClick={onClose} className="px-4 py-2 rounded-md border">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  )
}

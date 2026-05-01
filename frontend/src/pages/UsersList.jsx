import React, { useEffect, useState } from 'react'

import Nav from '../components/nav'
import dayjs from 'dayjs';

import UserModal from '../components/UserModal';
import ViewUserModal from '../components/ViewUserModal';
import axios from 'axios'
import Swal from 'sweetalert2';

export default function UsersList() {


  const [usersList, setUsersList] = useState([])
  const [viewUserOpen, setViewUserOpen] = useState(false)
  const [viewUserData, setViewUserData] = useState(null)

  const fetchUsers = async () => {
      const { data } = await axios.get(import.meta.env.VITE_API_URL + "users");
      setUsersList(data);
  };


  const openViewModal = (id) => {
    setViewUserOpen(true)
    setViewUserData(id)
  }

  const closeViewModal = () => {
    setViewUserOpen(false)
    setViewUserData(null)
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    const confirm = await Swal.fire({
      title: "Esta apunto de eliminar este usuario",
      text: "Se seguro que desea eliminar este usuario? Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "si, eliminar",
      cancelButtonText: "No, cancelar"
    })
    if(confirm.isConfirmed){
      await axios.delete(import.meta.env.VITE_API_URL + "users/" + id);
      Swal.fire("Eliminado!", "El usuario ha sido eliminado.", "success");
      fetchUsers();
    }
  }

  return (
    <>
    <Nav />
    <div className="p-4">
      <div className="overflow-x-auto bg-white rounded-lg shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombres</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Creado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actualizado</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {usersList.map((u) => (
              <tr key={u.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{u.names}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dayjs(u.createdAt).format('YYYY-MM-DD')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dayjs(u.updatedAt).format('YYYY-MM-DD')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-indigo-600 hover:text-blue-900 mr-3" onClick={() => openViewModal(u.id)}>Ver</button>
                  <button className="text-red-600 hover:text-red-900" onClick={() => deleteUser(u.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    <ViewUserModal open={viewUserOpen} onClose={closeViewModal} id={viewUserData} />
    </>
    
  )
}

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form";
import { de } from 'zod/locales';
import Loader from './Loader';
import { set } from 'zod';
import Swal from 'sweetalert2';





export default function HouseModal({ open = false, onClose = () => {}, onSubmit = () => {}, initialData = {} }) {

  if (!open) return null

  const { register, handleSubmit, formState: { errors } } = useForm({defaultValues: initialData});

  
  const [defaulData, setDefaultData] = useState(initialData)
  const [status, setStatus] = useState([])
  const [load, setLoad] = useState(false)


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

   const createHouse = async (data) => {
    try {
      setLoad(true)
      const res = await axios.post(import.meta.env.VITE_API_URL + "houses", data);
      setLoad(false)
      onSubmit();
      onClose()
    } catch (error) {
      setLoad(false)
      Swal.fire({
        icon: "error",
        title: error.response?.data?.message    
      });
    }
  }

  const updateHouse = async (data) => {
    try {
      setLoad(true)
      const res = await axios.put(import.meta.env.VITE_API_URL + "houses/" + initialData.id, data);
      setLoad(false)
      onSubmit();
      onClose()
    } catch (error) {
      setLoad(false)
      Swal.fire({
        icon: "error",
        title: error.response?.data?.message    
      });
    }
  }

  const handleFormSubmit = async (data) => {
    if(!initialData?.id){
      await createHouse(data);
      return
    }else{
      await updateHouse(data);
    }
      setLoad(false)
      onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white rounded-lg shadow-lg z-10">
        <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">{initialData ? 'Editar house' : 'Crear house'}</h3>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700">Cerrar</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Dirección</label>
              <input
                type="text"
                {...register("address", { required: true, minLength: 5 })}
                placeholder="Calle, número, ciudad"
                required
                className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Precio</label>
              <input
                type="text"
                {...register("price", { required: true, pattern: /^\$?\d+(\.\d{2})?$/ })}
                placeholder="Ej. $1200"
                required
                className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Estado</label>
              <select
                {...register("status", { required: true })}
                className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {status.map(s => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>
               <div className="mt-6 flex justify-end space-x-3">

            {load ? <Loader /> : (
                <>
                <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Cancelar</button>
                <button type="submit" className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">Guardar</button>
                </>
            )}
              </div>
         
        </form>
      </div>
    </div>
  )
}

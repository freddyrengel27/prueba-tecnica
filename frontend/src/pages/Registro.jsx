import React, {use, useState} from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form";
import axios from 'axios';
import Loader from '../components/Loader';
import { useNavigate } from 'react-router-dom';

import Swal from 'sweetalert2'

export default function Registro() {

  const { register, handleSubmit, formState: { errors } } = useForm();

  const [loader, setLoader] = useState(false);

  const navigate = useNavigate()

  const onSubmit = async (data) => {
    try {
      setLoader(true);
      const response = await axios.post(import.meta.env.VITE_API_URL + 'auth/register', data);
      Swal.fire({
        title: "¡Registro exitoso!",
        text: "Tu cuenta ha sido creada correctamente.",
        icon: "success",
      });
      navigate("/");
      setLoader(false);
    } catch (error) {       
      Swal.fire({
        icon: "error",
      title: error.response?.data?.message    
      });
      setLoader(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h1 className="text-2xl font-semibold mb-6 text-center">Registro</h1>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="block text-sm font-medium text-gray-700">Nombres</label>
            <input
              {...register("names", { required: true })}
              name="names"
              placeholder="Tus nombres completos"
              required
              className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
            <input
              {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
              type="email"
              name="email"
              placeholder="tu@ejemplo.com"
              required
              className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Contraseña</label>
            <input
              {...register("password", { required: true, minLength: 8 })}
              type="password"
              name="password"
              placeholder="Min. 8 caracteres"
              required
              className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {loader ? (
            <Loader size="h-6 w-6" />
          ) : (
            <button type="submit" className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md transition">
              Registrar
            </button>
          )}

          <div className="mt-4 text-center text-sm text-gray-600">
            ¿Ya tienes cuenta?{' '}
            <Link to="/" className="text-indigo-600 hover:underline">
              Ir al inicio
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

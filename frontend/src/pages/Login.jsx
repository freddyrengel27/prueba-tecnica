import React, {useState} from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form";
import axios from 'axios';
import Loader from '../components/Loader';
import { useNavigate } from 'react-router-dom';
import { set } from 'zod';
import { getLocal, saveLocal, clearLocal } from "../utils/localStore.js";
import { useUsuario } from '../contex/user-context.jsx';
import Swal from 'sweetalert2';

export default function Login() {

  const { register, handleSubmit, formState: { errors } } = useForm();
  
    const [loader, setLoader] = useState(false);
    const navigate = useNavigate()
    const { session } = useUsuario();

    const onSubmit = async (data) => {
    try {
      setLoader(true);
      const res = await axios.post(import.meta.env.VITE_API_URL + 'auth/login', data);
      const token = `Bearer ${res.data}`;
      saveLocal("token", token);
      await session(token);
      setLoader(false);
      navigate("/houses")
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: error.response?.data?.message    
      });
      setLoader(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <form className="w-full max-w-md bg-white p-8 rounded-lg shadow-md" onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-2xl font-semibold mb-6 text-center">Iniciar sesión</h1>

        <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
        <input
          type="email"
          {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
          placeholder="tu@ejemplo.com"
          required
          className="mt-1 mb-4 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <label className="block text-sm font-medium text-gray-700">Contraseña</label>
        <input
          type="password"
          placeholder="*******"
          {...register("password", { required: true, minLength: 8 })}
          required
          className="mt-1 mb-4 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {loader ? (
          <Loader size="h-6 w-6" />
        ) : (
          <button
            type="submit"
            className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-md transition"
          >
            Entrar
          </button>
        )}

        <div className="mt-4 text-center text-sm text-gray-600">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-indigo-600 hover:underline">
            Regístrate
          </Link>
        </div>
      </form>
    </div>
  )
}

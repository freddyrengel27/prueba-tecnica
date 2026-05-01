import React, { useEffect, useState } from 'react'

export default function UserModal({ open = false, onClose = () => {}, onSubmit = () => {}, initialData = null }) {
  const [names, setNames] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  useEffect(() => {
    if (initialData) {
      setNames(initialData.names || '')
      setEmail(initialData.email || '')
      setPassword(initialData.password || '')
    } else {
      setNames('')
      setEmail('')
      setPassword('')
    }
  }, [initialData, open])

  if (!open) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ names, email, password })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-lg shadow-lg z-10">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">{initialData ? 'Editar usuario' : 'Editar usuario'}</h3>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700">Cerrar</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombres</label>
              <input
                type="text"
                value={names}
                onChange={(e) => setNames(e.target.value)}
                placeholder="Nombres completos"
                required
                className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@ejemplo.com"
                required
                className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="******"
                required
                className="mt-1 w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-md border">Cancelar</button>
            <button type="submit" className="px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700">Guardar</button>
          </div>
        </form>
      </div>
    </div>
  )
}

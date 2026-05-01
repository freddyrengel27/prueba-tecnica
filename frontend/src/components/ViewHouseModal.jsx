import React from 'react'
import dayjs from 'dayjs'

export default function ViewHouseModal({ open = false, onClose = () => {}, data = null }) {
  if (!open || !data) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black opacity-40" onClick={onClose} />

      <div className="relative w-full max-w-lg bg-white rounded-lg shadow-lg z-10">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium">Detalle de la propiedad</h3>
            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700">Cerrar</button>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Dirección</label>
              <div className="mt-1 text-gray-900">{data.address}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Precio</label>
              <div className="mt-1 text-gray-900">{data.price}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Estado</label>
              <div className="mt-1 text-gray-900">{data.status?.name || data.status}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Creado</label>
              <div className="mt-1 text-gray-900">{data.createdAt ? dayjs(data.createdAt).format('DD/MM/YYYY') : '-'}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre</label>
              <div className="mt-1 text-gray-900">{data.user?.names || data.names || '-'}</div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <div className="mt-1 text-gray-900">{data.user?.email || data.email || '-'}</div>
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

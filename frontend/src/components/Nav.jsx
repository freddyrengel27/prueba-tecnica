import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUsuario } from '../contex/user-context'



export default function Nav() {

	const { logout } = useUsuario()

	const navigate = useNavigate()

	return (
		<nav className="bg-white border-b">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between h-16 items-center">
					<div className="flex items-center space-x-6">
						<Link to="/houses" className="text-gray-700 hover:text-indigo-600 font-medium">
							Propiedades
						</Link>
						<Link to="/users" className="text-gray-700 hover:text-indigo-600 font-medium">
							Users
						</Link>
					</div>

					<div>
						<button
							onClick={logout}
							className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md"
						>
							Cerrar sesión
						</button>
					</div>
				</div>
			</div>
		</nav>
	)
}

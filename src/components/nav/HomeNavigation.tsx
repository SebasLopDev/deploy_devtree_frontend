import { Link } from 'react-router-dom'

export default function HomeNavigation() {
  return (
    <>
        <nav className='flex gap-3'>

            <Link
                className='text-white hover:text-black border border-white  font-semibold text-xs px-6 py-2.5 rounded-lg hover:bg-gray-400  cursor-pointer transition-colors duration-300'
                to='/auth/login'
            >Iniciar sesión</Link>

            <Link
                className='bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white font-semibold text-xs px-6 py-2.5 rounded-lg cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)]'
                to='/auth/register'
            >Registrarse</Link>
            
            <a href="https://deploy-devtree-backend-jk5l.onrender.com/docs/" 
                target="_blank" 
                rel="noopener noreferrer" className='inline-block text-green-400 px-3 py-2.5 text-xs border border-green rounded-lg font-semibold cursor-pointer'>Swagger</a>
        </nav>
    
    </>
  )
}

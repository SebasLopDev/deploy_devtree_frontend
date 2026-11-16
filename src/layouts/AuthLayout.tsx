import { Outlet } from 'react-router-dom'
import { Toaster } from 'sonner'
import Logo from '../components/Logo'

export default function AuthLayout() {
  return (
    <div className="bg-slate-900 min-h-screen bg-no-repeat bg-cover bg-center bg-[url('/wave4.svg')] bg-fixed flex flex-col justify-center">
      <div className='w-full max-w-lg mx-auto pt-10 px-5 z-10'>
        <Logo/>
        <div className='py-10'>
          <Outlet />
        </div>
      </div>

      <Toaster
        position="top-right"        
        toastOptions={{
            classNames: {           
            success: '!text-green-600',// Solo para éxitos
            error: '!text-red-600',// Solo para errores
            
            },
        }}
      />
    </div>
  )
}

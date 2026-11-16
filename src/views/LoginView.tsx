import { Link, useNavigate } from 'react-router-dom'
import {useForm} from 'react-hook-form'
import ErrorMessage from '../components/ErrorMessage'
import { toast } from 'sonner'
import type { LoginForm } from '../types'
import api from '../config/axios'
import { isAxiosError } from 'axios'

export default function LoginView() {
    const navigate=useNavigate()

    const initialValues:LoginForm={
        email:'',
        password:''
    }

    const {register,handleSubmit,formState:{errors}}=useForm({defaultValues:initialValues})

    const handleLogin=async(formData:LoginForm)=>{
        try {            
            const {data}=await api.post(`/auth/login`,formData)            
            localStorage.setItem('AUTH_TOKEN',data)
            if(data){
                toast.success('Inicio de sesión correcto')
                navigate('/admin')
            }
            
        } catch (error) {
            if(isAxiosError(error) && error.response){
                toast.error(error.response.data.error)
            }
        }
    }
  return (
    <>    
        <h1 className='text-4xl text-white font-bold'>Iniciar Sesión</h1>   

        <form 
            onSubmit={handleSubmit(handleLogin)}
            className="bg-white px-5 py-7 rounded-lg space-y-10 mt-10"
            noValidate
        >
            <div className="grid grid-cols-1 space-y-3">
                <label htmlFor="email" className="text-2xl text-slate-500">E-mail</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email de Registro"
                    className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                    {...register("email", {
                        required: "El Email es obligatorio",
                        pattern: {
                            value: /\S+@\S+\.\S+/,
                            message: "E-mail no válido",
                        },
                    })}
                />
                {errors.email && (
                    <ErrorMessage>{errors.email.message}</ErrorMessage>
                )}
            </div>
            <div className="grid grid-cols-1 space-y-3">
                <label htmlFor="password" className="text-2xl text-slate-500">Password</label>
                <input
                    id="password"
                    type="password"
                    placeholder="Password de Registro"
                    className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                    {...register("password", {
                        required: "El Password es obligatorio",
                    })}
                />
                {errors.password && (
                    <ErrorMessage>{errors.password.message}</ErrorMessage>
                )}
            </div>

            <input
                type="submit"
                className="bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white px-6 py-2.5 cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)] p-3 text-lg w-full uppercase  rounded-lg font-bold "
                value='Iniciar Sesión'
            />
        </form>

        <nav className='mt-10'>
            <Link
                to="/auth/register"
                className='text-center text-white text-lg block'
            >
                ¿No tienes cuenta? Crea una aquí
            </Link>
        </nav>
    
    </>
  )
}

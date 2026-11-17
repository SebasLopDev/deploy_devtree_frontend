
import { useForm } from 'react-hook-form'
import slugify from 'react-slugify'
import { useMutation } from '@tanstack/react-query'
import ErrorMessage  from "../components/ErrorMessage"
import { searchByHandle } from '../api/DevTreeAPI'
import { Link } from 'react-router-dom'

export default function SearchForm() {
    const {register,handleSubmit,watch,formState:{errors}}=useForm({
        defaultValues:{
            handle:''
        }
    })

    const mutation=useMutation({
        mutationFn:searchByHandle
       
    })

    const handle=watch('handle')

    const handleSearch=()=>{
        const slug=slugify(handle)
         mutation.mutate(slug)
    }
  return (
    <>

        <form
            onSubmit={handleSubmit(handleSearch)}
            className="space-y-5">
            <div className="relative flex items-center  bg-gray-700 rounded-full px-2 text-white">
                <label
                htmlFor="handle"
                className='pl-2'
                > devtree.com/</label>
                <input
                type="text"
                id="handle"
                className="border-none bg-transparent p-2 focus:ring-0 flex-1 placeholder:text-gray-400"
                placeholder="elonmusk, zuck, jeffbezos"
                {...register("handle", {
                    required: "Un Nombre de Usuario es obligatorio",
                })}
                />

            </div>
            {errors.handle && (
                <ErrorMessage>{errors.handle.message}</ErrorMessage>
            )}

            <div className="mt-10 relative z-10">
                {mutation.isPending && <p className='text-center text-white'>Cargando...</p>}
                {mutation.error && <p className='text-center text-red-600 font-black'>{mutation.error.message}</p>}
                {mutation.data && <p className='text-center text-cyan-500 font-black'>
                    {mutation.data} ir a 
                <Link to={'/auth/register'} state={{handle:slugify(handle)}} > Registro</Link>   </p>}
            </div>

            <input
                type="submit"
                className="bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white px-6 py-2.5 cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)] p-3 text-lg w-full uppercase  rounded-full font-bold"
                value='Obtener mi DevTree'
            />
        </form>
        
    </>
    

    

  )
}

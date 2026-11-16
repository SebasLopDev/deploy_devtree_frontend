import { useForm } from "react-hook-form"
import { useQueryClient ,useMutation } from "@tanstack/react-query"
import ErrorMessage from "../components/ErrorMessage"
import type { ProfileForm, User } from "../types"
import { updateProfile, uploadImage } from "../api/DevTreeAPI"
import { toast } from "sonner"

export default function ProfileView() {
    const queryClient=useQueryClient()
    const data:User=queryClient.getQueryData(['user'])!

    const {register,handleSubmit,formState:{errors}}=useForm<ProfileForm>({defaultValues:{
        handle:data?.handle,
        description:data?.description
    }})

    const updateProfileMutation=useMutation({
        mutationFn:updateProfile,
        onError:(error)=>{
            toast.error(error.message)
        },
        onSuccess:(data)=>{
            //console.log('Todo Correcto')
            toast.success(data)            
            queryClient.invalidateQueries({queryKey:['user']})
        }
    })

    const uploadImageMutation=useMutation({
        mutationFn:uploadImage,
        onError:(error)=>{
            console.log(error.message)
            toast.error(error.message)
        },
        onSuccess:(data)=>{
           //console.log(data) 
           queryClient.setQueryData(['user'],(prevData:User)=>{
                return{                    
                    ...prevData,
                    image:data
                }
           })
        }
    })

    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        if(e.target.files){
            //console.log(e.target.files[0])
            uploadImageMutation.mutate(e.target.files[0])
        }
    }

    const handleUserProfileForm=(formData:ProfileForm)=>{
        const user:User=queryClient.getQueryData(['user'])!
        user.description=formData.description
        user.handle=formData.handle
        updateProfileMutation.mutate(user)
    }

    return (
        <form 
            className="bg-white/90 p-8 rounded-lg space-y-5"
            onSubmit={handleSubmit(handleUserProfileForm)}
        >
            <legend className="text-2xl text-slate-800 text-center">Editar Información</legend>
            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Handle:</label>
                <input
                    type="text"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="handle o Nombre de Usuario"
                    {...register('handle',{
                        required:"El Nombre de Usuario es obligatorio"
                    })}
                />
                {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="description"
                >Descripción:</label>
                <textarea
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="Tu Descripción"
                    {...register('description',{
                        required:"La Descripcion es obligatoria"
                    })}
                />
                {errors.description && <ErrorMessage>{errors.description.message}</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Imagen:</label>
                <input
                    id="image"
                    type="file"
                    name="handle"
                    className="border-none bg-slate-100 rounded-lg p-2 
                    file:mr-4 file:py-1.5 file:px-3
                    file:rounded-md file:border-0
                    file:text-xs file:font-semibold
                    file:bg-slate-700 file:text-white
                    hover:file:bg-slate-800 file:cursor-pointer cursor-pointer"
                    accept="image/*"
                    onChange={handleChange}
                />
            </div>

            <input
                type="submit"
                className="bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white px-6 py-2.5 cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)] p-3 text-lg w-full uppercase  rounded-lg font-bold "
                value='Guardar Cambios'
            />
        </form>
    )
}
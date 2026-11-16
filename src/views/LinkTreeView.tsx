import {useEffect, useState} from "react";
import { useMutation,useQueryClient } from "@tanstack/react-query";
import {social} from "../data/social";
import DevTreeInput from "../components/DevTreeInput";
import { isValidUrl } from "../utils";
import { toast } from "sonner";
import { updateProfile } from "../api/DevTreeAPI";
import type { SocialNetwork, User } from "../types";


export default function LinkTreeView() {
  const[devTreeLinks,setDevTreeLinks]=useState(social)

  const queryClient=useQueryClient()
  const user:User=queryClient.getQueryData(['user'])!

  const {mutate}=useMutation({
    mutationFn: updateProfile,
    onError:(error)=>{      
        toast.error(error.message)      
    },
    onSuccess:()=>{
      toast.success('Actualizado Correctamente')
    }
  })

  useEffect(()=>{
    const updatedData=devTreeLinks.map(item=>{
      const userlink=JSON.parse(user.links).find((link:SocialNetwork)=>link.name===item.name)
      if(userlink){
        return {...item,url:userlink.url,enabled:userlink.enabled}
      }
      return item
      
    })
    setDevTreeLinks(updatedData)
  },[])

  
  const handleUrlChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const updatedLinks=devTreeLinks.map(link=>link.name==e.target.name?{...link,url:e.target.value}:link)
    setDevTreeLinks(updatedLinks)
    
  }

  //const links:SocialNetwork[]=JSON.parse(user.links)

  const handleEnableLink=(socialNetwork:string)=>{
    const updatedLinks=devTreeLinks.map(link=>{
      if(link.name==socialNetwork){
        if(isValidUrl(link.url)){
          return {...link,enabled:!link.enabled}
        }else{
          toast.error('Url no válida')
        }
      }
      return link
    })
    setDevTreeLinks(updatedLinks)

    const currentUser = queryClient.getQueryData<User>(['user'])!
    const links: SocialNetwork[] = JSON.parse(currentUser.links)

    let updatedItems:SocialNetwork[]=[]
    const selectedSocialNetwork=updatedLinks.find(link=>link.name===socialNetwork)
    if(selectedSocialNetwork?.enabled){
      const id=links.filter(link=>link.id>0).length+1
      if(links.some(link=>link.name===socialNetwork)){
        updatedItems=links.map(link=>{
          if(link.name===socialNetwork){
            return{
              ...link,
              enabled:true,
              id:id
            }
          }else{
            return link
          }
        })
      }else{

        const newItem={
          ...selectedSocialNetwork,
          id:id
        }
        updatedItems=[...links,newItem]
      }
    }else{
      const indexToUpdate=links.findIndex(link=>link.name===socialNetwork)
      updatedItems=links.map(link=>{
        if(link.name===socialNetwork){
          return{
            ...link,
            id:0,
            enabled:false
          }
        }else if(link.id>indexToUpdate && (indexToUpdate!==0 && link.id===1)){
          return{
            ...link,
            id:link.id-1
          }
        }
        else{
          return link
        }
      })
      
    }
    

    //Almacenar en la base de datos
    queryClient.setQueryData(['user'],(prevData:User)=>{
      return {
        ...prevData,
        links:JSON.stringify(updatedItems)
      }
    })
  }
  return (
    <>
      <div className="space-y-5">
        {devTreeLinks.map(item=>(
          <DevTreeInput
            key={item.name}
            item={item}
            handleUrlChange={handleUrlChange}
            handleEnableLink={handleEnableLink}
          />
        ))}

        <button
          className="bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white px-6 py-2.5 cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)] p-3 text-lg w-full uppercase  rounded-lg font-bold"
          onClick={() => {
            const current = queryClient.getQueryData<User>(['user'])!           
            mutate(current)
          }}
        >Guardar Cambios</button>

      </div>
    </>
  )
}
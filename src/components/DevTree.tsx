import { Link, Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { DndContext,type DragEndEvent, closestCenter} from '@dnd-kit/core';
import {SortableContext, verticalListSortingStrategy,arrayMove} from '@dnd-kit/sortable'

import NavigationTabs from "../components/NavigationTabs";
import type { SocialNetwork, User } from "../types"
import { useEffect, useState } from "react";
import DevTreeLink from "./DevTreeLink";
import { useQueryClient } from "@tanstack/react-query";
import Header from "../views/Header";


type DevTreeProps={
    data:User
}

export default function DevTree({data}:DevTreeProps) {
    const [enabledLinks,setEnbleLinks]=useState<SocialNetwork[]>(JSON.parse(data.links).filter((item:SocialNetwork)=>item.enabled))

    useEffect(()=>{
        setEnbleLinks(JSON.parse(data.links).filter((item:SocialNetwork)=>item.enabled))
    },[data])

    const queryClient=useQueryClient()
    const handleDragEnd=(e:DragEndEvent)=>{
        const {active,over}=e
        if(over && over.id){

            const prevIndex=enabledLinks.findIndex(link=>link.id===active.id)
            const newIndex=enabledLinks.findIndex(link=>link.id===over.id)

            const order=arrayMove(enabledLinks,prevIndex,newIndex)

            setEnbleLinks(order)
            const disabledLinks:SocialNetwork[]=JSON.parse(data.links).filter((item:SocialNetwork)=>!item.enabled)

            const links=[...order,...disabledLinks]

            queryClient.setQueryData(['user'],(prevData:User)=>{
                return {
                    ...prevData,
                    links:JSON.stringify(links)
                }
            })
        }
    }
    
  return (
         <>
            <Header/>
            <div className="min-h-screen bg-no-repeat bg-cover bg-center bg-[url('/wave4.svg')] bg-fixed flex flex-col justify-center">             
                
                <div className="min-h-screen py-10 md:px-3">
                    <main className="mx-auto max-w-5xl p-5 md:p-0">

                        <NavigationTabs/>
                        <div className="flex justify-end">
                            <Link 
                                className="font-bold text-right text-white text-2xl"
                                to={`/${data.handle}`}
                                target="_blank"
                                rel="noreferrer noopener"
                            >Visitar Mi Perfil: /{data?.handle}</Link>
                        </div>

                        <div className="flex flex-col md:flex-row gap-10 mt-10">
                            <div className="flex-1 ">
                                <Outlet />
                            </div>
                            <div className="w-full md:w-96 bg-slate-800 rounded-lg px-5 py-10 space-y-6">
                                <p className="text-4xl text-center text-white">{data.handle}</p>

                                {data.image && 
                                    <img src={data.image} alt="Imagen Perfil" className="mx-auto max-w-60"/>
                                }
                                <p className="text-center text-lg font-black text-white">{data.description}</p>

                                <DndContext
                                    collisionDetection={closestCenter}
                                    onDragEnd={handleDragEnd}
                                
                                >

                                    <div className="mt-20 flex flex-col gap-5">
                                        <SortableContext
                                            items={enabledLinks}
                                            strategy={verticalListSortingStrategy}
                                        >

                                            {enabledLinks.map(link=>(
                                                <DevTreeLink
                                                    key={link.name}
                                                    link={link}
                                                />
                                            ))}
                                        </SortableContext>

                                    </div>
                                </DndContext>



                            </div>
                        </div>
                    </main>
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
        </>
  )
}

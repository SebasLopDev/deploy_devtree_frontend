import { GoPeople } from "react-icons/go";
import { FiLink } from "react-icons/fi";
import { AiOutlineSafety } from "react-icons/ai";
import SearchForm from "../components/SearchForm";
import Header from "./Header";


export default function HomeView() {
  return (
    <>
        <Header/>
        <main className="min-h-screen overflow-x-hidden  bg-no-repeat bg-cover bg-center bg-[url('/wave4.svg')] bg-fixed">
            <div className="max-w-5xl mx-auto pt-10 px-5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-10">
                    
                    <div className="md:w-1/2 space-y-5">
                        <h1 className="text-white text-5xl md:text-6xl font-black">
                            Todas tus <span className="inline-block bg-linear-to-r from-[#00A3FF] to-[#9661f3] bg-clip-text [-webkit-background-clip:text] text-transparent">Redes Sociales</span> en un enlace
                        </h1>

                        <p className="text-white text-xl">
                            Únete a más de 200 mil desarrolladores, creadores y profesionales que ya comparten sus redes sociales, perfil de TikTok, Facebook, Instagram, Youtube, GitHub y más.
                        </p>

                        <SearchForm/>
                        <div className="flex justify-around mt-10">

                            <div className="flex gap-3">
                                <GoPeople size={30} color='white'/>
                                <div>
                                    <h2 className="text-lg font-bold text-white">200K+</h2>
                                    <p className="text-white">Usuarios</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <FiLink size={30} color='white'/>
                                <div>
                                    <h2 className="text-lg font-bold text-white">1M+</h2>
                                    <p className="text-white">Enlaces creativos</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <AiOutlineSafety size={30} color='white'/>
                                <div>
                                    <h2 className="text-lg font-bold text-white">100%</h2>
                                    <p className="text-white">Seguro</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2 flex justify-center">
                        <img 
                            src="/imagen_principal.png" 
                            alt="Vista previa de perfil con enlaces a redes sociales" 
                            className="w-[650px] lg:w-[880px] max-w-none h-auto"
                        />
                    </div>

                </div>
            </div>
        </main>
    </>
  )
}

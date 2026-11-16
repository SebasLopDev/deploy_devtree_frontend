
import { useQueryClient } from "@tanstack/react-query"
export default function AdminNavigation() {
    const queryClient=useQueryClient()
    const logout=()=>{
        localStorage.removeItem('AUTH_TOKEN')
        queryClient.invalidateQueries({queryKey:['user']})
    }
  return (
    <button
        className="bg-linear-to-r from-[#00A3FF] to-[#8D4BFF] hover:from-[#008be3] hover:to-[#7733ff] text-white font-semibold text-xs px-6 py-2.5 rounded-lg cursor-pointer transition-colors duration-300 shadow-[0_4px_15px_rgba(141,75,255,0.25)]"
        onClick={logout}
    >
        Cerrar Sesión
    </button>
  )
}

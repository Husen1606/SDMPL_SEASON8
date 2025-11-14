"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { createBrowserClient } from "@supabase/ssr"
import { LogOut } from "lucide-react"
import { toast } from "sonner"

export default function AdminLogout() {
  const router = useRouter()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      toast.success("Logged out successfully")
      router.push("/admin/login")
    } catch (error) {
      toast.error("Error logging out")
    }
  }

  return (
    <Button onClick={handleLogout} variant="ghost" size="sm" className="text-gray-300 hover:text-white gap-2">
      <LogOut size={20} />
      <span className="hidden sm:inline">Logout</span>
    </Button>
  )
}

"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface UPIItem {
  id: string
  upi_id: string
}

export default function ManageUPIPage() {
  const [upiList, setUpiList] = useState<UPIItem[]>([])
  const [newUPI, setNewUPI] = useState("")
  const [loading, setLoading] = useState(false)

  // Fetch list
  async function loadUPI() {
    try {
      const res = await fetch("/api/upi")
      const json = await res.json()
      if (json.error) throw new Error(json.error)

      setUpiList(json.data)
    } catch (e: any) {
      toast.error("Failed to load UPI IDs")
    }
  }

  useEffect(() => {
    loadUPI()
  }, [])

  // Add UPI
  async function handleAdd() {
    if (!newUPI.trim()) return toast.error("Enter a UPI ID")

    setLoading(true)
    try {
      const res = await fetch("/api/upi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ upi_id: newUPI.trim() }),
      })

      if (!res.ok) throw new Error("Failed to add")

      toast.success("UPI added")
      setNewUPI("")
      loadUPI()
    } catch {
      toast.error("Error adding UPI ID")
    }
    setLoading(false)
  }

  // Delete
  async function handleDelete(id: string) {
    if (!confirm("Delete this UPI ID?")) return

    try {
      const res = await fetch(`/api/upi/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed")

      toast.success("UPI deleted")
      loadUPI()
    } catch {
      toast.error("Error deleting")
    }
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">

      <Card className="border border-gray-300 shadow">
        <CardHeader>
          <CardTitle className="text-xl font-bold">Manage UPI IDs</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* Add UPI */}
          <div className="flex gap-3">
            <Input
              placeholder="Enter UPI ID…"
              value={newUPI}
              onChange={(e) => setNewUPI(e.target.value)}
            />
            <Button
              disabled={loading}
              onClick={handleAdd}
              className="bg-black text-white"
            >
              Add
            </Button>
          </div>

          {/* List */}
          <div className="space-y-3">
            {upiList.length === 0 ? (
              <p className="text-gray-500">No UPI IDs added yet.</p>
            ) : (
              upiList.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border p-3 rounded-lg bg-gray-50"
                >
                  <span className="font-medium">{item.upi_id}</span>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

    </div>
  )
}

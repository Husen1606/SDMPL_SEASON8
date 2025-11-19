"use client"

import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Trash2, ChevronDown, ChevronUp } from "lucide-react"

type SectionKey = "addUtr" | "adminList" | "studentList";

export default function UpdateStatusPage() {
  const [utr, setUtr] = useState("")
  const [loading, setLoading] = useState(false)

  const [adminList, setAdminList] = useState<any[]>([])
  const [studentList, setStudentList] = useState<any[]>([])

  // All sections open by default
  const [open, setOpen] = useState<Record<SectionKey, boolean>>({
    addUtr: true,
    adminList: true,
    studentList: true,
  })

  const toggle = (section: SectionKey) => {
    setOpen((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const fetchData = async () => {
    const r1 = await fetch("/api/admin/status-list")
    const r2 = await fetch("/api/admin/admin-utrs")

    const d1 = await r1.json()
    const d2 = await r2.json()

    if (d1.success) setStudentList(d1.data)
    if (d2.success) setAdminList(d2.data)
  }

  useEffect(() => {
    fetchData()
  }, [])

  // -------- ADD UTR --------
  const handleSubmit = async () => {
    if (!utr || utr.length !== 12) {
      alert("Enter a valid 12-digit UTR")
      return
    }

    setLoading(true)

    const res = await fetch("/api/admin/add-utr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ admin_utr: utr }),
    })

    const data = await res.json()
    setLoading(false)

    if (!data.success) {
      alert(data.error)
      return
    }

    alert(`UTR added → Status: ${data.status}`)
    setUtr("")
    fetchData()
  }

  // -------- DELETE --------
  const deleteUtr = async (id: number) => {
    if (!confirm("Delete this UTR?")) return

    const res = await fetch("/api/admin/delete-utr", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })

    const data = await res.json()
    if (data.success) fetchData()
    else alert("Failed to delete")
  }

  return (
    <div className="p-4 max-w-5xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold text-black text-center">
        Payment Verification Panel
      </h1>

      {/* -------------------------------------- */}
      {/* SECTION 1 — ADD UTR */}
      {/* -------------------------------------- */}
      <Card className="border shadow-sm">
        <div
          className="flex justify-between items-center p-4 cursor-pointer border-b"
          onClick={() => toggle("addUtr")}
        >
          <h2 className="text-lg font-semibold">Add UTR for Verification</h2>
          {open.addUtr ? <ChevronUp /> : <ChevronDown />}
        </div>

        {open.addUtr && (
          <CardContent className="space-y-4 p-6">

            <Input
              value={utr}
              maxLength={12}
              onChange={(e) => setUtr(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 12-digit UTR"
              className="h-12"
            />

            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-black text-white h-12"
            >
              {loading ? "Verifying..." : "Verify UTR"}
            </Button>

          </CardContent>
        )}
      </Card>

      {/* -------------------------------------- */}
      {/* SECTION 2 — ADMIN UTR LIST */}
      {/* -------------------------------------- */}
      <Card className="border shadow-sm">
        <div
          className="flex justify-between items-center p-4 cursor-pointer border-b"
          onClick={() => toggle("adminList")}
        >
          <h2 className="text-lg font-semibold">UTRs Entered by Admin</h2>
          {open.adminList ? <ChevronUp /> : <ChevronDown />}
        </div>

        {open.adminList && (
          <CardContent className="p-4">

            {adminList.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No UTRs entered yet.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {adminList.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border p-3 rounded-lg bg-white shadow-sm"
                  >
                    <div>
                      <p className="font-mono text-lg">{item.admin_utr}</p>
                      <span
                        className={`px-3 py-1 rounded text-white text-xs ${
                          item.status === "match" ? "bg-green-600" : "bg-red-600"
                        }`}
                      >
                        {item.status.toUpperCase()}
                      </span>
                    </div>

                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteUtr(item.id)}
                      className="flex gap-1"
                    >
                      <Trash2 size={16} />
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            )}

          </CardContent>
        )}
      </Card>

      {/* -------------------------------------- */}
      {/* SECTION 3 — STUDENTS STATUS */}
      {/* -------------------------------------- */}
      <Card className="border shadow-sm">
        <div
          className="flex justify-between items-center p-4 cursor-pointer border-b"
          onClick={() => toggle("studentList")}
        >
          <h2 className="text-lg font-semibold">Students Payment Status</h2>
          {open.studentList ? <ChevronUp /> : <ChevronDown />}
        </div>

        {open.studentList && (
          <CardContent className="p-4 space-y-3">

            {studentList.length === 0 ? (
              <p className="text-gray-500 text-center py-4">
                No registrations found.
              </p>
            ) : (
              <div className="space-y-3">
                {studentList.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 border rounded-lg shadow-sm flex justify-between items-center bg-white"
                  >
                    <div>
                      <p className="font-semibold text-lg">{item.name}</p>
                      <p className="text-gray-700 text-sm">Phone: {item.phone}</p>
                      <p className="text-gray-700 text-sm">UTR: {item.utr}</p>
                    </div>

                    <span
                      className={`px-3 py-1 rounded text-white text-xs ${
                        item.payment_status === "success"
                          ? "bg-green-600"
                          : "bg-orange-600"
                      }`}
                    >
                      {item.payment_status.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            )}

          </CardContent>
        )}
      </Card>

    </div>
  )
}

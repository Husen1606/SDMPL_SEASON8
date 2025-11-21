"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { toast } from "sonner";

export default function CheckStatusPage() {
  const [utr, setUtr] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async () => {
    if (!utr.trim() || utr.length !== 12) {
      toast.error("Please enter a valid 12-digit UTR number");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/check-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ utr }),
      });

      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error || "Something went wrong");
        return;
      }

      setResult(json.data);
    } catch (err) {
      toast.error("Unable to fetch status");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-xl mx-auto px-4 py-12 sm:py-20">
        <Card className="border border-gray-300 shadow-lg">
          <CardContent className="pt-10 pb-10 space-y-8">

            <h1 className="text-3xl font-bold text-center">Check Payment Status</h1>

            <div className="space-y-4">
              <label className="font-medium">Enter your UTR Number</label>
              <Input
                maxLength={12}
                placeholder="Enter 12-digit UTR"
                value={utr}
                onChange={(e) =>
                  setUtr(e.target.value.replace(/\D/g, ""))
                }
              />

              <Button
                onClick={handleCheck}
                disabled={loading}
                className="w-full bg-black text-white py-6"
              >
                {loading ? "Checking..." : "Check Status"}
              </Button>
            </div>

            {/* Show Results */}
            {result && (
              <div className="mt-8 border rounded-lg p-6 bg-gray-50 space-y-3">
                <p><b>Name:</b> {result.name}</p>
                <p><b>UTR:</b> {result.utr}</p>

                <p>
                  <b>Status:</b>{" "}
                  <span
                    className={
                      result.payment_status === "Verified"
                        ? "text-green-700 font-semibold"
                        : result.payment_status === "Rejected"
                        ? "text-red-700 font-semibold"
                        : "text-yellow-700 font-semibold"
                    }
                  >
                    {result.payment_status}
                  </span>
                </p>
              </div>
            )}

            {result === null && !loading && (
              <p className="text-center text-sm text-gray-500">
                Enter your UTR to view your registration status
              </p>
            )}
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  );
}
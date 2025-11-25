"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();

  const AMOUNT = 120;

  const [upiList, setUpiList] = useState<string[]>([]);
  const [loadingSettings, setLoadingSettings] = useState(true);

  // Fetch UPI IDs
  useEffect(() => {
    async function fetchUPI() {
      try {
        const res = await fetch("/api/get-settings");
        const json = await res.json();
        if (json.error) throw new Error(json.error);

        setUpiList(json.upi_ids.map((row: any) => row.upi_id));
      } catch {
        toast.error("Failed to load UPI IDs");
      }
      setLoadingSettings(false);
    }
    fetchUPI();
  }, []);

  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [utrSectionVisible, setUtrSectionVisible] = useState(false);
  const [utr, setUtr] = useState("");
  const [confirmUtr, setConfirmUtr] = useState("");
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(
    null
  );

  const [formData, setFormData] = useState({
    name: "",
    usn: "",
    phone: "",
    year: "",
    department: "",
    previously_played: "",
    played_for_team: "",
    player_image: "",
    player_role: "",
    batting_style: "",
    bowling_style: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "usn") {
      setFormData((prev) => ({ ...prev, [name]: value.toUpperCase() }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const MAX_PHOTO_SIZE = 1.5 * 1024 * 1024;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > MAX_PHOTO_SIZE) {
      toast.error("Image must be less than 1.5 MB");
      setSelectedFile(null);
      setImagePreview(null);
      e.target.value = "";  // CLEAR the input box
      return;
    }

    if (!file.type.startsWith("image/")) {
      toast.error("Invalid image file");
      setSelectedFile(null);
      setImagePreview(null);
      e.target.value = "";  // CLEAR the input box
      return;
    }

    setSelectedFile(file);

    const reader = new FileReader();
    reader.onload = (event) => setImagePreview(event.target?.result as string);
    reader.readAsDataURL(file);
  };


  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return toast.error("Enter your name"), false;
    if (formData.name.trim().length < 2) return toast.error("Name too short"), false;
    if (!/^[a-zA-Z\s]+$/.test(formData.name.trim())) return toast.error("Invalid name"), false;

    if (!formData.usn.trim()) return toast.error("Enter USN"), false;
    if (!/^(?:[0-9][A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{3}|[0-9]{2}[A-Z]{2}[0-9]{4})$/.test(formData.usn.trim()))
      return toast.error("Invalid USN format"), false;


    if (!/^[6-9]\d{9}$/.test(formData.phone)) return toast.error("Invalid phone"), false;

    if (!formData.year) return toast.error("Select year"), false;
    if (!formData.department) return toast.error("Select department"), false;

    if (!formData.previously_played) return toast.error("Select played before"), false;

    if (formData.previously_played === "Yes" && !formData.played_for_team)
      return toast.error("Select team"), false;

    if (!selectedFile && !formData.player_image)
      return toast.error("Upload image"), false;

    if (!formData.player_role) return toast.error("Select player role"), false;

    if (
      (formData.player_role === "Batsman" || formData.player_role === "All Rounder") &&
      !formData.batting_style
    ) return toast.error("Select batting style"), false;

    if (
      (formData.player_role === "Bowler" || formData.player_role === "All Rounder") &&
      !formData.bowling_style
    ) return toast.error("Select bowling style"), false;

    // 🔥 FIX: Payment screenshot required
    if (!paymentScreenshot) return toast.error("Upload payment screenshot"), false;

    return true;
  };


  const validateUTR = () => {
    const utrClean = utr.trim();
    const confirmClean = confirmUtr.trim();

    if (!/^\d{12}$/.test(utrClean)) {
      toast.error("UTR must be exactly 12 digits");
      return false;
    }

    if (utrClean !== confirmClean) {
      toast.error("UTR numbers must match");
      return false;
    }

    if (!paymentScreenshot)
      return toast.error("Upload payment screenshot"), false;

    return true;
  };

  const uploadImage = async (file: File, usn: string): Promise<string> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("usn", usn);

    const res = await fetch("/api/upload-image", { method: "POST", body: fd });
    if (!res.ok) throw new Error("Image upload failed");

    const data = await res.json();
    return data.url;
  };

  const qrImages = [
    { upi: "sammedshiraguppi@axl", img: "/sammedshiraguppi@axl.jpg" },
    { upi: "9980177959@ybl", img: "/9980177959@ybl.jpg" },
    { upi: "9686108430@ybl", img: "/9686108430@ybl.jpg" }, // MUST ALWAYS BE SECOND
  ];

  const specialUPI = "9686108430@ybl";

  const matchedQR = qrImages.filter(qr => upiList.includes(qr.upi));

  const reorderedQR = matchedQR.sort((a, b) => {
    if (a.upi === specialUPI) return 1;   // push to preferred position
    if (b.upi === specialUPI) return -1;
    return 0;
  });


  const handleSave = async () => {
    if (!validateForm()) return;
    if (!validateUTR()) return;

    setLoading(true);

    try {
      let imageUrl = formData.player_image;
      let screenshotUrl = null;

      if (selectedFile) {
        setUploadingImage(true);
        imageUrl = await uploadImage(selectedFile, formData.usn);
        setUploadingImage(false);
      }

      if (paymentScreenshot) {
        const fd = new FormData();
        fd.append("file", paymentScreenshot);
        fd.append("usn", formData.usn);

        const ssRes = await fetch("/api/upload-screenshot", {
          method: "POST",
          body: fd,
        });

        if (!ssRes.ok) throw new Error("Failed to upload screenshot");

        const ssData = await ssRes.json();
        screenshotUrl = ssData.url;
      }

      const res = await fetch("/api/save-registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          player_image: imageUrl,
          utr,
          payment_screenshot: screenshotUrl,
        }),
      });

      if (!res.ok) throw new Error("Failed to save registration");

      toast.success("Registration successful!");
      router.push(`/success?utr=${utr}`);
    } catch (err: any) {
      toast.error(err.message || "Error while saving");
    }

    setLoading(false);
  };

  const years = ["1", "2", "3", "4"];
  const departments = ["CSE", "ECE", "ME", "CIVIL", "EEE", "AIML", "ISE", "CHEM"];
  const playedBefore = ["Yes", "No"];
  const teams = [
    "SDM Titans",
    "RCD",
    "SDM Mavericks",
    "SKR",
    "SDM Panthers",
    "SDM Hunterz"
  ];
  const batStyles = ["Right Handed", "Left Handed"];
  const bowlStyles = ["Right Arm", "Left Arm"];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <Card className="border border-gray-300 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-black to-gray-900 text-white rounded-t-lg py-8 px-6">
            <CardTitle className="text-3xl sm:text-4xl font-bold text-center tracking-tight">
              SDMPL Season 8 Registration
            </CardTitle>
          </CardHeader>

          <CardContent className="pt-8">
            <form className="space-y-6">
              {/* IMAGE UPLOAD */}
              <div className="space-y-2 border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
                <Label className="text-base font-medium">Player Image *</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                />
                {imagePreview && (
                  <img
                    src={imagePreview}
                    className="w-full max-w-xs mt-3 rounded-lg border"
                  />
                )}
              </div>

              {/* NAME + USN */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name *</Label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>USN *</Label>
                  <Input
                    name="usn"
                    maxLength={10}
                    value={formData.usn}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              {/* PHONE + YEAR */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Phone *</Label>
                  <Input
                    name="phone"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <Label>Year *</Label>
                  <Select
                    value={formData.year}
                    onValueChange={(v) => handleSelectChange("year", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select year" />
                    </SelectTrigger>
                    <SelectContent>
                      {years.map((y) => (
                        <SelectItem key={y} value={y}>
                          {y}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* DEPARTMENT + PLAYED BEFORE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Department *</Label>
                  <Select
                    value={formData.department}
                    onValueChange={(v) => handleSelectChange("department", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((d) => (
                        <SelectItem key={d} value={d}>
                          {d}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Previously Played *</Label>
                  <Select
                    value={formData.previously_played}
                    onValueChange={(v) =>
                      handleSelectChange("previously_played", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      {playedBefore.map((p) => (
                        <SelectItem key={p} value={p}>
                          {p}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {formData.previously_played === "Yes" && (
                <div className="space-y-2 bg-gray-50 border-l-4 border-black p-4 rounded">
                  <Label>Played for Team *</Label>
                  <Select
                    value={formData.played_for_team}
                    onValueChange={(v) =>
                      handleSelectChange("played_for_team", v)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select team" />
                    </SelectTrigger>
                    <SelectContent>
                      {teams.map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* PLAYER ROLE */}
              <div>
                <Label>Player Role *</Label>
                <Select
                  value={formData.player_role}
                  onValueChange={(v) => handleSelectChange("player_role", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Batsman">Batsman</SelectItem>
                    <SelectItem value="Bowler">Bowler</SelectItem>
                    <SelectItem value="All Rounder">All Rounder</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* BATTING STYLE */}
              {(formData.player_role === "Batsman" ||
                formData.player_role === "All Rounder") && (
                  <div>
                    <Label>Batting Style *</Label>
                    <Select
                      value={formData.batting_style}
                      onValueChange={(v) =>
                        handleSelectChange("batting_style", v)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select batting style" />
                      </SelectTrigger>
                      <SelectContent>
                        {batStyles.map((b) => (
                          <SelectItem key={b} value={b}>
                            {b}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

              {/* BOWLING STYLE */}
              {(formData.player_role === "Bowler" ||
                formData.player_role === "All Rounder") && (
                  <div>
                    <Label>Bowling Style *</Label>
                    <Select
                      value={formData.bowling_style}
                      onValueChange={(v) =>
                        handleSelectChange("bowling_style", v)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select bowling style" />
                      </SelectTrigger>
                      <SelectContent>
                        {bowlStyles.map((b) => (
                          <SelectItem key={b} value={b}>
                            {b}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

              {/* FEE */}
              <div className="bg-gray-100 border p-4 rounded-lg">
                <div className="flex justify-between text-lg">
                  <span>Registration Fee:</span>
                  <b>₹{AMOUNT}</b>
                </div>
              </div>

              {/* SHOW UPI IDs */}
              <div className="space-y-4 border p-4 rounded-lg bg-gray-50">
                <Label className="text-lg font-medium">
                  Pay to any of these UPI IDs
                </Label>

                {upiList.length === 0 ? (
                  <p className="text-sm text-gray-600">Loading UPI IDs...</p>
                ) : (
                  <div className="space-y-4">

                    {reorderedQR.map((item, index) => (
                      <div
                        key={index}
                        className="p-4 bg-white border rounded-lg space-y-3"
                      >
                        {/* UPI + Copy Button */}
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{item.upi}</span>
                          <button
                            type="button"
                            className="px-3 py-1 bg-black text-white text-sm rounded"
                            onClick={() => {
                              navigator.clipboard.writeText(item.upi);
                              toast.success("UPI ID Copied!");
                            }}
                          >
                            Copy
                          </button>
                        </div>

                        {/* QR CODE based on matched and reordered image */}
                        <div className="flex flex-col items-center mt-2">
                          <p className="text-sm font-medium mb-1">Scan & Pay</p>
                          <img
                            src={item.img}
                            alt={`QR for ${item.upi}`}
                            className="w-48 h-48 border rounded-lg shadow object-cover"
                          />
                        </div>
                      </div>
                    ))}


                  </div>
                )}

                <div className="flex items-center justify-between p-3 bg-white border rounded-lg">
                  <span className="font-medium">Amount: ₹{AMOUNT}</span>
                  <button
                    type="button"
                    className="px-3 py-1 bg-black text-white text-sm rounded"
                    onClick={() => {
                      navigator.clipboard.writeText(AMOUNT.toString());
                      toast.success("Amount Copied!");
                    }}
                  >
                    Copy
                  </button>
                </div>

                <p className="text-sm text-gray-600">
                  After paying, click Payment Done and upload screenshot.
                </p>
              </div>

              {/* PAYMENT DONE BUTTON */}
              <Button
                type="button"
                onClick={() => setUtrSectionVisible(true)}
                className="w-full bg-black text-white text-lg py-6"
              >
                Payment Done
              </Button>

              {/* UTR & SCREENSHOT SECTION */}
              {utrSectionVisible && (
                <div className="space-y-4 p-4 border rounded-lg bg-gray-50">
                  {/* Screenshot */}
                  <div>
                    <Label>Upload Payment Screenshot *</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        if (file.size > 1.5 * 1024 * 1024) {
                          toast.error("Screenshot must be less than 1.5 MB");
                          setPaymentScreenshot(null);
                          setScreenshotPreview(null);
                          e.target.value = "";  // clear file input
                          return;
                        }

                        if (!file.type.startsWith("image/")) {
                          toast.error("Invalid screenshot file");
                          setPaymentScreenshot(null);
                          setScreenshotPreview(null);
                          e.target.value = "";  // clear file input
                          return;
                        }

                        setPaymentScreenshot(file);

                        const reader = new FileReader();
                        reader.onload = (ev) => setScreenshotPreview(ev.target?.result as string);
                        reader.readAsDataURL(file);
                      }}

                    />
                    {screenshotPreview && (
                      <img
                        src={screenshotPreview}
                        className="w-full max-w-xs mt-3 rounded-lg border object-cover"
                      />
                    )}
                  </div>

                  {/* UTR */}
                  <div>
                    <Label>UTR Number *</Label>
                    <Input
                      maxLength={12}
                      value={utr}
                      onChange={(e) =>
                        setUtr(e.target.value.replace(/\D/g, ""))
                      }
                    />
                  </div>

                  <div>
                    <Label>Confirm UTR Number *</Label>
                    <Input
                      maxLength={12}
                      value={confirmUtr}
                      onChange={(e) =>
                        setConfirmUtr(e.target.value.replace(/\D/g, ""))
                      }
                    />
                  </div>

                  <Button
                    type="button"
                    disabled={loading}
                    onClick={handleSave}
                    className="w-full bg-green-700 text-white py-4"
                  >
                    {loading ? "Saving..." : "Submit Registration"}
                  </Button>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  );
}

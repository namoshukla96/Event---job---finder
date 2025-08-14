import React, { useState } from "react";
import { FaCamera, FaPaperclip } from "react-icons/fa";

export default function FileUploadUI() {
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [pdfFileName, setPdfFileName] = useState("");

  // Handle avatar image selection
  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = () => setAvatarPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Handle PDF selection
  const handlePDFChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setPdfFileName(file.name);
    }
  };

  return (
    <div className="flex flex-col items-center p-4">
      {/* Avatar container */}
      <div className="relative">
        <img
          src={avatarPreview || "https://via.placeholder.com/150"}
          alt="Avatar"
          className="w-32 h-32 rounded-full object-cover border"
        />
        <label
          htmlFor="avatarUpload"
          className="absolute bottom-0 right-0 bg-gray-700 text-white p-2 rounded-full cursor-pointer"
        >
          <FaCamera />
        </label>
        <input
          type="file"
          id="avatarUpload"
          accept="image/*"
          className="hidden"
          onChange={handleAvatarChange}
        />
      </div>

      {/* PDF Upload */}
      <div className="mt-6 flex items-center gap-2">
        <label
          htmlFor="pdfUpload"
          className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded cursor-pointer"
        >
          <FaPaperclip />
          {pdfFileName ? pdfFileName : "Attach PDF"}
        </label>
        <input
          type="file"
          id="pdfUpload"
          accept="application/pdf"
          className="hidden"
          onChange={handlePDFChange}
        />
      </div>
    </div>
  );
}

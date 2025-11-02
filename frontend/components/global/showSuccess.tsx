"use client";

import { toast } from "react-hot-toast";

const showSuccess = (message: string) => {
  toast.success(message, {
    position: "top-right",
    style: {
      background: "#10b981", // green-500
      color: "#fff",
      fontWeight: 500,
    },
  });
};

export default showSuccess;
"use client";

import { toast } from "react-hot-toast";

const showError = (message: string) => {
  toast.error(message, {
    position: "top-right",
    style: {
      background: "#ef4444", // red-500
      color: "#fff",
      fontWeight: 500,
    },
  });
};
export default showError;
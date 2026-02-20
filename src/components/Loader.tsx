"use client";

import { useLoader } from "@/context/LoaderContext";

export default function Loader() {
  const { loading } = useLoader();

  if (!loading) return null;

  return (
    <div>
      <div style={spinnerStyle}>Loading...</div>
    </div>
  );
}



const spinnerStyle: React.CSSProperties = {
  background: "purple",
  color:"white",
  padding: "20px 40px",
  borderRadius: "8px",
};

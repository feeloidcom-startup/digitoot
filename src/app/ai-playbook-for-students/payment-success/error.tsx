"use client";
import { useEffect } from "react";
export default function PaymentSuccessError({reset}:{error:Error & {digest?:string};reset:()=>void}) {
  useEffect(()=>{ const id=new URLSearchParams(window.location.search).get("orderId") || ""; window.location.replace(`/ai-playbook-for-students/payment-success-backup${id ? `?orderId=${encodeURIComponent(id)}` : ""}`); },[]);
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24,fontFamily:"Arial,sans-serif",color:"#101d38"}}><p>Opening secure payment recovery page… <button onClick={reset}>Retry</button></p></main>;
}
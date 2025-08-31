"use client"
import { useTheme } from 'next-themes'
import React from 'react'

export default function SMLOGO() {
  const [logoURL,setLogoURL]=React.useState("/dark-logo-sm.png")
  const {theme}=useTheme();
  React.useEffect(()=>{
    setLogoURL(theme==="dark"?"/dark-logo-sm.png":"/light-logo-sm.png")
  },[theme])
  return (
    <img src={logoURL} className="size-10 rounded-lg mb-2" alt="Prodexa Logo" />
  );
}

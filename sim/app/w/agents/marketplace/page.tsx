"use client";

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function MarketplaceRedirect() {
  const router = useRouter()
  
  useEffect(() => {
    router.replace('/w/agents')
  }, [router])
  
  return null
}
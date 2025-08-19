"use server"

import { PackId } from '@/types/billing'
import { auth } from '@clerk/nextjs/server'
import React from 'react'

export async function PurchaseCredits(packId: PackId) {
  const {userId} = auth();
  if(!userId) {
    throw new Error("unauthenticated");
  }
}

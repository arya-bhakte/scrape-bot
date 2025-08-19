"use server"

import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server'
import { revalidatePath } from 'next/cache';
import React from 'react'

export async function DeleteCredential(name: string) {
    const {userId} = auth();
    if(!userId) {
        throw new Error("unauthenticated")
    }

    await prisma.credential.delete({
        where: {
            userId_name: {
                userId,
                name,
            },
        },
    });

    revalidatePath("/credentials");
}

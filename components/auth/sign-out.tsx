
"use client"

import { signOut } from "next-auth/react"
import { Button } from "../ui/button"
 
export default function SignOut() {
  return <Button className="bg-gradient-to-bl from-green-600 via-blue-600 to-red-600" onClick={() => signOut()}>Sign out</Button>
}

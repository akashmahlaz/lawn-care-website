
"use client"

import { signOut } from "next-auth/react"
import { Button } from "../ui/button"
 
export default function SignOut() {
  return <Button className="bg-red-600 hover:bg-red-600/90" onClick={() => signOut()}>Sign out</Button>
}

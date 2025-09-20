
"use client"

import { signIn } from "next-auth/react"
import { Button } from "../ui/button"
 
export default function SignIn() {
  return <Button className="bg-green-600 hover:bg-green-600/90 justify-items-center" onClick={() => signIn("google")}>Sign in with Google</Button>
}

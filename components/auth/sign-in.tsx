
"use client"

import { signIn } from "next-auth/react"
import { Button } from "../ui/button"
 
export default function SignIn() {
  return <Button className="bg-gradient-to-bl from-green-600 via-blue-600 to-red-600" onClick={() => signIn("google")}>Sign in with Google</Button>
}

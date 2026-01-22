"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">
            Get more opportunities
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Google Sign Up */}
          <Button variant="outline" className="w-full">
            + Sign Up with Google
          </Button>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <div className="flex-1 h-px bg-gray-200" />
            Or sign up with email
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Form */}
          <div className="space-y-3">
            <Input placeholder="Enter your full name" />
            <Input type="email" placeholder="Enter email address" />
            <Input type="password" placeholder="Enter password" />
          </div>

          <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
            Continue
          </Button>

          <p className="text-sm text-center">
            Already have an account?{" "}
            <span className="text-indigo-600 cursor-pointer">
              Login
            </span>
          </p>

          <p className="text-xs text-center text-gray-400">
            By clicking "Continue", you accept our{" "}
            <span className="text-indigo-600">Terms of Service</span>{" "}
            and{" "}
            <span className="text-indigo-600">Privacy Policy</span>.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

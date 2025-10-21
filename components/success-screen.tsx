"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

interface SuccessScreenProps {
  userName: string
  onLogout: () => void
}

export function SuccessScreen({ userName, onLogout }: SuccessScreenProps) {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-primary/10 p-3">
            <CheckCircle2 className="h-12 w-12 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl font-semibold">Authentication Successful</CardTitle>
        <CardDescription>Welcome back, {userName}!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="p-4 bg-muted rounded-lg space-y-2">
          <h3 className="font-semibold text-sm">2FA Process Completed:</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Password verified
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              OTP code validated
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Session established
            </li>
          </ul>
        </div>

        <div className="pt-4 space-y-2">
          <p className="text-sm text-muted-foreground text-center">
            You are now securely authenticated with two-factor authentication.
          </p>
          <Button onClick={onLogout} variant="outline" className="w-full bg-transparent">
            Sign Out
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

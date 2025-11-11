"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { CheckCircle2, XCircle } from "lucide-react"

type NotificationDialogProps = {
  result: "SUCCESS" | "FAILURE"
  desc?: string
  onClose?: () => void
}

export function NotificationDialog({ result, desc, onClose }: NotificationDialogProps) {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (!open && onClose) onClose()
  }, [open, onClose])

  const isSuccess = result === "SUCCESS"

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[400px] text-center">
        <div className="flex flex-col items-center gap-3">
          {isSuccess ? (
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          ) : (
            <XCircle className="w-12 h-12 text-red-500" />
          )}
          <DialogHeader>
            <DialogTitle
              className={isSuccess ? "text-green-600" : "text-red-600"}
            >
              {isSuccess ? "Success!" : "Failed!"}
            </DialogTitle>
            <DialogDescription>
              {desc || (isSuccess ? "Operation successful!" : "Something went wrong.")}
            </DialogDescription>
          </DialogHeader>
        </div>
        <DialogFooter>
          <Button
            className={`w-full ${
              isSuccess
                ? "bg-green-600 hover:bg-green-700"
                : "bg-red-600 hover:bg-red-700"
            }`}
            onClick={() => setOpen(false)}
          >
            OK
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}


"use client"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChevronDownIcon } from "lucide-react"
import { Calendar } from "@/components/ui/calendar"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { useState } from "react"
import { BorderBeam } from "../ui/border-beam"
import { Textarea } from "../ui/textarea"
import ContactFrom from "./ContactFrom"

export function ContactPopup() {
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState()
    return (
        <Dialog className="">
            <DialogTrigger asChild>
                <button className="h-10 md:h-12 relative hover:text-gray-200 bg-[#0A609D] hover:bg-[#f66c12] text-gray-200 overflow-hidden cursor-pointer rounded-md text-sm md:text-base font-normal px-5 sm:px-8 md:px-8 lg:px-8 hover:translate-y-[-2px] transition-all duration-300" variant="outline">
                    Discuss With Us
                    <BorderBeam
                        size={60}
                        // initialOffset={20}
                        className="from-transparent via-[white] to-transparent"
                    />
                </button>
            </DialogTrigger>
            <DialogContent className="w-[800px]">
                <DialogHeader className="hidden">
                    <DialogTitle>Edit profile</DialogTitle>
                </DialogHeader>
                <BorderBeam
                    duration={6}
                    size={400}
                    borderWidth={2}
                    className="from-transparent via-[#00bba9] to-transparent"
                />
                <BorderBeam
                    duration={6}
                    delay={3}
                    size={400}
                    borderWidth={2}
                    className="from-transparent via-[#f66c12] to-transparent"
                />
                    <ContactFrom />
            </DialogContent>
        </Dialog>
    )
}

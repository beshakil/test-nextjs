"use client";
import React, { useState } from 'react';
import { Textarea } from '../ui/textarea';
import { Label } from '@radix-ui/react-label';
import { Input } from '../ui/input';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { ChevronDownIcon, Phone } from 'lucide-react';
import { Calendar } from '../ui/calendar';
import { BorderBeam } from '../ui/border-beam';

const ContactFrom = () => {
    const [open, setOpen] = useState(false)
    const [date, setDate] = useState()
    return (
        <div className="">
            <div className='pb-5'>
                <div className="flex justify-center pb-3">
                    <div className="text-xs pb-2 pt-[9px] px-5 rounded-full border border-gray-700 bg-[#131313]">
                        SCHEDULE A CALL
                    </div>
                </div>
                <div>
                    <h3 className="text-center text-sm md:text-base">Schedule a Free Consultation at Your Preferred Time</h3>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-1">
                    <Label htmlFor="name" className="text-sm md:text-base">Full name</Label>
                    <Input className="text-sm md:text-base" id="name" placeholder="Jane Doe" />
                </div>
                <div className="grid gap-1">
                    <Label htmlFor="name-1" className="text-sm md:text-base">Phone</Label>
                    <Input className="text-sm md:text-base" id="phone" type="tel" placeholder="+1 555 123 4567" />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-4 mt-4">
                <div className="grid gap-1">
                    <Label htmlFor="name-1" className="text-sm md:text-base">Your email</Label>
                    <Input className="text-sm md:text-base" id="email" type="email" placeholder="jane@company.com" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex flex-col gap-1 w-full">
                    <Label htmlFor="date-picker" className="px-1 text-sm md:text-base">
                        Date
                    </Label>
                    <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                            <Button
                                variant="outline"
                                id="date-picker"
                                className="w-full justify-between font-normal text-sm md:text-base"
                            >
                                {date ? date.toLocaleDateString() : "Select date"}
                                <ChevronDownIcon />
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto overflow-hidden p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={date}
                                captionLayout="dropdown"
                                onSelect={(date) => {
                                    setDate(date)
                                    setOpen(false)
                                }}
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="flex flex-col gap-1">
                    <Label htmlFor="time-picker" className="px-1 text-sm md:text-base">
                        Time
                    </Label>
                    <Input
                        type="time"
                        id="time-picker"
                        step="1"
                        defaultValue="10:30:00"
                        className="bg-background text-sm md:text-base appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 gap-4 mt-4">
                <div className="grid gap-1">
                    <Label htmlFor="description" className="text-sm md:text-base">Any details to note before the call?</Label>
                    <Textarea className="text-sm md:text-base" placeholder="Type your message here." />
                </div>
            </div>
            <div className="flex justify-center mt-6">
                <button className="h-10 relative hover:text-gray-200 bg-[#0A609D] hover:bg-[#f66c12] text-gray-200 overflow-hidden cursor-pointer rounded-md text-sm md:text-base font-normal px-8 hover:translate-y-[-2px] transition-all duration-300" variant="outline">
                    Submit Request
                    <BorderBeam
                        size={60}
                        // initialOffset={20}
                        className="from-transparent via-[white] to-transparent"
                    />
                </button>
            </div>
        </div>
    );
};

export default ContactFrom;
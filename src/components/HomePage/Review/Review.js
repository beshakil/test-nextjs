import { cn } from "@/lib/utils";
import Image from "next/image";
import { Marquee } from "../../ui/marquee";
import { RainbowButton } from "../../ui/rainbow-button";
import { AuroraText } from "../../ui/aurora-text";
import { ShinyButton } from "../../ui/shiny-button";

const reviews = [
    {
        name: "Jack",
        username: "@jack",
        body: "I've never seen anything like this before. It's amazing. I love it.",
        img: "https://avatar.vercel.sh/jack",
    },
    {
        name: "Jill",
        username: "@jill",
        body: "I don't know what to say. I'm speechless. This is amazing.",
        img: "https://avatar.vercel.sh/jill",
    },
    {
        name: "John",
        username: "@john",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/john",
    },
    {
        name: "Jane",
        username: "@jane",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jane",
    },
    {
        name: "Jenny",
        username: "@jenny",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/jenny",
    },
    {
        name: "James",
        username: "@james",
        body: "I'm at a loss for words. This is amazing. I love it.",
        img: "https://avatar.vercel.sh/james",
    },
];

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, name, username, body }) => {
    return (
        <figure
            className={cn(
                "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4",
                "backdrop-blur-sm border-gray-700 bg-gray-50/[.10] hover:bg-gray-50/[.15]"
            )}
        >
            <div className="flex flex-row items-center gap-2">
                <Image className="rounded-full" width={32} height={32} alt="" src={img} />
                <div className="flex flex-col">
                    <figcaption className="text-sm font-medium dark:text-gray-200">
                        {name}
                    </figcaption>
                    <p className="text-xs font-medium dark:text-gray-200/40">{username}</p>
                </div>
            </div>
            <blockquote className="mt-2 text-sm">{body}</blockquote>
        </figure>
    );
};

export function Review() {
    return (
        <div className="relative z-20 flex w-full flex-col items-center justify-center overflow-hidden mt-32">
            <div className="flex items-center justify-center pb-5">
                <ShinyButton>WE ARE TRUSTED</ShinyButton>
            </div>
            <h1 className="text-3xl font-bold tracking-tighter md:text-[40px] lg:text-[40px] text-center pb-10">
                <AuroraText
                    colors={['#1a69c0', '#00bba9', '#f66c12', '#1a69c0']}
                >Client Testimonial
                </AuroraText>
            </h1>
            <Marquee pauseOnHover className="[--duration:20s]">
                {firstRow.map((review) => (
                    <ReviewCard key={review.username} {...review} />
                ))}
            </Marquee>
            <Marquee reverse pauseOnHover className="[--duration:20s]">
                {secondRow.map((review) => (
                    <ReviewCard key={review.username} {...review} />
                ))}
            </Marquee>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-[#000000]"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-[#000000]"></div>
        </div>
    );
}

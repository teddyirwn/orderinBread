import { Star } from "lucide-react";

export default function RantingHero() {
    return (
        <div className="p-4 flex justify-center items-center bg-card shadow-md rounded-2xl md:-bottom-15 absolute bottom-0 sm:bottom-10 -left-6 sm:-left-20">
            <div className="p-2 bg-secondary rounded-full">
                <Star width={18} color="white"/>
            </div>
            <div>
                <p className="text-sm font-bold text-primary ml-2">4.8 Rating</p>
                <p className="text-xs text-muted-foreground ml-2">1.2k Reviews</p>
            </div>
        </div>
    )
}
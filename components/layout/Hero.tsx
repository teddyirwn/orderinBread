import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import RantingHero from "../common/rantingHero";


export default function Hero() {
  return (
    <div className="w-full p-10  rounded-2xl shadow-sm   bg-card  md:items-start  flex flex-col sm:flex-row sm:justify-around items-center   justify-start">
      <div className="w-full mt-10 sm:w-1/2 ">
        <p className="bg-secondary/20 text-secondary w-32 my-2 rounded-2xl py-1 font-semibold px-2 text-xs ">
          Handcrafted Daily
        </p>
        <h1 className="text-7xl md:text-8xl font-bold text-start">
          Freshly Baked
          <span className="text-secondary block italic">with Love.</span>
        </h1>
        <p className="text-lg text-muted-foreground mt-4">
          Handcrafted artisanal breads and premium coffee roasted to perfection.
          Your daily ritual, elevated.
        </p>

        <div className="mt-3 flex flex-col sm:flex-row gap-4">
          <Link
            href="/menu"
            className="w-full sm:w-auto text-center bg-secondary font-bold text-primary-foreground hover:bg-primary/90 py-3 px-4 rounded-full"
          >
            View Menu
          </Link>
          <Link
            href="/menu"
            className="w-full sm:w-auto text-center bg-accent/70 font-bold text-primary-foreground hover:bg-primary/90 py-3 px-4 rounded-full"
          >
            <MessageCircle className="inline-block w-5 h-5 mr-2" />
            Order Via WhatsApp
          </Link>
        </div>
      </div>
      <div className="mt-10 md:mt-20 sm:w1/2  text-start  ">
          <div className="w-full rotate-4 bg-transparentrounded-2xl  hover:rotate-0 transition-transform duration-300 flex items-center justify-center">
            <img
              src="/assets/image/hero.avif"
              
              className="rounded-4xl  object-cover w-[400px] h-[400px] md:w-[450px] md:h-[450px]"
              alt="Picture of the author"
            />
          </div>
        </div>
      </div>
  );
}
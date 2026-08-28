import React, { useState, useEffect, useRef, useCallback } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/libs/utils";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import gsap from "gsap";

const carouselVariants = cva(
  "relative w-full overflow-hidden rounded-xl transition-all duration-300",
  {
    variants: {
      variant: {
        default: "bg-white text-gray-900 shadow-lg border border-gray-200",
        dark: "bg-slate-900 text-white shadow-xl border border-slate-800",
        outline: "bg-transparent border-2 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white",
      },
      size: {
        sm: "max-w-md h-64",
        md: "max-w-2xl h-80",
        lg: "max-w-4xl h-96",
        full: "w-full h-[450px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "full",
    },
  }
);

export interface CarouselItem {
  id?: string | number;
  title?: string;
  description?: string;
  image?: string;
  content?: React.ReactNode;
}

export interface CarouselProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">,
    VariantProps<typeof carouselVariants> {
  items: CarouselItem[];
  autoPlay?: boolean;
  interval?: number;
  effect?: "slide" | "fade" | "zoom";
  showControls?: boolean;
  showIndicators?: boolean;
  pauseOnHover?: boolean;
  children?: React.ReactNode;
}

export const Carousel = React.forwardRef<HTMLDivElement, CarouselProps>(
  (
    {
      items,
      autoPlay = true,
      interval = 4000,
      effect = "slide",
      showControls = true,
      showIndicators = true,
      pauseOnHover = true,
      variant,
      size,
      className,
      ...props
    },
    ref
  ) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const slideRef = useRef<HTMLDivElement | null>(null);

    const animateSlide = useCallback(
      (newIndex: number, direction: "next" | "prev" = "next") => {
        if (!slideRef.current) return;
        const el = slideRef.current;

        gsap.killTweensOf(el);

        if (effect === "slide") {
          const xOffset = direction === "next" ? 100 : -100;
          gsap.fromTo(
            el,
            { xPercent: xOffset, opacity: 0 },
            { xPercent: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
          );
        } else if (effect === "fade") {
          gsap.fromTo(
            el,
            { opacity: 0 },
            { opacity: 1, duration: 0.6, ease: "power1.inOut" }
          );
        } else if (effect === "zoom") {
          gsap.fromTo(
            el,
            { scale: 0.85, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }
          );
        }
        setCurrentIndex(newIndex);
      },
      [effect]
    );

    const handleNext = useCallback(() => {
      const nextIndex = (currentIndex + 1) % items.length;
      animateSlide(nextIndex, "next");
    }, [currentIndex, items.length, animateSlide]);

    const handlePrev = useCallback(() => {
      const prevIndex = (currentIndex - 1 + items.length) % items.length;
      animateSlide(prevIndex, "prev");
    }, [currentIndex, items.length, animateSlide]);

    const goToSlide = (index: number) => {
      const dir = index > currentIndex ? "next" : "prev";
      animateSlide(index, dir);
    };

    useEffect(() => {
      if (!isPlaying || items.length <= 1) return;
      const timer = setInterval(() => {
        handleNext();
      }, interval);
      return () => clearInterval(timer);
    }, [isPlaying, interval, items.length, handleNext]);

    const currentItem = items[currentIndex];

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }}
        onMouseEnter={() => pauseOnHover && setIsPlaying(false)}
        onMouseLeave={() => pauseOnHover && autoPlay && setIsPlaying(true)}
        className={cn(carouselVariants({ variant, size }), className)}
        {...props}
      >
        {/* Slide Content */}
        <div ref={slideRef} className="relative w-full h-full flex items-center justify-center">
          {currentItem?.image ? (
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={currentItem.image}
                alt={currentItem.title || `Slide ${currentIndex + 1}`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                {currentItem.title && (
                  <h3 className="text-2xl font-bold mb-1">{currentItem.title}</h3>
                )}
                {currentItem.description && (
                  <p className="text-sm text-gray-200">{currentItem.description}</p>
                )}
              </div>
            </div>
          ) : currentItem?.content ? (
            <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center">
              {currentItem.content}
            </div>
          ) : (
            <div className="w-full h-full p-6 flex flex-col justify-center items-center text-center">
              {currentItem?.title && (
                <h3 className="text-2xl font-bold mb-2">{currentItem.title}</h3>
              )}
              {currentItem?.description && (
                <p className="text-gray-500 dark:text-gray-300">{currentItem.description}</p>
              )}
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        {showControls && items.length > 1 && (
          <>
            <button
              onClick={handlePrev}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-md hover:scale-110"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-sm transition-all duration-200 cursor-pointer shadow-md hover:scale-110"
            >
              <ChevronRight size={22} />
            </button>
          </>
        )}

        {/* Indicators & Autoplay Toggle */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full">
          {showIndicators &&
            items.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300 cursor-pointer",
                  idx === currentIndex
                    ? "w-7 bg-indigo-500"
                    : "w-2.5 bg-white/50 hover:bg-white"
                )}
              />
            ))}
          {autoPlay && (
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause carousel" : "Play carousel"}
              className="text-white/80 hover:text-white ml-2 cursor-pointer transition"
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
          )}
        </div>
      </div>
    );
  }
);

Carousel.displayName = "Carousel";

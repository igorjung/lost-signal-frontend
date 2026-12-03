"use client";

import "swiper/css";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import CharacterCard from "@/components/feature/Character/CharacterCard";
import { CharacterCatalog } from "@/models/character";

interface CharacterCarouselProps {
  characters: CharacterCatalog;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export default function CharacterCarousel({
  characters,
  selectedId,
  onSelect,
}: CharacterCarouselProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [navigation, setNavigation] = useState({ previous: false, next: false });

  const updateNavigation = (swiper: SwiperInstance) => {
    setNavigation({
      previous: !swiper.isBeginning && !swiper.isLocked,
      next: !swiper.isEnd && !swiper.isLocked,
    });
  };

  return (
    <section
      aria-label="Choose a character"
      className="grid w-full max-w-275.25 grid-cols-2 items-center gap-10 lg:grid-cols-[44px_minmax(0,1fr)_44px] lg:gap-7"
    >
      <button
        type="button"
        aria-label="Previous characters"
        disabled={!navigation.previous}
        onClick={() => swiperRef.current?.slidePrev()}
        className="row-start-2 flex size-11 cursor-pointer items-center justify-center justify-self-end rounded-xs disabled:cursor-default disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-highlight lg:row-start-1 lg:justify-self-auto"
      >
        <Image src="/icons/arrow-left.svg" alt="Previous" width={33} height={32} unoptimized />
      </button>
      <Swiper
        modules={[A11y]}
        slidesPerView={1}
        spaceBetween={32}
        breakpoints={{ 1024: { slidesPerView: 2 } }}
        watchOverflow
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateNavigation(swiper);
        }}
        onSlideChange={updateNavigation}
        onResize={updateNavigation}
        onBreakpoint={updateNavigation}
        onLock={updateNavigation}
        onUnlock={updateNavigation}
        className="col-span-2 row-start-1 w-full min-w-0 lg:col-span-1 lg:col-start-2 lg:max-w-204.5"
      >
        {characters.map((character) => (
          <SwiperSlide key={character.id}>
            <CharacterCard
              character={character}
              selected={selectedId === character.id}
              onSelect={onSelect}
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <button
        type="button"
        aria-label="Next characters"
        disabled={!navigation.next}
        onClick={() => swiperRef.current?.slideNext()}
        className="row-start-2 flex size-11 cursor-pointer items-center justify-center rounded-xs disabled:cursor-default disabled:opacity-30 focus-visible:ring-2 focus-visible:ring-highlight lg:col-start-3 lg:row-start-1"
      >
        <Image src="/icons/arrow-right.svg" alt="Next" width={32} height={31} unoptimized />
      </button>
    </section>
  );
}

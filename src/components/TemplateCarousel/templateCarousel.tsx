import useEmblaCarousel from "embla-carousel-react";

const TemplateCarousel = () => {
  const [emblaRef] = useEmblaCarousel({
    align: "start",
    loop: false,
  });

  return (
    <div className="overflow-hidden w-full" ref={emblaRef}>
      <div className="flex touch-pan-y cursor-grab active:cursor-grabbing">
        <div className="flex-[0_0_100%] bg-red-300 h-40 flex items-center justify-center">
          Card 1
        </div>

        <div className="flex-[0_0_100%] bg-green-300 h-40 flex items-center justify-center">
          Card 2
        </div>

        <div className="flex-[0_0_100%] bg-blue-300 h-40 flex items-center justify-center">
          Card 3
        </div>
      </div>
    </div>
  );
};

export default TemplateCarousel;
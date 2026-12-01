import Image, { type StaticImageData } from "next/image";

interface AvatarStackProps {
  images: StaticImageData[] | string[];
  extraCount?: number;
}

const AvatarStack = ({ images, extraCount = 5 }: AvatarStackProps) => {
  console.log(images)
  return (
    <div className="flex items-center">
      <div className="flex overflow-hidden">
        {images.slice(0, 3).map((image, index) => (
          <div
            key={index}
            className={`relative h-6.5 w-6.5 shrink-0 overflow-hidden rounded-full ${
              index !== 0 ? "ml-[-11%]" : ""
            }`}
          >
            <Image
              src={image}
              alt={`Team member ${index + 1}`}
              fill
              sizes="26px"
              quality={60}
              className="rounded-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 -ml-6 flex h-6.5 w-6.5 shrink-0 items-center justify-center rounded-full bg-[#EDE9FE] text-sm font-semibold text-violet-600">
        +{extraCount}
      </div>
    </div>
  );
};

export default AvatarStack;

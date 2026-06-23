import Image from "next/image";

export default function GalleryPage() {
  const images = [
    "/images/gallery/gallery1.jpg",
    "/images/gallery/gallery2.jpg",
    "/images/gallery/gallery3.jpg",
    "/images/gallery/gallery4.jpg",
    "/images/gallery/gallery5.jpg",
    "/images/gallery/gallery6.jpg",
    "/images/gallery/gallery7.jpg",
    "/images/gallery/gallery8.jpg",
  ];

  return (
    <main className="container mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold text-center">Gallery</h1>

      <p className="text-center text-muted-foreground mt-4">
        Explore moments from school events, academics, sports and activities.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
        {images.map((src, index) => (
          <div
            key={index}
            className="relative h-64 overflow-hidden rounded-xl shadow-md group"
          >
            <Image
              src={src}
              alt={`Gallery Image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </main>
  );
}
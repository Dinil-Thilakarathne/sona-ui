import ArcCarousel from "@/registry/sonaui/arc-carousel/arc-carousel";

const items = [
  {
    alt: "A hiker in a blue rain jacket looking over misty hills",
    image:
      "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "Warm light over a foggy mountain ridge",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "A cyclist riding along a coastal road",
    image:
      "https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=900&q=85",
  },
  {
    alt: "A lake reflecting snowy peaks at dawn",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=85",
  },
];

export default function ArcCarouselAutoplay() {
  return (
    <ArcCarousel
      autoplay
      interval={3500}
      items={items}
      label="Outdoor stories"
    />
  );
}

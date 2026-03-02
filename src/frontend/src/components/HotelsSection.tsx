import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, Star } from "lucide-react";
import { motion } from "motion/react";
import type { Hotel } from "../backend.d";
import { useHotels } from "../hooks/useQueries";

const fallbackImages = [
  "/assets/generated/bhutan-monastery.dim_800x600.jpg",
  "/assets/generated/sikkim-gangtok.dim_800x600.jpg",
  "/assets/generated/darjeeling-tea.dim_800x600.jpg",
  "/assets/generated/meghalaya-bridge.dim_800x600.jpg",
  "/assets/generated/arunachal-valley.dim_800x600.jpg",
  "/assets/generated/kaziranga-rhino.dim_800x600.jpg",
];

function getHotelImage(hotel: Hotel, index: number): string {
  if (hotel.imageUrl && !hotel.imageUrl.startsWith("http"))
    return hotel.imageUrl;
  return fallbackImages[index % fallbackImages.length];
}

function renderStars(rating: string) {
  const num = Number.parseFloat(rating) || 0;
  return (
    <div className="flex items-center gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < Math.floor(num) ? "fill-gold text-gold" : "text-muted-foreground"}`}
        />
      ))}
      <span className="text-xs text-muted-foreground ml-1">{rating}</span>
    </div>
  );
}

interface HotelCardProps {
  hotel: Hotel;
  index: number;
  onBook: () => void;
}

function HotelCard({ hotel, index, onBook }: HotelCardProps) {
  const imageUrl = getHotelImage(hotel, index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.12 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border flex flex-col"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={imageUrl}
          alt={hotel.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <div>
            <div className="text-white/90 text-xs flex items-center gap-1 mb-0.5">
              <MapPin className="w-3 h-3" />
              {hotel.location}
            </div>
          </div>
          <div className="bg-gold text-forest font-bold text-sm px-3 py-1 rounded-full">
            ₹{Number(hotel.pricePerNight).toLocaleString()}/night
          </div>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display text-xl font-bold text-forest leading-tight">
            {hotel.name}
          </h3>
        </div>

        {renderStars(hotel.rating)}

        {hotel.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3 mb-4">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <Badge
                key={amenity}
                variant="secondary"
                className="text-xs bg-muted text-muted-foreground font-normal"
              >
                {amenity}
              </Badge>
            ))}
          </div>
        )}

        <Button
          className="w-full bg-forest hover:bg-forest-light text-cream font-semibold mt-auto"
          onClick={onBook}
        >
          Book Room
        </Button>
      </div>
    </motion.div>
  );
}

function HotelSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="h-52 skeleton-pulse" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-1/3" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-9 w-full mt-2" />
      </div>
    </div>
  );
}

// Fallback sample hotels
const sampleHotels: Hotel[] = [
  {
    id: BigInt(1),
    name: "Amankora Paro",
    location: "Paro, Bhutan",
    rating: "5",
    pricePerNight: BigInt(25000),
    amenities: [
      "Spa & Wellness",
      "Mountain Views",
      "Fine Dining",
      "Butler Service",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(2),
    name: "Elgin Mt. Pandim",
    location: "Pelling, Sikkim",
    rating: "4",
    pricePerNight: BigInt(7500),
    amenities: [
      "Kanchenjunga Views",
      "Heritage Property",
      "Restaurant",
      "Garden",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(3),
    name: "Elgin Hotel",
    location: "Darjeeling, WB",
    rating: "4",
    pricePerNight: BigInt(8500),
    amenities: [
      "Colonial Heritage",
      "Tea Garden Views",
      "Bar",
      "Fireplace Lounge",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(4),
    name: "Cherrapunjee Holiday Resort",
    location: "Cherrapunjee, Meghalaya",
    rating: "3.5",
    pricePerNight: BigInt(4500),
    amenities: ["Valley Views", "Restaurant", "Trekking", "Free WiFi"],
    imageUrl: "",
  },
  {
    id: BigInt(5),
    name: "Iora – The Retreat",
    location: "Kaziranga, Assam",
    rating: "4",
    pricePerNight: BigInt(6500),
    amenities: ["Jungle Views", "Pool", "Wildlife Briefings", "Organic Farm"],
    imageUrl: "",
  },
  {
    id: BigInt(6),
    name: "Pemaling Homestay",
    location: "Tawang, Arunachal",
    rating: "4",
    pricePerNight: BigInt(3800),
    amenities: [
      "Monastery Views",
      "Home-cooked meals",
      "Local Guide",
      "Bonfire",
    ],
    imageUrl: "",
  },
];

interface HotelsSectionProps {
  onBook: (serviceType: string, name: string) => void;
}

export function HotelsSection({ onBook }: HotelsSectionProps) {
  const { data: hotels, isLoading } = useHotels();

  const displayHotels = hotels && hotels.length > 0 ? hotels : sampleHotels;

  return (
    <section id="hotels" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            Curated Stays
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Hotels & Resorts
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From boutique mountain retreats to wildlife lodges — every stay is
            handpicked for comfort and local character.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["h1", "h2", "h3", "h4", "h5", "h6"].map((k) => (
              <HotelSkeleton key={k} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayHotels.map((hotel, i) => (
              <HotelCard
                key={String(hotel.id)}
                hotel={hotel}
                index={i}
                onBook={() => onBook("Hotel Booking", hotel.name)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

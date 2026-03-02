import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle, Clock, DollarSign, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { Package } from "../backend.d";
import { usePackages } from "../hooks/useQueries";

const fallbackImages = [
  "/assets/generated/bhutan-monastery.dim_800x600.jpg",
  "/assets/generated/kaziranga-rhino.dim_800x600.jpg",
  "/assets/generated/meghalaya-bridge.dim_800x600.jpg",
  "/assets/generated/sikkim-gangtok.dim_800x600.jpg",
  "/assets/generated/arunachal-valley.dim_800x600.jpg",
  "/assets/generated/darjeeling-tea.dim_800x600.jpg",
];

function getPackageImage(pkg: Package, index: number): string {
  if (pkg.imageUrl && !pkg.imageUrl.startsWith("http")) return pkg.imageUrl;
  return fallbackImages[index % fallbackImages.length];
}

interface PackageCardProps {
  pkg: Package;
  index: number;
  onBook: (pkg: Package) => void;
}

function PackageCard({ pkg, index, onBook }: PackageCardProps) {
  const imageUrl = getPackageImage(pkg, index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.12 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border flex flex-col"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={imageUrl}
          alt={pkg.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <Badge className="absolute top-3 left-3 bg-forest text-cream text-xs font-semibold">
          <MapPin className="w-3 h-3 mr-1" />
          {pkg.destination}
        </Badge>
        <div className="absolute bottom-3 right-3 bg-gold text-forest font-bold text-sm px-3 py-1 rounded-full">
          ${Number(pkg.priceUSD)}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-xl font-bold text-forest mb-1 leading-tight">
          {pkg.name}
        </h3>
        <div className="flex items-center gap-1 text-muted-foreground text-xs mb-3">
          <Clock className="w-3.5 h-3.5" />
          <span>{Number(pkg.durationDays)} days</span>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
          {pkg.description}
        </p>

        {/* Inclusions */}
        {pkg.inclusions.length > 0 && (
          <ul className="space-y-1 mb-5 flex-1">
            {pkg.inclusions.slice(0, 3).map((inc) => (
              <li
                key={inc}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <CheckCircle className="w-3.5 h-3.5 text-forest shrink-0" />
                {inc}
              </li>
            ))}
          </ul>
        )}

        <Button
          className="w-full bg-forest hover:bg-forest-light text-cream font-semibold mt-auto"
          onClick={() => onBook(pkg)}
        >
          Book Now
        </Button>
      </div>
    </motion.div>
  );
}

function PackageSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="h-52 skeleton-pulse" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <Skeleton className="h-9 w-full mt-4" />
      </div>
    </div>
  );
}

interface PackagesSectionProps {
  onBook: (serviceType: string, name: string) => void;
}

// Fallback sample packages in case backend is loading
const samplePackages: Package[] = [
  {
    id: BigInt(1),
    name: "Bhutan Spiritual Journey",
    destination: "Bhutan",
    description:
      "Discover the last Shangri-La — from Tiger's Nest Monastery to the pristine Paro valley. A journey of serenity and culture.",
    durationDays: BigInt(7),
    priceUSD: BigInt(1299),
    inclusions: [
      "Round-trip flights from Kolkata",
      "All accommodation",
      "Licensed guide",
      "Cultural permits",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(2),
    name: "Meghalaya Living Roots",
    destination: "Meghalaya",
    description:
      "Explore the abode of clouds — living root bridges, Dawki river, and Cherrapunji's waterfalls.",
    durationDays: BigInt(5),
    priceUSD: BigInt(649),
    inclusions: [
      "Comfortable transportation",
      "Village homestays",
      "Guided trekking",
      "All meals",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(3),
    name: "Kaziranga Wildlife Safari",
    destination: "Assam",
    description:
      "Track the Great Indian One-Horned Rhinoceros and Bengal Tigers in the UNESCO World Heritage Site.",
    durationDays: BigInt(3),
    priceUSD: BigInt(499),
    inclusions: [
      "Elephant & jeep safaris",
      "Forest lodge stay",
      "Naturalist guide",
      "Park permits",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(4),
    name: "Sikkim Alpine Expedition",
    destination: "Sikkim",
    description:
      "Gangtok, Tsomgo Lake, Nathula Pass, and the jaw-dropping Yumthang Valley — Nepal at its finest.",
    durationDays: BigInt(6),
    priceUSD: BigInt(749),
    inclusions: [
      "All permits & visas",
      "Comfortable SUV",
      "Mountain hotels",
      "Breakfast daily",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(5),
    name: "Arunachal Discovery",
    destination: "Arunachal Pradesh",
    description:
      "The Land of the Rising Sun — Tawang Monastery, Ziro Festival grounds, and tribal cultural experiences.",
    durationDays: BigInt(8),
    priceUSD: BigInt(999),
    inclusions: [
      "Inner Line Permits",
      "4WD jeep service",
      "All accommodation",
      "Local guide",
    ],
    imageUrl: "",
  },
  {
    id: BigInt(6),
    name: "Darjeeling Heritage Trail",
    destination: "Darjeeling",
    description:
      "Tea gardens, toy trains, dawn views of Kanchenjunga from Tiger Hill — Bengal's crown jewel.",
    durationDays: BigInt(4),
    priceUSD: BigInt(449),
    inclusions: [
      "Toy train experience",
      "Heritage hotel stay",
      "Tea estate tour",
      "Tiger Hill sunrise",
    ],
    imageUrl: "",
  },
];

export function PackagesSection({ onBook }: PackagesSectionProps) {
  const { data: packages, isLoading, isError } = usePackages();

  const displayPackages =
    packages && packages.length > 0 ? packages : samplePackages;

  return (
    <section id="packages" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            Handcrafted Itineraries
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Popular Packages
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            From Bhutan's monasteries to Assam's tea gardens — each tour is
            crafted for immersive, authentic experiences.
          </p>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((k) => (
              <PackageSkeleton key={k} />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16 text-muted-foreground">
            <p>
              Unable to load packages. Please refresh or contact us directly.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayPackages.map((pkg, i) => (
              <PackageCard
                key={String(pkg.id)}
                pkg={pkg}
                index={i}
                onBook={() => onBook("Package Holiday", pkg.name)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

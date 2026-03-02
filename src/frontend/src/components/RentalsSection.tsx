import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import type { Vehicle } from "../backend.d";
import { useVehicles } from "../hooks/useQueries";

const fallbackVehicleImages: Record<string, string> = {
  car: "/assets/generated/car-rental.dim_800x600.jpg",
  bike: "/assets/generated/bike-rental.dim_800x600.jpg",
};

function getVehicleImage(vehicle: Vehicle): string {
  if (vehicle.imageUrl && !vehicle.imageUrl.startsWith("http"))
    return vehicle.imageUrl;
  return (
    fallbackVehicleImages[vehicle.vehicleType.toLowerCase()] ||
    "/assets/generated/car-rental.dim_800x600.jpg"
  );
}

interface VehicleCardProps {
  vehicle: Vehicle;
  index: number;
  onBook: (vehicle: Vehicle) => void;
}

function VehicleCard({ vehicle, index, onBook }: VehicleCardProps) {
  const imageUrl = getVehicleImage(vehicle);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.1 }}
      className="bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border flex flex-col"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={vehicle.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <Badge
          className={`absolute top-3 right-3 text-xs font-semibold ${
            vehicle.available
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {vehicle.available ? "Available" : "Booked"}
        </Badge>
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-display text-xl font-bold text-forest mb-0.5">
          {vehicle.name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3">{vehicle.model}</p>

        <div className="flex items-center gap-4 mb-4 text-xs text-muted-foreground">
          {vehicle.vehicleType.toLowerCase() === "car" ? (
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {vehicle.capacityOrCC} seats
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" />
              {vehicle.capacityOrCC} CC
            </span>
          )}
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            Min 1 day
          </span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="font-display text-2xl font-bold text-forest">
              ₹{Number(vehicle.pricePerDay).toLocaleString()}
            </span>
            <span className="text-muted-foreground text-xs ml-1">/ day</span>
          </div>
        </div>

        <Button
          className="w-full bg-forest hover:bg-forest-light text-cream font-semibold mt-auto"
          disabled={!vehicle.available}
          onClick={() => onBook(vehicle)}
        >
          {vehicle.available ? "Book Now" : "Not Available"}
        </Button>
      </div>
    </motion.div>
  );
}

function VehicleSkeleton() {
  return (
    <div className="bg-card rounded-2xl overflow-hidden border border-border">
      <div className="h-48 skeleton-pulse" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-8 w-1/3 mt-2" />
        <Skeleton className="h-9 w-full mt-3" />
      </div>
    </div>
  );
}

// Sample vehicles for initial display
const sampleVehicles: Vehicle[] = [
  {
    id: BigInt(1),
    vehicleType: "car",
    name: "Toyota Innova Crysta",
    model: "2023 Diesel 4WD",
    available: true,
    pricePerDay: BigInt(3500),
    imageUrl: "",
    capacityOrCC: "7",
  },
  {
    id: BigInt(2),
    vehicleType: "car",
    name: "Mahindra Thar",
    model: "2023 Off-Road SUV",
    available: true,
    pricePerDay: BigInt(4200),
    imageUrl: "",
    capacityOrCC: "4",
  },
  {
    id: BigInt(3),
    vehicleType: "car",
    name: "Toyota Fortuner",
    model: "2022 4x4 Diesel",
    available: false,
    pricePerDay: BigInt(5500),
    imageUrl: "",
    capacityOrCC: "7",
  },
  {
    id: BigInt(4),
    vehicleType: "car",
    name: "Maruti Suzuki Ertiga",
    model: "2023 MPV",
    available: true,
    pricePerDay: BigInt(2200),
    imageUrl: "",
    capacityOrCC: "7",
  },
  {
    id: BigInt(5),
    vehicleType: "bike",
    name: "Royal Enfield Himalayan",
    model: "2023 411cc ADV",
    available: true,
    pricePerDay: BigInt(1800),
    imageUrl: "",
    capacityOrCC: "411",
  },
  {
    id: BigInt(6),
    vehicleType: "bike",
    name: "Royal Enfield Classic 350",
    model: "2023 Cruiser",
    available: true,
    pricePerDay: BigInt(1400),
    imageUrl: "",
    capacityOrCC: "350",
  },
  {
    id: BigInt(7),
    vehicleType: "bike",
    name: "KTM 390 Adventure",
    model: "2023 Adventure",
    available: true,
    pricePerDay: BigInt(2200),
    imageUrl: "",
    capacityOrCC: "390",
  },
  {
    id: BigInt(8),
    vehicleType: "bike",
    name: "Bajaj Dominar 400",
    model: "2022 Sport Tourer",
    available: false,
    pricePerDay: BigInt(1600),
    imageUrl: "",
    capacityOrCC: "400",
  },
];

interface RentalsSectionProps {
  onBook: (serviceType: string, name: string) => void;
}

export function RentalsSection({ onBook }: RentalsSectionProps) {
  const { data: vehicles, isLoading } = useVehicles();

  const displayVehicles =
    vehicles && vehicles.length > 0 ? vehicles : sampleVehicles;
  const cars = displayVehicles.filter(
    (v) => v.vehicleType.toLowerCase() === "car",
  );
  const bikes = displayVehicles.filter(
    (v) => v.vehicleType.toLowerCase() === "bike",
  );

  return (
    <section id="rentals" className="py-20 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold-dark text-sm font-semibold tracking-widest uppercase mb-3 block">
            Self Drive & Chauffeur
          </span>
          <h2 className="section-heading text-4xl md:text-5xl text-forest mb-4">
            Vehicle Rentals
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Well-maintained fleet of cars and bikes — perfect for mountain
            roads, tea garden lanes, and everything in between.
          </p>
        </motion.div>

        <Tabs defaultValue="cars" className="w-full">
          <TabsList className="mx-auto flex w-fit mb-10 bg-muted rounded-full p-1">
            <TabsTrigger
              value="cars"
              className="rounded-full px-8 data-[state=active]:bg-forest data-[state=active]:text-cream"
            >
              Cars ({cars.length})
            </TabsTrigger>
            <TabsTrigger
              value="bikes"
              className="rounded-full px-8 data-[state=active]:bg-forest data-[state=active]:text-cream"
            >
              Bikes ({bikes.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cars">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {["c1", "c2", "c3", "c4"].map((k) => (
                  <VehicleSkeleton key={k} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {cars.map((v, i) => (
                  <VehicleCard
                    key={String(v.id)}
                    vehicle={v}
                    index={i}
                    onBook={() => onBook("Car Rental", v.name)}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bikes">
            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {["b1", "b2", "b3", "b4"].map((k) => (
                  <VehicleSkeleton key={k} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {bikes.map((v, i) => (
                  <VehicleCard
                    key={String(v.id)}
                    vehicle={v}
                    index={i}
                    onBook={() => onBook("Bike Rental", v.name)}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}

import { useMutation, useQuery } from "@tanstack/react-query";
import type { Hotel, Package, Vehicle } from "../backend.d";
import { useActor } from "./useActor";

export function usePackages() {
  const { actor, isFetching } = useActor();
  return useQuery<Package[]>({
    queryKey: ["packages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPackages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useVehicles() {
  const { actor, isFetching } = useActor();
  return useQuery<Vehicle[]>({
    queryKey: ["vehicles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVehicles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useHotels() {
  const { actor, isFetching } = useActor();
  return useQuery<Hotel[]>({
    queryKey: ["hotels"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHotels();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      phone,
      serviceType,
      message,
    }: {
      name: string;
      email: string;
      phone: string;
      serviceType: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      const timestamp = BigInt(Date.now());
      return actor.submitInquiry(
        name,
        email,
        phone,
        serviceType,
        message,
        timestamp,
      );
    },
  });
}

import { createFileRoute } from "@tanstack/react-router";
import { PalaceSite } from "@/components/palace-site";

export const Route = createFileRoute("/")({
  component: PalaceSite,
});

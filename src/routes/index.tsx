import { createFileRoute } from "@tanstack/react-router";
import { SalonLanding } from "@/components/salon/SalonLanding";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NGB.STUDIO — Салон красоты премиум-класса" },
      { name: "description", content: "Современный салон красоты. Маникюр, окрашивание, стрижки, косметология. Опытные мастера, индивидуальный подход." },
      { property: "og:title", content: "NGB.STUDIO — Салон красоты" },
      { property: "og:description", content: "Премиальный салон красоты. Запишитесь онлайн." },
    ],
  }),
  component: Index,
});

function Index() {
  return <SalonLanding />;
}

import type { MetadataRoute } from "next";
import { BASE_PATH } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arman Mukadam | Project Manager Portfolio",
    short_name: "Arman PM",
    description:
      "Apple-grade Project Manager portfolio showcasing cross-functional delivery, Agile execution, release governance, and product launches.",
    start_url: `${BASE_PATH}/home`,
    display: "standalone",
    background_color: "#fbfbfd",
    theme_color: "#0071e3",
    icons: [
      {
        src: `${BASE_PATH}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

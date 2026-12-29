import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arman Mukadam | Project Manager Portfolio",
    short_name: "Arman PM",
    description:
      "Apple-grade Project Manager portfolio showcasing cross-functional delivery, Agile execution, release governance, and product launches.",
    start_url: `${basePath}/home`,
    display: "standalone",
    background_color: "#fbfbfd",
    theme_color: "#0071e3",
    icons: [
      {
        src: `${basePath}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

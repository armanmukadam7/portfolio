import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Arman Mukadam | Project Manager Portfolio",
    short_name: "Arman PM",
    description:
      "Apple-grade Project Manager portfolio showcasing cross-functional delivery, Agile execution, release governance, and product launches.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfbfd",
    theme_color: "#0071e3",
  };
}

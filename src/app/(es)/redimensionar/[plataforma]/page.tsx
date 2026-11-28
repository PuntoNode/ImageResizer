import { platformRoute } from "@/lib/platformRoute";

const route = platformRoute("es");

export const dynamicParams = false;
export const generateStaticParams = () => route.generateStaticParams("plataforma");
export const generateMetadata = route.generateMetadata;
export default route.Page;

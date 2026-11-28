import { platformRoute } from "@/lib/platformRoute";

const route = platformRoute("en");

export const dynamicParams = false;
export const generateStaticParams = () => route.generateStaticParams("platform");
export const generateMetadata = route.generateMetadata;
export default route.Page;

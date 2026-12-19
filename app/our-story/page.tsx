import { metadata as aboutMetadata } from "../about-us/page";

export { default } from "../about-us/page";
export const metadata = { ...aboutMetadata, alternates: { canonical: "/about-us" } };

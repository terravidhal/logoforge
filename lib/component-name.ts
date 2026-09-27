export { componentName } from "@/logos-data/scripts/lib/names";

export const REGISTRY_NAMESPACE = "@logoforge";

export function installCommand(slug: string) {
  return `npx shadcn@latest add ${REGISTRY_NAMESPACE}/${slug}`;
}

import { PUBLIC_PAGES_COMPONENTS } from "@/app-public-components";
import { NotFoundClient } from "@/packages/components/pages/NotFoundClient";

export default function NotFound() {
  const Component = PUBLIC_PAGES_COMPONENTS["404"] ?? NotFoundClient;
  return <Component />;
}


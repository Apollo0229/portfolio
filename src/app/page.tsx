import { PageTransition } from "@/components/page-transition";
import { RoleView } from "@/components/role-view";
import { roles } from "@/data/roles";

export default function Home() {
  return (
    <PageTransition>
      <RoleView role={roles[0]} />
    </PageTransition>
  );
}

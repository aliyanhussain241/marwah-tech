import { Building2, Factory, PackageCheck, Store } from "lucide-react";
import Icon from "../ui/Icon";

const sectors = { retail: Store, traders: PackageCheck, manufacturers: Factory, offices: Building2 };

export function BuiltForIcon({ kind }) {
  return <Icon icon={sectors[kind]} tile />;
}

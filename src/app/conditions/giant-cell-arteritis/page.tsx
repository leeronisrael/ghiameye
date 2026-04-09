import type { Metadata } from "next";
import { ConditionLayout } from "@/components/conditions/condition-layout";
import { getConditionBySlug } from "@/lib/conditions";

const condition = getConditionBySlug("giant-cell-arteritis")!;

export const metadata: Metadata = {
  title: condition.title,
  description: condition.metaDescription,
};

export default function GiantCellArteritisPage() {
  return <ConditionLayout condition={condition} />;
}

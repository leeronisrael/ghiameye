import type { Metadata } from "next";
import { ConditionLayout } from "@/components/conditions/condition-layout";
import { getConditionBySlug } from "@/lib/conditions";

const condition = getConditionBySlug("iih")!;

export const metadata: Metadata = {
  title: condition.title,
  description: condition.metaDescription,
};

export default function IihPage() {
  return <ConditionLayout condition={condition} />;
}

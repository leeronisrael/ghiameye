import type { Metadata } from "next";
import { ConditionLayout } from "@/components/conditions/condition-layout";
import { getConditionBySlug } from "@/lib/conditions";

const condition = getConditionBySlug("cranial-nerve-palsies")!;

export const metadata: Metadata = {
  title: condition.title,
  description: condition.metaDescription,
};

export default function CranialNervePalsiesPage() {
  return <ConditionLayout condition={condition} />;
}

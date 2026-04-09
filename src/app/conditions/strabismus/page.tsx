import type { Metadata } from "next";
import { ConditionLayout } from "@/components/conditions/condition-layout";
import { BeforeAfter } from "@/components/sections/before-after";
import { getConditionBySlug } from "@/lib/conditions";

const condition = getConditionBySlug("strabismus")!;

export const metadata: Metadata = {
  title: condition.title,
  description: condition.metaDescription,
};

export default function StrabismusPage() {
  return (
    <ConditionLayout condition={condition}>
      <BeforeAfter />
    </ConditionLayout>
  );
}

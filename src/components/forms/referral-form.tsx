"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function ReferralForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const res = await fetch("/api/referral", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-lg border bg-secondary/50 p-8 text-center">
        <h3 className="text-xl font-bold text-primary">Referral Received</h3>
        <p className="mt-2 text-muted-foreground">
          Thank you for your referral. Our office will contact the patient to
          schedule an appointment. For urgent cases, please call our office
          directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Patient information */}
      <fieldset>
        <legend className="text-lg font-semibold">Patient Information</legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="patientName">
              Patient Name <span aria-hidden="true">*</span>
            </Label>
            <Input
              id="patientName"
              name="patientName"
              required
              aria-required="true"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="patientDob">
              Date of Birth <span aria-hidden="true">*</span>
            </Label>
            <Input
              id="patientDob"
              name="patientDob"
              type="date"
              required
              aria-required="true"
              className="mt-1"
            />
          </div>
        </div>
        <div className="mt-4">
          <Label htmlFor="diagnosis">
            Diagnosis / Reason for Referral <span aria-hidden="true">*</span>
          </Label>
          <Textarea
            id="diagnosis"
            name="diagnosis"
            required
            aria-required="true"
            rows={3}
            className="mt-1"
            placeholder="Brief description of the patient's condition and reason for referral"
          />
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="urgency">Urgency Level</Label>
            <Select name="urgency" defaultValue="routine">
              <SelectTrigger id="urgency" className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="routine">Routine (1–2 weeks)</SelectItem>
                <SelectItem value="urgent">Urgent (24–48 hours)</SelectItem>
                <SelectItem value="emergent">Emergent (same day)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="imagingAvailable"
                value="yes"
                className="h-4 w-4 rounded border-input accent-primary"
              />
              Imaging / records available to send
            </label>
          </div>
        </div>
      </fieldset>

      {/* Referring physician information */}
      <fieldset>
        <legend className="text-lg font-semibold">
          Referring Physician Information
        </legend>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="physicianName">
              Physician Name <span aria-hidden="true">*</span>
            </Label>
            <Input
              id="physicianName"
              name="physicianName"
              required
              aria-required="true"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="physicianPhone">
              Phone <span aria-hidden="true">*</span>
            </Label>
            <Input
              id="physicianPhone"
              name="physicianPhone"
              type="tel"
              required
              aria-required="true"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="physicianFax">Fax</Label>
            <Input
              id="physicianFax"
              name="physicianFax"
              type="tel"
              className="mt-1"
            />
          </div>
          <div>
            <Label htmlFor="physicianEmail">Email</Label>
            <Input
              id="physicianEmail"
              name="physicianEmail"
              type="email"
              className="mt-1"
            />
          </div>
        </div>
      </fieldset>

      <Button type="submit" size="lg" disabled={submitting}>
        {submitting ? "Submitting…" : "Submit Referral"}
      </Button>
    </form>
  );
}

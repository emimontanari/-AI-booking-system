"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";
import { useMutation } from "convex/react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { dashboardApi, type Organization } from "@/components/dashboard/data";
import {
  listSupportedVerticalOptions,
  type VerticalId,
} from "@/lib/vertical-options";

const options = listSupportedVerticalOptions();

/**
 * Settings-screen counterpart to the onboarding vertical picker
 * (`vertical-onboarding.tsx`). Context-only: changing the industry here
 * updates `organizations.industry` for future agent sessions and labels — it
 * never retroactively overwrites terminology or offerings already
 * customized by the org (enforced server-side in `updateCurrent`).
 */
export function WorkspaceVerticalEditor({
  organization,
}: {
  organization: Organization;
}) {
  const updateCurrent = useMutation(dashboardApi.organizations.updateCurrent);
  const currentId = (organization.industry || "generic") as VerticalId;
  const [selected, setSelected] = useState<VerticalId>(currentId);
  const [saving, setSaving] = useState(false);
  const canEdit =
    organization.role === "admin" || organization.role === "owner";
  const isDirty = selected !== currentId;

  async function handleSave() {
    if (!canEdit) {
      toast.error("An organization admin must change the workspace industry.");
      return;
    }
    setSaving(true);
    try {
      await updateCurrent({ industry: selected });
      toast.success("Workspace industry updated");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not update workspace industry",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card className="bg-white">
      <CardHeader className="border-b border-black/8 pb-4">
        <div className="flex items-center gap-2">
          <Building2 className="size-4 text-primary" />
          <CardTitle className="font-heading text-xl tracking-tight">
            Industry
          </CardTitle>
        </div>
        <CardDescription className="mt-1 text-xs leading-5">
          Tailors the receptionist&apos;s persona and starter content.
          Changing this only affects new agent sessions and labels going
          forward — it never overwrites terminology or offerings you&apos;ve
          already customized.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="space-y-1.5">
          <Label htmlFor="workspace-industry">Current industry</Label>
          <Select
            value={selected}
            onValueChange={(value) => setSelected(value as VerticalId)}
            disabled={!canEdit || saving}
          >
            <SelectTrigger id="workspace-industry" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button
          type="button"
          size="sm"
          disabled={!canEdit || saving || !isDirty}
          onClick={() => void handleSave()}
        >
          {saving ? "Saving…" : "Save industry"}
        </Button>
      </CardContent>
    </Card>
  );
}

"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useOrganization } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { toast } from "sonner";

import {
  dashboardApi,
  defaultTerminology,
  normalizeTerminology,
  type Organization,
  type Terminology,
} from "@/components/dashboard/data";
import { VerticalOnboarding } from "@/components/dashboard/vertical-onboarding";
import type { VerticalId } from "@/lib/vertical-options";

type WorkspaceContextValue = {
  orgSlug: string;
  organization: Organization | null;
  terminology: Terminology;
  isBootstrapping: boolean;
};

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({
  children,
  orgSlug,
}: {
  children: ReactNode;
  orgSlug: string;
}) {
  const { organization: clerkOrganization, isLoaded } = useOrganization();
  const organization = useQuery(dashboardApi.organizations.current, {});
  const bootstrapCurrent = useMutation(
    dashboardApi.organizations.bootstrapCurrent,
  );
  const [isCreating, setIsCreating] = useState(false);
  const [hasRequestedBootstrap, setHasRequestedBootstrap] = useState(false);

  const needsVerticalSelection =
    isLoaded && Boolean(clerkOrganization) && organization === null;

  async function completeBootstrap(industry: VerticalId) {
    if (!clerkOrganization || hasRequestedBootstrap) return;
    setHasRequestedBootstrap(true);
    setIsCreating(true);
    try {
      await bootstrapCurrent({
        name: clerkOrganization.name,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        locale: navigator.language,
        industry,
      });
    } catch (error) {
      setHasRequestedBootstrap(false);
      toast.error(
        error instanceof Error
          ? error.message
          : "Could not set up this workspace",
      );
    } finally {
      setIsCreating(false);
    }
  }

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      orgSlug,
      organization: organization ?? null,
      terminology: organization
        ? normalizeTerminology(organization.terminology)
        : defaultTerminology,
      isBootstrapping: organization === undefined || isCreating,
    }),
    [isCreating, organization, orgSlug],
  );

  if (needsVerticalSelection && !isCreating && !hasRequestedBootstrap) {
    return (
      <VerticalOnboarding
        organizationName={clerkOrganization?.name}
        isSubmitting={isCreating}
        onContinue={(industry) => void completeBootstrap(industry)}
      />
    );
  }

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider");
  }
  return value;
}

"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ROLE_OPTIONS } from "@/utils/roles";

export function RoleSelector() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState(ROLE_OPTIONS[0].label);
  const [searchOrCustomRole, setSearchOrCustomRole] = useState("");

  const filteredRoles = useMemo(() => {
    const query = searchOrCustomRole.trim().toLowerCase();
    if (!query) return ROLE_OPTIONS;
    return ROLE_OPTIONS.filter(
      (role) =>
        role.label.toLowerCase().includes(query) || role.description.toLowerCase().includes(query),
    );
  }, [searchOrCustomRole]);

  const matchesPredefinedRole = useMemo(
    () =>
      ROLE_OPTIONS.some(
        (role) => role.label.toLowerCase() === searchOrCustomRole.trim().toLowerCase(),
      ),
    [searchOrCustomRole],
  );

  const finalRole = useMemo(() => {
    const value = searchOrCustomRole.trim();
    if (!value) return selectedRole;
    return matchesPredefinedRole ? selectedRole : value;
  }, [matchesPredefinedRole, searchOrCustomRole, selectedRole]);

  return (
    <Card className="mx-auto mt-10 max-w-3xl">
      <h1 className="text-2xl font-bold text-slate-900">Choose Your Practice Role</h1>
      <p className="mt-2 text-slate-600">
        Select a role below or enter a custom role to personalize your interview session.
      </p>

      <label htmlFor="role-search" className="mt-6 block text-sm font-medium text-slate-700">
        Search role or enter custom role
      </label>
      <input
        id="role-search"
        value={searchOrCustomRole}
        onChange={(event) => setSearchOrCustomRole(event.target.value)}
        maxLength={80}
        placeholder="e.g. Frontend Developer or Business Analyst Intern"
        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-slate-900 outline-none ring-indigo-500 focus:ring"
      />

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {filteredRoles.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => {
              setSelectedRole(role.label);
              setSearchOrCustomRole(role.label);
            }}
            className={`rounded-xl border p-4 text-left transition ${
              selectedRole === role.label
                ? "border-indigo-600 bg-indigo-50"
                : "border-slate-200 bg-white hover:bg-slate-50"
            }`}
          >
            <h2 className="font-semibold text-slate-900">{role.label}</h2>
            <p className="text-sm text-slate-600">{role.description}</p>
          </button>
        ))}
      </div>

      {filteredRoles.length === 0 && (
        <p className="mt-3 text-sm text-slate-600">
          No predefined role matches. Your input will be used as a custom role.
        </p>
      )}

      <div className="mt-6 flex justify-end">
        <Button
          disabled={!finalRole.trim()}
          onClick={() => router.push(`/session?role=${encodeURIComponent(finalRole)}`)}
        >
          Start Interview Session
        </Button>
      </div>
    </Card>
  );
}

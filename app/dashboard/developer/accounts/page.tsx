import { redirect } from "next/navigation";
import {
  AccountsTabs,
  type AccountRecord,
} from "@/components/dashboard/accounts-tabs";
import { createClient } from "@/lib/supabase/server";

type Profile = {
  role?: string | null;
};

function normalizeAccounts(rows: unknown[] | null): AccountRecord[] {
  if (!rows) {
    return [];
  }

  return rows.map((row) => {
    const account = row as Partial<AccountRecord> & { id?: string | number };

    return {
      id: String(account.id ?? crypto.randomUUID()),
      full_name: account.full_name ?? null,
      role: account.role ?? null,
      avatar_url: account.avatar_url ?? null,
    };
  });
}

export default async function DeveloperAccountsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  if ((profile as Profile | null)?.role !== "developer") {
    redirect("/login");
  }

  const { data: accounts } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .order("role", { ascending: true });

  return (
    <AccountsTabs
      accounts={normalizeAccounts(accounts)}
      title="Account Registry"
      description="Developer console visibility into every profile row by account type for debugging access and role issues."
      consoleMode
    />
  );
}

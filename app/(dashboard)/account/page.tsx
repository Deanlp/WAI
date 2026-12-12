import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileForm } from "@/components/auth/profile-form";
import { signOut } from "@/app/(auth)/actions";
import { createClient, getUser } from "@/lib/supabase/server";
import { siteConfig } from "@/lib/site-config";
import { formatZAR } from "@/lib/utils";

export const metadata: Metadata = { title: "Account", robots: { index: false } };

const STATUS_LABEL = { paid: "Paid", pending: "Pending", failed: "Failed", cancelled: "Cancelled" } as const;

export default async function AccountPage() {
  const user = await getUser();
  if (!user) redirect("/login?redirect=/account");

  const supabase = await createClient();
  const [{ data: profile }, { data: orders }] = await Promise.all([
    supabase.from("profiles").select("full_name, email").eq("id", user.id).maybeSingle(),
    supabase.from("orders").select("order_id, amount_zar, status, created_at, courses(title), kits(title)").eq("user_id", user.id).order("created_at", { ascending: false }),
  ]);

  return (
    <div className="container max-w-3xl space-y-6 py-8 sm:py-12">
      <h1 className="text-3xl font-medium tracking-[-0.01em]">Account settings</h1>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Your details</CardTitle>
          <CardDescription>We only keep your name and email address.</CardDescription>
        </CardHeader>
        <CardContent>
          <ProfileForm fullName={profile?.full_name ?? ""} email={profile?.email ?? user.email ?? ""} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Password</CardTitle>
        </CardHeader>
        <CardContent>
          <Button asChild variant="outline">
            <Link href="/reset-password">Change password</Link>
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Purchases</CardTitle>
          <CardDescription>Your order history. Keep your order number for any payment queries.</CardDescription>
        </CardHeader>
        <CardContent>
          {orders && orders.length > 0 ? (
            <ul className="divide-y">
              {orders.map((o) => (
                <li key={o.order_id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <div>
                    <p className="font-medium">{(o.courses as { title: string } | null)?.title ?? (o.kits as { title: string } | null)?.title ?? "Order"}</p>
                    <p className="text-muted-foreground">
                      {o.order_id} · {new Date(o.created_at).toLocaleDateString("en-ZA", { dateStyle: "medium" })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{formatZAR(o.amount_zar)}</span>
                    <Badge variant={o.status === "paid" ? "success" : "secondary"}>{STATUS_LABEL[o.status]}</Badge>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No purchases yet.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Your data &amp; privacy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            Under POPIA you can ask for a copy of your data, ask us to correct it, or ask us to delete your account. Email{" "}
            <a className="font-medium text-primary underline" href={`mailto:${siteConfig.privacyEmail}`}>
              {siteConfig.privacyEmail}
            </a>{" "}
            and we&apos;ll respond within 30 days. See our{" "}
            <Link href="/privacy-policy" className="font-medium text-primary underline">
              Privacy Policy
            </Link>
            .
          </p>
          <form action={signOut}>
            <Button type="submit" variant="outline">
              Log out
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

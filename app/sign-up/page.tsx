import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";

export default async function SignUpPage() {
  if (process.env.ALLOW_SIGN_UP !== "true") redirect("/sign-in");
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) redirect("/sign-in");
  return <AuthForm mode="sign-up" />;
}

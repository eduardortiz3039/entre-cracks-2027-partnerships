import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findInvitation } from "@/lib/invitations";
import InvitationView from "@/components/profile/InvitationView";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Invitación · Entre Cracks 2027",
  robots: { index: false, follow: false, nocache: true, noarchive: true, nosnippet: true, noimageindex: true },
  referrer: "no-referrer",
};

export default function Page({ params }: { params: { token: string } }) {
  const inv = findInvitation(params.token); // validación del lado del servidor
  if (!inv) notFound(); // mismo 404 para token inexistente, inválido o vencido
  return <InvitationView inv={inv} />;
}

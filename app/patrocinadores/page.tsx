import type { Metadata } from "next";
import ProfilePage from "@/components/profile/ProfilePage";
import { profiles } from "@/data/profiles";

const p = profiles.patrocinadores;
export const metadata: Metadata = {
  title: `Entre Cracks 2027 · ${p.label}`,
  description: p.description,
  alternates: { canonical: p.path },
};
export default function Page() { return <ProfilePage profile="patrocinadores" />; }

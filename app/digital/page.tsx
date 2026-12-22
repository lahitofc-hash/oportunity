import { redirect } from "next/navigation";
export default function DigitalRedirectPage() {
  redirect("/?projetos=1");
}

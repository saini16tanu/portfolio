import { getCodingStats } from "@/lib/live";

export async function GET() {
  return Response.json(await getCodingStats());
}

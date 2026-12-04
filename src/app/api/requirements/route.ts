import requirements from "@/data/requirements.json";
import { parseRequirements } from "@/lib/requirements";

export function GET() {
  return Response.json(parseRequirements(requirements));
}

import { useOutletContext } from "react-router-dom";
import type { UserProfile } from "@/api-client";

/** ProfileLayout passes the loaded profile to its tab pages through the router outlet. */
export function useProfileOutlet(): UserProfile {
  return useOutletContext<UserProfile>();
}

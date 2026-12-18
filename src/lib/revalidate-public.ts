import { revalidatePath } from "next/cache";

/**
 * The public pages are stored and served without touching the database; their own timer is once a day (so a show that
 * has passed drops off). Anything that changes what the public sees calls this, so a change shows at once.
 */
const PUBLIC_PATHS = ["/", "/shows", "/music", "/photos", "/band", "/book", "/shop", "/epk", "/shows.ics"];

export function revalidatePublic(): void {
  for (const p of PUBLIC_PATHS) revalidatePath(p);
  revalidatePath("/shop/[slug]", "page");
}

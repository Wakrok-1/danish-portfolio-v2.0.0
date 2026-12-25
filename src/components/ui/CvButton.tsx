import { cvUrl } from "@/data/profile";
import Button from "./Button";

/** Shows nothing until a CV path is set in data/profile.ts. */
export default function CvButton({ label, size }: { label: string; size?: "md" | "sm" }) {
  if (!cvUrl) return null;
  return (
    <Button href={cvUrl} download size={size}>
      {label}
    </Button>
  );
}

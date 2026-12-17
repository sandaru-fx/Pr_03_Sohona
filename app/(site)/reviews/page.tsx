import type { Metadata } from "next";
import { ReviewsClient } from "./ReviewsClient";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Stories and reflections from families and elders preserving memories and wisdom with Mathaka QR.",
};

export default function ReviewsPage() {
  return <ReviewsClient />;
}

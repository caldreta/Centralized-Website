import { AssistantBox } from "@/components/assistant-box";
import { isAssistantEnabled } from "@/lib/pharmalink/assistant";

/** Renders nothing unless GEMINI_API_KEY is set, so the site works the same without it. */
export function Assistant({ className }: { className?: string }) {
  return isAssistantEnabled() ? <AssistantBox className={className} /> : null;
}

/**
 * Znacznik przy treściach wygenerowanych przez model AI.
 * Zwykły tekst w ramce, bez ikony, żeby nie odciągał uwagi od samej treści.
 */
export function AiMark({ label = "AI" }: { label?: string }) {
  return (
    <span className="ai-mark" title="Treść wygenerowana przez model AI">
      {label}
    </span>
  );
}

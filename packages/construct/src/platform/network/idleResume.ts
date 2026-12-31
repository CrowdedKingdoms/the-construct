/**
 * CrowdyJS 18.26+: a session released for idleness stays `inactive` until the
 * game calls `realtime.connect()` on the player's next input. Keep-alives and
 * unchanged keyframes do not count as gameplay, so a standing player is
 * released after the app idle timeout (15 minutes unless the app sets its own).
 */
export function resumeIdleRealtime(realtime: { status(): string; connect(): void }): boolean {
  if (realtime.status() !== 'inactive') return false;
  realtime.connect();
  return true;
}

const SIX_HOURS = 6 * 60 * 60;

/**
 * The running total a live project reports as { total }, refreshed at most every six hours.
 * Visitors never call the counter themselves. During a build an unreachable counter means no
 * number; afterwards it throws, so Next.js keeps serving the last page that had one.
 */
export async function getVisits(url: string): Promise<number | null> {
  try {
    const response = await fetch(url, { next: { revalidate: SIX_HOURS }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Visit counter answered ${response.status}`);
    const { total }: { total?: unknown } = await response.json();
    if (typeof total !== 'number') throw new Error('Visit counter sent no total');
    return total > 0 ? total : null;
  } catch (error) {
    if (process.env.NEXT_PHASE === 'phase-production-build') return null;
    throw error;
  }
}

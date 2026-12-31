import { describe, expect, it, vi } from 'vitest';

import { resumeIdleRealtime } from './idleResume';

describe('resumeIdleRealtime', () => {
  it('reconnects only when the session is inactive', () => {
    const connect = vi.fn();
    expect(resumeIdleRealtime({ status: () => 'connected', connect })).toBe(false);
    expect(resumeIdleRealtime({ status: () => 'reconnecting', connect })).toBe(false);
    expect(connect).not.toHaveBeenCalled();

    expect(resumeIdleRealtime({ status: () => 'inactive', connect })).toBe(true);
    expect(connect).toHaveBeenCalledTimes(1);
  });
});

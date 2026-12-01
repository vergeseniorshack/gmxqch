// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { describe, expect, it } from 'vitest';
import { esc } from '../src/util.js';

describe('esc', () => {
  it('neutralises markup in untrusted strings', () => {
    expect(esc('<img src=x onerror=alert(1)>"\'&')).not.toMatch(/[<>"']/);
  });
});

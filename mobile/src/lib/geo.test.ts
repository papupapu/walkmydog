import {
  haversineDistance,
  formatDuration,
  formatPace,
} from './geo';

describe('geo utilities', () => {
  describe('haversineDistance', () => {
    it('returns 0 for identical coordinates', () => {
      expect(haversineDistance(45.0, 9.0, 45.0, 9.0)).toBe(0);
    });

    it('calculates known distance: Milano → Roma ~477 km', () => {
      // Milano Duomo → Roma Colosseo
      const dist = haversineDistance(45.4642, 9.1900, 41.8902, 12.4922);
      expect(dist).toBeGreaterThan(470);
      expect(dist).toBeLessThan(485);
    });

    it('calculates known distance: Milano → Bologna ~200 km', () => {
      const dist = haversineDistance(45.4642, 9.1900, 44.4949, 11.3426);
      expect(dist).toBeGreaterThan(195);
      expect(dist).toBeLessThan(205);
    });

    it('is symmetric (A→B === B→A)', () => {
      const a = haversineDistance(45.0, 9.0, 46.0, 10.0);
      const b = haversineDistance(46.0, 10.0, 45.0, 9.0);
      expect(a).toBeCloseTo(b, 10);
    });

    it('handles negative coordinates (southern/western hemispheres)', () => {
      // Sydney → Buenos Aires
      const dist = haversineDistance(-33.8688, 151.2093, -34.6037, -58.3816);
      expect(dist).toBeGreaterThan(11000);
      expect(dist).toBeLessThan(12000);
    });
  });

  describe('formatDuration', () => {
    it('formats seconds only', () => {
      expect(formatDuration(30)).toBe('30s');
      expect(formatDuration(59)).toBe('59s');
    });

    it('formats minutes and seconds', () => {
      expect(formatDuration(60)).toBe('1m 0s');
      expect(formatDuration(90)).toBe('1m 30s');
      expect(formatDuration(3599)).toBe('59m 59s');
    });

    it('formats hours, minutes', () => {
      expect(formatDuration(3600)).toBe('1h 0m');
      expect(formatDuration(3660)).toBe('1h 1m');
      expect(formatDuration(7320)).toBe('2h 2m');
    });
  });

  describe('formatPace', () => {
    it('returns placeholder for zero/negative/NaN', () => {
      expect(formatPace(0)).toBe("--'--\"/km");
      expect(formatPace(-5)).toBe("--'--\"/km");
      expect(formatPace(NaN)).toBe("--'--\"/km");
      expect(formatPace(Infinity)).toBe("--'--\"/km");
    });

    it('formats whole minutes', () => {
      expect(formatPace(5)).toBe("5'00\"");
      expect(formatPace(6)).toBe("6'00\"");
    });

    it('formats minutes and seconds', () => {
      expect(formatPace(5.5)).toBe("5'30\"");
      expect(formatPace(4.25)).toBe("4'15\"");
      expect(formatPace(7.75)).toBe("7'45\"");
    });

    it('rounds seconds', () => {
      expect(formatPace(5.333)).toBe("5'20\""); // 0.333*60 = 20
      expect(formatPace(5.666)).toBe("5'40\""); // 0.666*60 = 40
    });
  });
});
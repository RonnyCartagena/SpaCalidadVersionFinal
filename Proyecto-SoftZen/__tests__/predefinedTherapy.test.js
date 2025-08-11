// Ejecuta con Node ESM: ver jest.config y script "test" más abajo
import { therapyTypes } from '../predefinedTherapy.js';


describe('therapyTypes data', () => {
  test('contiene categorías conocidas y son listas', () => {
    expect(therapyTypes).toHaveProperty('anxiety');
    expect(therapyTypes).toHaveProperty('arthritis');
    expect(Array.isArray(therapyTypes.anxiety)).toBe(true);
    expect(Array.isArray(therapyTypes.arthritis)).toBe(true);
  });

  test('cada postura tiene los campos requeridos y URLs válidas', () => {
    for (const [type, list] of Object.entries(therapyTypes)) {
      expect(Array.isArray(list)).toBe(true);
      expect(list.length).toBeGreaterThan(0);

      const ids = new Set();
      for (const item of list) {
        expect(item).toEqual(
          expect.objectContaining({
            id: expect.any(Number),
            name: expect.any(String),
            instructions: expect.any(String),
            benefits: expect.any(String),
            modifications: expect.any(String),
            videoUrl: expect.any(String),
            image: expect.any(String),
          })
        );
        if ('sanskrit' in item) expect(typeof item.sanskrit).toBe('string');

        // URLs mínimamente válidas
        expect(item.videoUrl).toMatch(/^https?:\/\//);
        expect(item.image).toMatch(/^https?:\/\//);

        // IDs únicos por tipo
        expect(ids.has(item.id)).toBe(false);
        ids.add(item.id);
      }
    }
  });
});

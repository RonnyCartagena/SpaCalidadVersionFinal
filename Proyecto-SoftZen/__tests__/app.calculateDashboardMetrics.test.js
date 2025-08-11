

// app.js expone CommonJS para Jest (module.exports).
// Si tu repo es ESM ("type":"module"), ejecutaremos Jest con vm-modules (ver abajo).
const { TherapeuticYogaApp } = require('../public/app.js');

describe('calculateDashboardMetrics', () => {
  const calculate = TherapeuticYogaApp.prototype.calculateDashboardMetrics;

  test('calcula todas las métricas correctamente', () => {
    const patients = [
      {
        name: 'Ana',
        assigned_series: JSON.stringify({ total_sessions: 10, therapy_type: 'anxiety' }),
        current_session: 3
      },
      {
        name: 'Luis',
        assigned_series: JSON.stringify({ total_sessions: 5, therapy_type: 'arthritis' }),
        current_session: 5
      },
      { name: 'Mia', email: 'm@x.com' } // sin serie
    ];

    const series = [
      { therapy_type: 'anxiety' },
      { therapy_type: 'arthritis' },
      { therapy_type: 'anxiety' }
    ];

    const result = calculate(patients, series);

    expect(result.totalPatients).toBe(3);
    expect(result.activePatients).toBe(2);
    expect(result.completedSessions).toBe(8);
    expect(result.totalSeries).toBe(3);

    const expectedAvg =
      Math.round(((3 / 10) * 100 + (5 / 5) * 100) / 2);
    expect(result.averageProgress).toBe(expectedAvg);

    expect(result.therapyDistribution).toEqual({ anxiety: 2, arthritis: 1 });

    expect(result.patientsWithProgress).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ name: 'Ana', progress: Math.round((3 / 10) * 100) }),
        expect.objectContaining({ name: 'Luis', progress: 100 })
      ])
    );
  });

  test('maneja entradas vacías', () => {
    const result = calculate([], []);
    expect(result.totalPatients).toBe(0);
    expect(result.totalSeries).toBe(0);
    expect(result.averageProgress).toBe(0);
    expect(result.patientsWithProgress).toEqual([]);
    expect(result.therapyDistribution).toEqual({});
  });
});

describe('calculateDashboardMetrics', () => {
  const calculate = TherapeuticYogaApp.prototype.calculateDashboardMetrics;

  test('calcula correctamente el total de pacientes sin sesión asignada', () => {
    const patients = [
      { name: 'Ana', assigned_series: JSON.stringify({ total_sessions: 10 }), current_session: 5 },
      { name: 'Luis', assigned_series: JSON.stringify({ total_sessions: 5 }), current_session: 5 },
      { name: 'Mia', email: 'm@x.com' } // sin serie
    ];

    const series = [
      { therapy_type: 'anxiety' },
      { therapy_type: 'arthritis' }
    ];

    const result = calculate(patients, series);

    // Esperamos que totalPatients sea 3, y activePatients 2 ya que Mia no tiene serie asignada
    expect(result.totalPatients).toBe(3);
    expect(result.activePatients).toBe(2); // Total pacientes con serie
  });

  test('calcula correctamente el progreso promedio en series con datos parciales', () => {
    const patients = [
      { name: 'Carlos', assigned_series: JSON.stringify({ total_sessions: 10 }), current_session: 7 },
      { name: 'Elena', assigned_series: JSON.stringify({ total_sessions: 8 }), current_session: 4 }
    ];

    const series = [
      { therapy_type: 'back_pain' },
      { therapy_type: 'arthritis' }
    ];

    const result = calculate(patients, series);

    const expectedAvg = Math.round(((7 / 10) * 100 + (4 / 8) * 100) / 2);
    expect(result.averageProgress).toBe(expectedAvg);
  });
});

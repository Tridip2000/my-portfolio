// Linear regression trained with batch gradient descent, written from scratch.
export interface Point {
  x: number;
  y: number;
}

export interface Model {
  slope: number;
  intercept: number;
}

export const LEARNING_RATE = 0.1;
export const UNTRAINED: Model = { slope: 0, intercept: 0 };

export function predict(model: Model, x: number): number {
  return model.slope * x + model.intercept;
}

export function trainStep(model: Model, points: readonly Point[], rate = LEARNING_RATE): Model {
  if (points.length === 0) return model;
  const gradient = points.reduce(
    (sum, p) => {
      const error = predict(model, p.x) - p.y;
      return { slope: sum.slope + error * p.x, intercept: sum.intercept + error };
    },
    { slope: 0, intercept: 0 },
  );
  const scale = (2 * rate) / points.length;
  return {
    slope: model.slope - scale * gradient.slope,
    intercept: model.intercept - scale * gradient.intercept,
  };
}

export function train(model: Model, points: readonly Point[], steps: number): Model {
  return Array.from({ length: steps }).reduce<Model>((m) => trainStep(m, points), model);
}

export function meanAbsoluteError(model: Model, points: readonly Point[]): number {
  if (points.length === 0) return 0;
  return points.reduce((sum, p) => sum + Math.abs(predict(model, p.x) - p.y), 0) / points.length;
}

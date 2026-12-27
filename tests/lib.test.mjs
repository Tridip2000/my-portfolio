import assert from "node:assert/strict";
import { test } from "node:test";
import { planCapacity } from "../lib/capacity.ts";
import { UNTRAINED, meanAbsoluteError, predict, train, trainStep } from "../lib/regression.ts";

const base = { dailyUsers: 86_400, requestsPerUser: 10, peakFactor: 10, responseMs: 700, cacheHitPercent: 80 };

test("works out load, in-flight requests, instances and database reads", () => {
  const plan = planCapacity(base);
  assert.equal(plan.averageRps, 10);
  assert.equal(plan.peakRps, 100);
  assert.equal(plan.inFlight, 70);
  assert.equal(plan.instances, 3); // 70 / 35 = 2, plus one spare
  assert.ok(Math.abs(plan.databaseRps - 20) < 1e-9);
});

test("never plans fewer than two instances", () => {
  assert.equal(planCapacity({ ...base, dailyUsers: 1 }).instances, 2);
});

test("a full cache removes database reads and faster responses need fewer instances", () => {
  assert.equal(planCapacity({ ...base, cacheHitPercent: 100 }).databaseRps, 0);
  const slow = planCapacity({ ...base, responseMs: 2000 }).instances;
  assert.ok(planCapacity({ ...base, responseMs: 200 }).instances < slow);
});

test("training recovers a known line", () => {
  const points = [0, 0.25, 0.5, 0.75, 1].map((x) => ({ x, y: 2 * x + 1 }));
  const model = train(UNTRAINED, points, 2000);
  assert.ok(Math.abs(model.slope - 2) < 0.01);
  assert.ok(Math.abs(predict(model, 2) - 5) < 0.02);
  assert.ok(meanAbsoluteError(model, points) < 0.01);
});

test("a training step does not change its input, and no data is a no-op", () => {
  const model = Object.freeze({ slope: 1, intercept: 1 });
  assert.notDeepEqual(trainStep(model, [{ x: 1, y: 5 }]), model);
  assert.deepEqual(trainStep(model, []), model);
  assert.equal(meanAbsoluteError(model, []), 0);
});

/**
 * AIG Simulation Engine — High-Precision Arithmetic Helpers (MAT-01)
 * [Ref: BIZ_LOGIC.Section_1.1] Precision Retention: currency/cost values
 * must keep 4+ decimal places in memory (mathjs BigNumber, 64-digit config).
 */
import * as math from 'mathjs';

export const fAdd = (a: number, b: number): number =>
  Number(math.add(math.bignumber(a), math.bignumber(b)));

export const fSub = (a: number, b: number): number =>
  Number(math.subtract(math.bignumber(a), math.bignumber(b)));

export const fMul = (a: number, b: number): number =>
  Number(math.multiply(math.bignumber(a), math.bignumber(b)));

export const fDiv = (a: number, b: number): number =>
  b === 0 ? 0 : Number(math.divide(math.bignumber(a), math.bignumber(b)));

export const fPow = (a: number, exponent: number): number =>
  Number(math.pow(math.bignumber(a), math.bignumber(exponent)));

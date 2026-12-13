const test = require('node:test');
const assert = require('node:assert/strict');
const { estimate, difference } = require('../balance-engine.js');

const asOf = '2026-02-28';

test('deposit estimate applies only linked income and expenses after the confirmed date', () => {
  const account = { id: 'bank-1', type: 'Deposit', currency: 'HKD', lastConfirmedBalance: 1000, lastConfirmedDate: '2026-02-01' };
  const journal = [
    { date: '2026-02-01', kind: 'Expense', amount: 50, currency: 'HKD', balanceAccountId: 'bank-1' },
    { date: '2026-02-02', kind: 'Expense', amount: 100, currency: 'HKD', balanceAccountId: 'bank-1' },
    { date: '2026-02-03', kind: 'Income', amount: 25, currency: 'HKD', balanceAccountId: 'bank-1' },
    { date: '2026-03-01', kind: 'Income', amount: 40, currency: 'HKD', balanceAccountId: 'bank-1' },
    { date: '2026-02-04', kind: 'Expense', amount: 99, currency: 'HKD', balanceAccountId: 'another-bank' },
  ];
  const result = estimate(account, journal, [], asOf);
  assert.equal(result.available, true);
  assert.equal(result.balance, 925);
  assert.equal(result.applied, 2);
});

test('credit-card purchases increase positive debt and income/refunds and repayments decrease it', () => {
  const account = { id: 'card-1', type: 'Credit card', currency: 'HKD', balance: 500, balanceDate: '2026-02-01' };
  const journal = [
    { date: '2026-02-02', kind: 'Expense', amount: 100, currency: 'HKD', cardAccountId: 'card-1' },
    { date: '2026-02-03', kind: 'Income', amount: 20, currency: 'HKD', balanceAccountId: 'card-1' },
  ];
  const transfers = [
    { date: '2026-02-04', kind: 'Credit card repayment', fromAccountId: 'bank-1', fromAmount: 80, fromCurrency: 'HKD', toAccountId: 'card-1', toAmount: 80, toCurrency: 'HKD' },
    { date: '2026-02-05', kind: 'Internal transfer', fromAccountId: 'card-1', fromAmount: 30, fromCurrency: 'HKD', toAccountId: 'wallet-1', toAmount: 30, toCurrency: 'HKD' },
  ];
  assert.equal(estimate(account, journal, transfers, asOf).balance, 530);
});

test('wallet balance receives transfers and decreases with recorded wallet spending', () => {
  const account = { id: 'octopus-1', type: 'Wallet', currency: 'HKD', lastConfirmedBalance: 200, lastConfirmedDate: '2026-02-01' };
  const journal = [{ date: '2026-02-03', kind: 'Expense', amount: 18, currency: 'HKD', walletAccountKey: 'octopus-1' }];
  const transfers = [{ date: '2026-02-02', fromAccountId: 'card-1', fromAmount: 100, fromCurrency: 'HKD', toAccountId: 'octopus-1', toAmount: 100, toCurrency: 'HKD' }];
  assert.equal(estimate(account, journal, transfers, asOf).balance, 282);
});

test('statement lines are not balance movements; mismatched-currency journal rows are not converted silently', () => {
  const account = { id: 'bank-1', type: 'Deposit', currency: 'HKD', balance: 100, balanceDate: '2026-02-01' };
  const journal = [{ date: '2026-02-02', kind: 'Expense', amount: 10, currency: 'USD', balanceAccountId: 'bank-1' }];
  const result = estimate(account, journal, [], asOf);
  assert.equal(result.balance, 100);
  assert.equal(result.applied, 0);
  assert.equal(result.unapplied, 1);
  assert.equal(difference(120, 110), -10);
});

test('estimation requires a confirmed balance date and uses the statement date as the cutoff', () => {
  assert.equal(estimate({ id: 'a', type: 'Deposit', currency: 'HKD', balance: 10 }, [], [], asOf).available, false);
  const account = { id: 'a', type: 'Deposit', currency: 'HKD', balance: 10, balanceDate: '2026-02-10' };
  const result = estimate(account, [{ date: '2026-02-11', kind: 'Income', amount: 5, currency: 'HKD', balanceAccountId: 'a' }], [], '2026-02-09');
  assert.equal(result.available, false);
  assert.equal(result.reason, 'cutoff-before-baseline');
});

test('mortgage liability estimates use positive debt and apply repayments only on the liability leg', () => {
  const mortgage = { id: 'mortgage-1', type: 'Mortgage', currency: 'HKD', lastConfirmedBalance: 500000, lastConfirmedDate: '2026-02-01' };
  const journal = [
    { date: '2026-02-02', kind: 'Expense', amount: 100, currency: 'HKD', balanceAccountId: 'mortgage-1' },
    { date: '2026-02-03', kind: 'Income', amount: 25, currency: 'HKD', balanceAccountId: 'mortgage-1' },
  ];
  const transfers = [{ date: '2026-02-04', kind: 'Credit card repayment', fromAccountId: 'bank-1', fromAmount: 1000, fromCurrency: 'HKD', toAccountId: 'mortgage-1', toAmount: 1000, toCurrency: 'HKD' }];
  const result = estimate(mortgage, journal, transfers, asOf);
  assert.equal(result.balance, 499075);
  assert.equal(result.applied, 3);
});

test('transfer legs with a different currency are excluded and reported, not converted implicitly', () => {
  const account = { id: 'bank-1', type: 'Deposit', currency: 'HKD', balance: 1000, balanceDate: '2026-02-01' };
  const transfers = [{ date: '2026-02-02', fromAccountId: 'bank-1', fromAmount: 10, fromCurrency: 'USD', toAccountId: 'wallet-1', toAmount: 78, toCurrency: 'HKD' }];
  const result = estimate(account, [], transfers, asOf);
  assert.equal(result.balance, 1000);
  assert.equal(result.applied, 0);
  assert.equal(result.unapplied, 1);
});

test('entries on the confirmed date are excluded while entries on the estimate date are included', () => {
  const account = { id: 'wallet-1', type: 'Wallet', currency: 'HKD', balance: 200, balanceDate: '2026-02-01' };
  const journal = [
    { date: '2026-02-01', kind: 'Expense', amount: 12, currency: 'HKD', balanceAccountId: 'wallet-1' },
    { date: '2026-02-28', kind: 'Expense', amount: 18, currency: 'HKD', balanceAccountId: 'wallet-1' },
  ];
  const result = estimate(account, journal, [], asOf);
  assert.equal(result.balance, 182);
  assert.equal(result.applied, 1);
});

test('invalid dates and negative movement amounts are not silently applied', () => {
  const account = { id: 'bank-1', type: 'Deposit', currency: 'HKD', balance: 100, balanceDate: '2026-02-01' };
  const journal = [
    { date: '2026-02-02', kind: 'Expense', amount: -5, currency: 'HKD', balanceAccountId: 'bank-1' },
    { date: 'not-a-date', kind: 'Income', amount: 15, currency: 'HKD', balanceAccountId: 'bank-1' },
  ];
  const result = estimate(account, journal, [], asOf);
  assert.equal(result.balance, 100);
  assert.equal(result.applied, 0);
  assert.equal(result.unapplied, 2);
});

test('blank confirmed balances are unavailable and blank transaction amounts are not treated as zero', () => {
  const missing = estimate({ id: 'bank-1', type: 'Deposit', currency: 'HKD', balance: '', balanceDate: '2026-02-01' }, [], [], asOf);
  assert.equal(missing.available, false);
  const account = { id: 'bank-1', type: 'Deposit', currency: 'HKD', balance: 100, balanceDate: '2026-02-01' };
  const result = estimate(account, [{ date: '2026-02-02', kind: 'Expense', amount: '', currency: 'HKD', balanceAccountId: 'bank-1' }], [], asOf);
  assert.equal(result.balance, 100);
  assert.equal(result.unapplied, 1);
});

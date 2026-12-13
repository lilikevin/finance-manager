const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const sandbox = { window: { LedgerI18n: { language: 'en' } }, Intl, Date, URL, console };
vm.runInNewContext(fs.readFileSync(require.resolve('../card-guide.js'), 'utf8'), sandbox, { filename: 'card-guide.js' });
const guide = sandbox.window.LedgerCardGuide;
const { periodRange, matchesOffer, segmentCalc, preferences } = guide.testing;

function stateWithJournal(journal, cardGuide = []) {
  return { journal, cardGuide, accounts: [{ id: 'card-1', name: 'Card account', type: 'Credit card' }], settings: { baseCurrency: 'HKD' } };
}

test('public catalogue has 14 generic products and blank user choices', () => {
  assert.equal(guide.reference.cards.length, 14);
  assert.equal(guide.reference.categories.some(x => x.id === 'education' && x.best === 'hang-seng-cuhk'), true);
  assert.equal(guide.reference.categories.find(x => x.id === 'alipay-crossborder').best, 'sc-apoint');
  assert.equal(guide.reference.cards.find(x => x.id === 'sc-apoint').status.includes('user-provided'), true);
  const prefs = preferences({ cardGuide: [] });
  assert.deepEqual(Array.from(prefs.heldCardIds), []);
  assert.equal(prefs.visaBonusCategory, '');
  assert.deepEqual(Object.keys(prefs.accountMap), []);
});

test('period boundaries use calendar months, quarters, years and Jul-Jun fiscal years', () => {
  assert.equal(periodRange('month', '2026-12').start, '2026-12-01');
  assert.equal(periodRange('quarter', '2026-12').start, '2026-10-01');
  assert.equal(periodRange('year', '2026-12').end, '2027-01-01');
  assert.equal(periodRange('fiscal', '2026-06').start, '2025-07-01');
  assert.equal(periodRange('fiscal', '2026-07').start, '2026-07-01');
  assert.equal(periodRange('half-year', '2026-06').end, '2026-07-01');
  assert.equal(periodRange('half-year', '2026-07').start, '2026-07-01');
});

test('Red designated merchant matching is case-insensitive and only uses merchant field', () => {
  assert.equal(matchesOffer({ merchant: 'BAKEHOUSE Central', description: 'unrelated' }, 'red-merchant', {}), true);
  assert.equal(matchesOffer({ merchant: 'olive young south korea' }, 'red-merchant', {}), true);
  assert.equal(matchesOffer({ merchant: 'Unknown Shop', description: 'Bakehouse' }, 'red-merchant', {}), false);
});

test('Visa Signature selected categories match English and Traditional Chinese journal labels', () => {
  assert.equal(matchesOffer({ category: 'Dining' }, 'visa-category', { visaBonusCategory: 'Dining' }), true);
  assert.equal(matchesOffer({ category: '餐飲' }, 'visa-category', { visaBonusCategory: 'Dining' }), true);
});

test('calculator splits spend at the EarnMore Jul-Jun cap and applies post-cap rate', () => {
  const row = { id: 'prior', cardAccountId: 'card-1', kind: 'Expense', date: '2026-07-10', currency: 'HKD', amount: 149900, category: 'Retail' };
  const state = stateWithJournal([row]);
  const html = segmentCalc('earnmore', 'retail', 200, '2026-07', { accountMap: { earnmore: 'card-1' } }, state);
  assert.match(html, /Within cap: HK\$100\.00 × 2\.00%/);
  assert.match(html, /Over cap: HK\$100\.00 × 1\.00%/);
  assert.match(html, /Estimated reward: HK\$3\.00/);
});

test('EarnMore retail cap does not count dining transactions when category is recorded', () => {
  const state = stateWithJournal([
    { id: 'dining', cardAccountId: 'card-1', kind: 'Expense', date: '2026-07-10', currency: 'HKD', amount: 149900, category: 'Dining' },
    { id: 'retail', cardAccountId: 'card-1', kind: 'Expense', date: '2026-07-11', currency: 'HKD', amount: 100, category: 'General local retail' },
  ]);
  const html = segmentCalc('earnmore', 'retail', 200, '2026-07', { accountMap: { earnmore: 'card-1' } }, state);
  assert.match(html, /Within cap: HK\$200\.00 × 2\.00%/);
  assert.match(html, /Estimated reward: HK\$4\.00/);
});

test('Visa Signature dining estimate requires the matching user-selected category', () => {
  const blocked = segmentCalc('hsbc-visa-signature', 'dining', 100, '2026-12', { visaBonusCategory: '' }, stateWithJournal([]));
  assert.match(blocked, /Select Dining as your Visa Signature bonus category/);
  const allowed = segmentCalc('hsbc-visa-signature', 'dining', 100, '2026-12', { visaBonusCategory: 'Dining' }, stateWithJournal([]));
  assert.match(allowed, /2\.40%/);
});

test('quota shows 80 percent warning and exhausted state for Red named merchants', () => {
  function renderAt(spend) {
    const state = stateWithJournal([{ id: 'x', cardAccountId: 'card-1', kind: 'Expense', date: '2026-12-02', currency: 'HKD', amount: spend, category: 'Dining', merchant: 'sUsHiRo hOnG kOnG' }], [{ id: 'preferences', heldCardIds: ['hsbc-red'], accountMap: { 'hsbc-red': 'card-1' }, cardEdits: {} }]);
    return guide.render({ state, baseCurrency: 'HKD' });
  }
  const warning = renderAt(1000);
  assert.match(warning, /Near cap \(80%\+\)/);
  assert.match(warning, /cg-quota warning/);
  const exhausted = renderAt(1250);
  assert.match(exhausted, /Exhausted/);
  assert.match(exhausted, /cg-quota exhausted/);
  const farAboveCap = renderAt(10000);
  assert.match(farAboveCap, /Exhausted/);
  assert.match(farAboveCap, /cg-quota exhausted/);
});

test('Chinese mode supplies Chinese status labels and keeps public defaults unset', () => {
  sandbox.window.LedgerI18n.language = 'zh-Hant';
  assert.equal(guide.testing.statusZh('2026 phases only; 2027 renewal unannounced'), '只適用於 2026 階段；2027 續期未公布');
  const markup = guide.render({ state: stateWithJournal([], [{ id: 'preferences', heldCardIds: [], visaBonusCategory: '' }]), baseCurrency: 'HKD' });
  assert.match(markup, /沒有選取任何卡/);
  assert.match(markup, /未選擇/);
  assert.match(markup, /Standard Chartered A\. Point|渣打 A\. Point/);
});


test('EarnMore retail matching excludes the separate online-shopping category', () => {
  assert.equal(matchesOffer({ category: 'General local retail' }, 'retail', {}), true);
  assert.equal(matchesOffer({ category: 'Shopping' }, 'retail', {}), true);
  assert.equal(matchesOffer({ category: 'Online shopping' }, 'retail', {}), false);
  assert.equal(matchesOffer({ category: 'Online Shopping' }, 'retail', {}), false);
  assert.equal(matchesOffer({ category: '網上購物' }, 'retail', {}), false);
  assert.equal(matchesOffer({ category: 'Online shopping' }, 'online', {}), true);
  assert.equal(matchesOffer({ category: '網上購物' }, 'online', {}), true);
});

test('EarnMore retail cap counter leaves online-shopping spend out of the HK$150,000 tier', () => {
  sandbox.window.LedgerI18n.language = 'en';
  const state = stateWithJournal([
    { id: 'online', cardAccountId: 'card-1', kind: 'Expense', date: '2026-07-10', currency: 'HKD', amount: 149900, category: 'Online shopping' },
    { id: 'retail', cardAccountId: 'card-1', kind: 'Expense', date: '2026-07-11', currency: 'HKD', amount: 100, category: 'General local retail' },
  ]);
  const html = segmentCalc('earnmore', 'retail', 200, '2026-07', { accountMap: { earnmore: 'card-1' } }, state);
  assert.match(html, /Within cap: HK\$200\.00 × 2\.00%/);
  assert.match(html, /Cap used before this purchase: HK\$100\.00 \/ HK\$150,000\.00/);
  assert.match(html, /Estimated reward: HK\$4\.00/);
});

test('Citi Monday offer includes HKTVmall purchases and excludes the named payment channels', () => {
  const monday = '2026-12-14';
  assert.equal(matchesOffer({ date: monday, merchant: 'HKTVmall', category: 'Shopping' }, 'hktvmall-monday', {}), true);
  assert.equal(matchesOffer({ date: monday, merchant: 'HKTVmall', category: 'Online shopping', channel: 'Credit card' }, 'hktvmall-monday', {}), true);
  assert.equal(matchesOffer({ date: '2026-12-13', merchant: 'HKTVmall', category: 'Shopping' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'Other shop', description: 'PayAll' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'Citi HKTVmall Card Payment Channel' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'HKTVmall', description: 'Citi HKTVmall Card Payment Channel' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'HKTV Pay' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'hktvpay' }, 'hktvmall-monday', {}), false);
  assert.equal(matchesOffer({ date: monday, merchant: 'HKTVmall', channel: 'Citi HKTVmall Card Payment Channel' }, 'hktvmall-monday', {}), false);
});

test('Citi HKTVmall copy states that Monday spend includes HKTVmall and only the named channels are excluded', () => {
  const card = guide.reference.cards.find(x => x.id === 'citi-hktvmall');
  assert.match(card.bonus, /includes HKTVmall purchases/);
  assert.match(card.bonus, /Citi HKTVmall Card Payment Channel and HKTV Pay are excluded/);
  assert.doesNotMatch(card.bonus, /Monday other eligible spend/);
  const category = guide.reference.categories.find(x => x.id === 'hktvmall');
  assert.match(category.reward, /including HKTVmall purchases/);
  assert.match(category.rewardZh, /包括 HKTVmall 購物/);
});

test('CCB TRAVO calculator applies the user-supplied cap across the half-year, not one quarter', () => {
  sandbox.window.LedgerI18n.language = 'en';
  const state = stateWithJournal([
    { id: 'jan', cardAccountId: 'card-1', kind: 'Expense', date: '2026-01-15', currency: 'HKD', amount: 10000, category: 'Overseas spending' },
    { id: 'apr', cardAccountId: 'card-1', kind: 'Expense', date: '2026-04-15', currency: 'HKD', amount: 10000, category: 'Overseas spending' },
  ]);
  const html = segmentCalc('ccb-travo', 'overseas', 10000, '2026-05', { accountMap: { 'ccb-travo': 'card-1' } }, state);
  assert.match(html, /Within cap: HK\$5,000\.00 × 2\.05%/);
  assert.match(html, /Over cap: HK\$5,000\.00/);
});


test('A. Point promotion window uses the assumed start and inclusive 2027-02-28 end', () => {
  const range = periodRange('apoint-promo', '2027-02');
  assert.equal(range.start, '2026-12-01');
  assert.equal(range.end, '2027-03-01');
  assert.equal(matchesOffer({ merchant: 'Taobao', channel: 'E-payment', walletSource: 'AlipayHK' }, 'apoint-crossborder', {}), true);
  assert.equal(matchesOffer({ merchant: 'Local shop', channel: 'E-payment', walletSource: 'AlipayHK' }, 'apoint-crossborder', {}), false);
  assert.equal(matchesOffer({ merchant: 'Taobao', channel: 'Credit card', walletSource: '' }, 'apoint-crossborder', {}), false);
});

test('A. Point quota counts only linked AlipayHK cross-border purchases in the period and caps bonus points', () => {
  const rows = [
    { id: 'before', cardAccountId: 'card-1', kind: 'Expense', date: '2026-11-30', currency: 'HKD', amount: 5000, merchant: 'Taobao', channel: 'E-payment', walletSource: 'AlipayHK' },
    { id: 'start', cardAccountId: 'card-1', kind: 'Expense', date: '2026-12-01', currency: 'HKD', amount: 20000, merchant: 'Taobao', channel: 'E-payment', walletSource: 'AlipayHK' },
    { id: 'end', cardAccountId: 'card-1', kind: 'Expense', date: '2027-02-28', currency: 'HKD', amount: 15000, merchant: 'Pinduoduo', channel: 'E-payment', walletSource: 'AlipayHK' },
    { id: 'after', cardAccountId: 'card-1', kind: 'Expense', date: '2027-03-01', currency: 'HKD', amount: 5000, merchant: 'Taobao', channel: 'E-payment', walletSource: 'AlipayHK' },
    { id: 'local', cardAccountId: 'card-1', kind: 'Expense', date: '2027-01-10', currency: 'HKD', amount: 1000, merchant: 'Local shop', channel: 'E-payment', walletSource: 'AlipayHK' },
  ];
  const state = stateWithJournal(rows, [{ id: 'preferences', heldCardIds: ['sc-apoint'], accountMap: { 'sc-apoint': 'card-1' }, viewMonth: '2027-02' }]);
  const html = guide.render({ state, baseCurrency: 'HKD' });
  assert.match(html, /600,000\.00 \/ 600,000\.00 bonus A\. Point/);
  assert.match(html, /HK\$33,333\.33/);
  assert.match(html, /Exhausted/);
  const noLink = guide.render({ state: stateWithJournal(rows, [{ id: 'preferences', heldCardIds: ['sc-apoint'], accountMap: {} }]), baseCurrency: 'HKD' });
  assert.match(noLink, /No transactions counted/);
});

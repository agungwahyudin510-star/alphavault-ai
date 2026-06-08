// Script verifikasi sederhana untuk memvalidasi parser regex transaksi
// Jalankan dengan command: node verify-parser.js

const TX_REGEX = /^(BUY|SELL)\s+([A-Z0-9]+)\s+([0-9]+(?:\.[0-9]+)?)\s+([0-9]+(?:\.[0-9]+)?)$/i;

function parseCommand(text) {
  const trimmed = text.trim();
  const match = trimmed.match(TX_REGEX);

  if (!match) {
    return { success: false, error: 'Format command tidak cocok dengan regex.' };
  }

  return {
    success: true,
    type: match[1].toUpperCase(),
    asset: match[2].toUpperCase(),
    quantity: parseFloat(match[3]),
    price: parseFloat(match[4])
  };
}

// Test cases
const tests = [
  { input: 'BUY BTC 0.01 105000000', expected: { success: true, type: 'BUY', asset: 'BTC', quantity: 0.01, price: 105000000 } },
  { input: 'SELL ETH 0.5 56000000', expected: { success: true, type: 'SELL', asset: 'ETH', quantity: 0.5, price: 56000000 } },
  { input: 'buy sol 10.25 2450000', expected: { success: true, type: 'BUY', asset: 'SOL', quantity: 10.25, price: 2450000 } },
  { input: 'BUY   BTC   0.01   105000000', expected: { success: true, type: 'BUY', asset: 'BTC', quantity: 0.01, price: 105000000 } }, // multi space
  { input: 'HOLD BTC 0.01 105000000', expected: { success: false } }, // invalid action
  { input: 'BUY BTC -0.01 105000000', expected: { success: false } }, // negative quantity
  { input: 'BUY BTC 0.01abc 105000000', expected: { success: false } } // letters in quantity
];

console.log('--- MENJALANKAN UJI COBA REGEX PARSER ---');
let passed = 0;

tests.forEach((t, index) => {
  const res = parseCommand(t.input);
  let isMatch = false;

  if (t.expected.success) {
    isMatch = res.success && 
              res.type === t.expected.type && 
              res.asset === t.expected.asset && 
              res.quantity === t.expected.quantity && 
              res.price === t.expected.price;
  } else {
    isMatch = !res.success;
  }

  if (isMatch) {
    console.log(`✅ Test #${index + 1} PASSED: "${t.input}"`);
    passed++;
  } else {
    console.log(`❌ Test #${index + 1} FAILED: "${t.input}"`);
    console.log('   Hasil:', res);
    console.log('   Ekspektasi:', t.expected);
  }
});

console.log(`\nTotal: ${passed}/${tests.length} Pengujian Berhasil.`);
if (passed === tests.length) {
  console.log('🎉 SELURUH VERIFIKASI PARSER SUKSES!');
} else {
  process.exit(1);
}

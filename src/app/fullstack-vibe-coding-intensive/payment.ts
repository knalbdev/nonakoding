export function paymentDetails() {
  const amount = Number(process.env.INTENSIVE_PRICE);
  const bank = process.env.INTENSIVE_BANK?.trim();
  const account = process.env.INTENSIVE_ACCOUNT?.trim();
  const recipient = process.env.INTENSIVE_RECIPIENT?.trim();
  if (!Number.isSafeInteger(amount) || amount <= 0 || !bank || !account || !recipient) return null;
  return { amount, bank, account, recipient };
}

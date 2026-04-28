async function getAccountBalances() {
  try {
    const response = await fetch('https://api.plaid.com/accounts/balance/get', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(config)
    });
    
    const data = await response.json();
const balances = data.accounts.map(account => ({ account_id: account.account_id, name: account.name, available: account.balances.available, current: account.balances.current})); 
console.log(balances);


    
  } catch (error) {
    console.error('Error fetching item:', error);
  }
}
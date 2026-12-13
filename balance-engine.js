'use strict';
(function(root,factory){
  const api=factory();
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  if(root)root.LedgerBalanceEngine=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  const accountIdOf=entry=>String(entry?.balanceAccountId||entry?.accountId||entry?.cardAccountId||entry?.walletAccountKey||'');
  const isLiability=account=>account?.type==='Credit card'||account?.type==='Mortgage';
  const hasValue=value=>value!==null&&value!==undefined&&String(value).trim()!=='';
  const finiteAmount=value=>hasValue(value)&&Number.isFinite(Number(value))&&Number(value)>=0?Number(value):null;
  const finiteBalance=value=>hasValue(value)&&Number.isFinite(Number(value))?Number(value):null;
  function estimate(account,journal=[],transfers=[],asOfDate=''){
    const id=String(account?.id||''),currency=String(account?.currency||'').toUpperCase();
    const base=account?.lastConfirmedBalance??account?.balance;
    const baselineDate=String(account?.lastConfirmedDate||account?.balanceDate||'');
    const cutoff=String(asOfDate||new Date().toISOString().slice(0,10));
    const initial=finiteBalance(base);
    if(!id||initial===null||!/^\d{4}-\d{2}-\d{2}$/.test(baselineDate)||!/^\d{4}-\d{2}-\d{2}$/.test(cutoff)||cutoff<baselineDate){
      return {available:false,balance:null,baselineDate,asOfDate:cutoff,applied:0,unapplied:0,reason:cutoff<baselineDate?'cutoff-before-baseline':'missing-confirmed-balance-or-date'};
    }
    let balance=initial,applied=0,unapplied=0;
    for(const item of journal){
      if(accountIdOf(item)!==id||!['Income','Expense'].includes(item?.kind))continue;
      const date=String(item.date||''),amount=finiteAmount(item.amount);
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){unapplied++;continue;}
      if(date<=baselineDate||date>cutoff)continue;
      if(amount===null||String(item.currency||'').toUpperCase()!==currency){unapplied++;continue;}
      const signed= item.kind==='Expense' ? amount : -amount;
      balance+=isLiability(account)?signed:-signed;
      applied++;
    }
    for(const transfer of transfers){
      const from=String(transfer.fromAccountId||'')===id,to=String(transfer.toAccountId||'')===id;
      if(!from&&!to)continue;
      const date=String(transfer?.date||'');
      if(!/^\d{4}-\d{2}-\d{2}$/.test(date)){unapplied++;continue;}
      if(date<=baselineDate||date>cutoff)continue;
      if(from){
        const amount=finiteAmount(transfer.fromAmount);
        if(amount===null||String(transfer.fromCurrency||'').toUpperCase()!==currency){unapplied++;continue;}
        balance+=isLiability(account)?amount:-amount;applied++;
      }
      if(to){
        const amount=finiteAmount(transfer.toAmount);
        if(amount===null||String(transfer.toCurrency||'').toUpperCase()!==currency){unapplied++;continue;}
        balance+=isLiability(account)?-amount:amount;applied++;
      }
    }
    return {available:true,balance,baselineDate,asOfDate:cutoff,applied,unapplied,reason:''};
  }
  function difference(estimated,confirmed){
    const value=Number(estimated),target=Number(confirmed);
    return Number.isFinite(value)&&Number.isFinite(target)?target-value:null;
  }
  return {estimate,difference,accountIdOf};
});

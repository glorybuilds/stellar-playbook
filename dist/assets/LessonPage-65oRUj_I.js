import{C as re,r as f,j as o,c as ae}from"./index-XDdmefeB.js";import{s as d,d as oe,a as F,b as L,c as ie,m as ce,r as le,e as ue,f as de,i as he,g as C}from"./soroban-BZjfBm1X.js";const V="https://horizon-testnet.stellar.org",pe="https://friendbot.stellar.org",U="https://testnet.steexp.com/tx/",S=new d.Horizon.Server(V);function g(){const e=d.Keypair.random();return{publicKey:e.publicKey(),secret:e.secret()}}async function me(e){let t;try{t=await fetch(`${pe}?addr=${e}`)}catch{throw new Error("Could not reach Friendbot — check your internet connection and try again.")}if(t.status===429){const r=new Error("Friendbot rate limit hit (HTTP 429) — the testnet faucet limits requests per IP. Wait a few seconds, then press Retry.");throw r.kind="rate-limit",r}const n=await t.text().catch(()=>"");if(!t.ok&&/account_already_exists|already funded/i.test(n))return{funded:!0,friendbotTx:null,alreadyFunded:!0};if(!t.ok)throw new Error(`Friendbot funding failed (HTTP ${t.status}). ${n.slice(0,160)}`);let s={};try{s=JSON.parse(n)}catch{}return{funded:!0,friendbotTx:s.hash??null,alreadyFunded:!1}}async function Y(e,t,n="10",s=""){const r=d.Keypair.fromSecret(e);let a;try{a=await S.loadAccount(r.publicKey())}catch(h){throw(h==null?void 0:h.status)===404?new Error("Sender account not found on testnet — fund it with Friendbot first (step 2)."):j(h)}const i=await S.fetchBaseFee().catch(()=>100),l=new d.TransactionBuilder(a,{fee:i,networkPassphrase:d.Networks.TESTNET}).addOperation(d.Operation.payment({destination:t,asset:d.Asset.native(),amount:String(n)}));s&&l.addMemo(d.Memo.text(s));const b=l.setTimeout(30).build();b.sign(r);try{const h=await S.submitTransaction(b),k=h.hash;return{hash:k,explorerUrl:`${U}${k}`,ledger:h.ledger??null,successful:h.successful!==!1}}catch(h){throw j(h)}}async function be(e){let t;try{t=await fetch(`${V}/transactions/${e}`)}catch{throw new Error("Could not reach Horizon — check your internet connection and try again.")}if(t.status===404)throw new Error("Horizon has not seen this transaction yet — wait a second and press Run again.");if(!t.ok)throw new Error(`Horizon transaction lookup failed (HTTP ${t.status}).`);const n=await t.json();return{hash:n.hash??e,successful:n.successful===!0,ledger:n.ledger??null,memo:n.memo??"",memoType:n.memo_type??"none",operationTypes:Array.isArray(n.operation_types)?n.operation_types:[],createdAt:n.created_at??null}}function fe(e){return(e==null?void 0:e.kind)==="rate-limit"||/Could not reach Friendbot/.test((e==null?void 0:e.message)??"")}async function v(e,{attempts:t=4,delayMs:n=3e3}={}){let s;for(let r=0;r<t;r++)try{return await me(e)}catch(a){if(s=a,!fe(a)||r===t-1)throw a;await new Promise(i=>setTimeout(i,n))}throw s}function D(e){return`${U}${e}`}function ye(e){return`https://testnet.steexp.com/account/${e}`}async function we(e){try{const t=await S.transactions().transaction(e).call();return{hash:t.hash,memo:t.memo??"",memoType:t.memo_type??"none",ledger:t.ledger_attr??null,createdAt:t.created_at??null,successful:t.successful!==!1}}catch(t){throw(t==null?void 0:t.status)===404?new Error("Transaction not found on testnet yet — wait a second and press Run again."):j(t)}}async function G(e,t,n){let s;try{s=await S.loadAccount(e.publicKey())}catch(l){throw(l==null?void 0:l.status)===404?new Error(n):j(l)}const r=await S.fetchBaseFee().catch(()=>100),a=new d.TransactionBuilder(s,{fee:r,networkPassphrase:d.Networks.TESTNET});t(a);const i=a.setTimeout(30).build();i.sign(e);try{const l=await S.submitTransaction(i);return{hash:l.hash,ledger:l.ledger??null}}catch(l){throw j(l)}}async function W(e,t,n){const s=d.Keypair.fromSecret(e),r=new d.Asset(t,n);return{...await G(s,i=>i.addOperation(d.Operation.changeTrust({asset:r})),"Distribution account not found on testnet — fund it with Friendbot first (step 2)."),asset:`${t}:${n}`}}async function ge(e,t,n,s="1000"){const r=d.Keypair.fromSecret(e),a=new d.Asset(n,r.publicKey());return{...await G(r,l=>l.addOperation(d.Operation.payment({destination:t,asset:a,amount:String(s)})),"Issuer account not found on testnet — fund it with Friendbot first (step 2)."),code:n,amount:String(s)}}async function ve(e,t,n){let s;try{s=await S.loadAccount(e)}catch(a){throw(a==null?void 0:a.status)===404?new Error("Account not found on testnet yet — run step 2 first."):j(a)}const r=s.balances.find(a=>a.asset_type!=="native"&&a.asset_code===t&&a.asset_issuer===n);if(!r)throw new Error(`No ${t} balance on this account yet — complete the trustline (step 3) and issuance (step 4) first.`);return{balance:r.balance,limit:r.limit,code:r.asset_code,issuer:r.asset_issuer}}function j(e){var n,s,r,a;const t=(r=(s=(n=e==null?void 0:e.response)==null?void 0:n.data)==null?void 0:s.extras)==null?void 0:r.result_codes;if(t){const i=((a=t.operations)==null?void 0:a[0])??t.transaction??"unknown";return new Error(`Stellar rejected the transaction (result code: ${i}). This is the real error from Horizon.`)}return(e==null?void 0:e.status)===404?new Error("Not found on testnet — was the account funded first?"):new Error(`Network error: ${(e==null?void 0:e.message)??String(e)}`)}const Te={id:"lesson-1",number:1,title:"Your first Stellar payment",summary:"Generate a keypair, fund it on the public test network, pay a second account 10 XLM for real, and verify it on the block explorer. Four steps, every one of them hits Stellar."},xe=[{id:"step-1",title:"Generate a keypair",explain:"A Stellar account is just a keypair: a public key (starts with G) that receives funds, and a secret key (starts with S) that signs payments. Your browser generates both locally with cryptographic randomness — nothing is sent anywhere, and the same code runs in every real Stellar wallet.",code:`import { Keypair } from '@stellar/stellar-sdk'

// Generated in your browser, right now — no server involved.
const pair = Keypair.random()
const publicKey = pair.publicKey() // G…  share freely
const secret = pair.secret()       // S…  TESTNET-ONLY, never share on mainnet`,run:async()=>{const e=g();return{state:e,lines:[{label:"Public key (G…)",value:e.publicKey},{label:"Secret (S…)",value:e.secret,secret:!0}],note:"Generated in your browser. The secret signs your payment in step 3 and never leaves this page."}}},{id:"step-2",title:"Fund it on testnet with Friendbot",explain:"New accounts must hold a minimum balance, so testnet gives you a friendly faucet: Friendbot creates the account on-chain with 10,000 XLM. On mainnet there is no faucet — you buy or receive XLM — but the account mechanics are identical.",code:`// Friendbot creates the account on-chain with 10,000 XLM.
const res = await fetch(
  \`https://friendbot.stellar.org?addr=\${publicKey}\`
)
if (res.status === 429) {
  // rate limit per IP — wait a few seconds, retry
}
const body = await res.json()
console.log(body.hash) // the funding transaction on testnet`,run:async({prev:e})=>{const{publicKey:t}=e("step-1"),n=await v(t);return{ok:n.alreadyFunded?"Account already existed on testnet.":"Account created and funded with 10,000 XLM.",lines:n.friendbotTx?[{label:"Friendbot tx",value:n.friendbotTx}]:[]}}},{id:"step-3",title:"Send 10 XLM to a second account",explain:"A payment is a transaction: load the source account for its sequence number, add a payment operation (destination, asset, amount), set a time window, sign with the secret key, submit to Horizon. The button below builds a second random account for you and pays it 10 XLM — a real transaction, submitted to the real network.",code:`import {
  Horizon, Operation, Asset, Networks, TransactionBuilder,
} from '@stellar/stellar-sdk'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')
const source = await server.loadAccount(publicKey)

const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: recipientPublicKey, // G… of account 2
    asset: Asset.native(),           // XLM
    amount: '10',
  }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(secret)) // sign locally
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash) // your real tx hash`,run:async({prev:e})=>{const{publicKey:t,secret:n}=e("step-1"),s=g();await v(s.publicKey);const r=await Y(n,s.publicKey,"10");return{state:{hash:r.hash},ok:"Payment submitted and accepted by the network.",lines:[{label:"Recipient (G…)",value:s.publicKey},{label:"Tx hash",value:r.hash}],note:r.ledger?`Settled in testnet ledger ${r.ledger}.`:void 0}}},{id:"step-4",title:"Verify it on the explorer",explain:"Every settled transaction is public and permanent. This step asks Horizon — Stellar’s own API — for the transaction record by hash, and shows what the network reports: whether it succeeded, which ledger it landed in and which operations it contains. Then open the explorer to see the same thing rendered for humans. This is the proof your payment really happened.",code:`// Horizon is Stellar's API — CORS-enabled, so your browser can ask directly.
const res = await fetch(
  \`https://horizon-testnet.stellar.org/transactions/\${txHash}\`
)
const record = await res.json()
console.log(record.successful)       // true
console.log(record.ledger)           // e.g. 6507729
console.log(record.operation_types)  // ['payment']

// The human-readable explorer page for the same hash:
const url = \`https://testnet.steexp.com/tx/\${txHash}\``,run:async({prev:e})=>{const{hash:t}=e("step-3"),n=D(t),s=await be(t);return{ok:s.successful?`Horizon confirms the transaction succeeded in ledger ${s.ledger}.`:`Horizon reports the transaction did not succeed${s.ledger?` (ledger ${s.ledger})`:""}.`,lines:[{label:"Horizon status",value:s.successful?"successful ✓":"not successful"},{label:"Ledger",value:String(s.ledger??"unknown")},{label:"Operations",value:s.operationTypes.join(", ")||"none"},{label:"Tx hash",value:t}],note:s.createdAt?`Settled at ${s.createdAt} (from Horizon).`:void 0,link:{href:n,label:"Open your transaction on testnet.steexp.com"}}}}],Se={...Te,steps:xe},A="PLAY",I="1000",ke={id:"lesson-2",number:2,title:"Issue your own Stellar asset",summary:"Create an issuer and a distribution account, open a trustline, issue 1,000 units of a custom asset called PLAY, and read the balance straight from the ledger. Five steps, all real testnet transactions."},Ne=[{id:"step-1",title:"Create an issuer and a distribution account",explain:"Every asset on Stellar has an issuer account — its address becomes part of the asset’s identity. A second account, the distributor, will hold and send the asset to users. Both are ordinary Stellar keypairs generated in your browser. Keep the issuer secret safe: whoever holds it can create more units.",code:`import { Keypair } from '@stellar/stellar-sdk'

// Two independent accounts, both generated locally.
const issuer = Keypair.random()
const distributor = Keypair.random()

// The asset is named by CODE + ISSUER address:
const assetId = \`PLAY:\${issuer.publicKey()}\``,run:async()=>{const e=g(),t=g();return{state:{issuer:e,distributor:t},lines:[{label:"Issuer public key",value:e.publicKey},{label:"Issuer secret",value:e.secret,secret:!0},{label:"Distributor public key",value:t.publicKey},{label:"Distributor secret",value:t.secret,secret:!0}],note:"Keep the issuer secret safe — it is the only key that can create more PLAY."}}},{id:"step-2",title:"Fund both accounts with Friendbot",explain:"Every new Stellar account needs its minimum reserve. Friendbot creates both accounts on testnet with 10,000 XLM each in two separate funding transactions — the issuer needs XLM to pay fees when it issues, and the distributor needs XLM for its own reserve and fees.",code:`async function fund(publicKey) {
  const res = await fetch(
    \`https://friendbot.stellar.org?addr=\${publicKey}\`
  )
  if (res.status === 429) { /* rate limit — retry */ }
  return res.json() // { hash } = the funding tx
}

await fund(issuerPublic)

await fund(distributorPublic)`,run:async({prev:e})=>{const{issuer:t,distributor:n}=e("step-1"),s=await v(t.publicKey),r=await v(n.publicKey),a=[];return s.friendbotTx&&a.push({label:"Issuer funding tx",value:s.friendbotTx}),r.friendbotTx&&a.push({label:"Distributor funding tx",value:r.friendbotTx}),{ok:"Both accounts are live on testnet, funded with 10,000 XLM each.",lines:a,note:s.alreadyFunded||r.alreadyFunded?"One account already existed on testnet, so Friendbot skipped it.":void 0}}},{id:"step-3",title:"Open a trustline for PLAY",explain:"On Stellar an account cannot simply receive an asset — it must explicitly opt in with a trustline (a changeTrust operation) that names the asset code and issuer. This is what stops random tokens being air-dropped into your account. The distributor signs this transaction itself.",code:`const asset = new Asset('PLAY', issuerPublic)

const source = await server.loadAccount(distributorPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.changeTrust({ asset }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(distributorSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,run:async({prev:e})=>{const{issuer:t,distributor:n}=e("step-1"),s=await W(n.secret,A,t.publicKey);return{ok:`Trustline created: the distributor now accepts ${A}.`,lines:[{label:"Trustline tx",value:s.hash},{label:"Asset",value:`${A}:${t.publicKey}`}],note:s.ledger?`Settled in testnet ledger ${s.ledger}. A trustline is Stellar’s opt-in: no account can hold your asset without it.`:void 0}}},{id:"step-4",title:`Issue ${I} ${A} to the distributor`,explain:"Issuing an asset on Stellar is just a payment from the issuer. The issuer does not need a trustline for its own asset, and no smart contract is involved: one payment operation creates the units directly in the distributor’s trustline. From here the distributor can pay them to anyone who has opened a trustline for PLAY.",code:`const asset = new Asset('PLAY', issuerPublic)

const source = await server.loadAccount(issuerPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: distributorPublic,
    asset,                    // custom asset, not XLM
    amount: '1000',
  }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(issuerSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,run:async({prev:e})=>{const{issuer:t,distributor:n}=e("step-1"),s=await ge(t.secret,n.publicKey,A,I);return{ok:`Issued ${I} ${A} from the issuer to the distributor.`,lines:[{label:"Issuance tx",value:s.hash}],note:s.ledger?`Settled in testnet ledger ${s.ledger}. The issuer’s secret can always create more; the distributor’s cannot.`:void 0}}},{id:"step-5",title:"Read the balance straight from Horizon",explain:"No receipt to trust: ask the network itself. Horizon’s account endpoint lists every balance an account holds — including each custom asset with its code, issuer and limit. Below is the distributor account’s real PLAY balance, fetched live right now.",code:`const account = await server.loadAccount(distributorPublic)

const play = account.balances.find(
  (b) => b.asset_code === 'PLAY' &&
         b.asset_issuer === issuerPublic
)

console.log(play.balance, play.limit)
// '1000.0000000'  — the units you just issued`,run:async({prev:e})=>{const{issuer:t,distributor:n}=e("step-1"),s=await ve(n.publicKey,A,t.publicKey),r=ye(n.publicKey);return{ok:`Horizon reports the distributor holds ${s.balance} ${s.code}.`,lines:[{label:"Balance",value:`${s.balance} ${s.code}`},{label:"Asset issuer",value:t.publicKey}],note:"An issued asset is identified by its code AND issuer — the same code from a different issuer is a different asset.",link:{href:r,label:"Open the distributor account on testnet.steexp.com"}}}}],Ae={...ke,steps:Ne},Ke=28;function $e(e){const t=String(e??"").trim();return!/^\d+(\.\d{1,7})?$/.test(t)||Number(t)<=0?{ok:!1,error:"Amount must be a positive number with up to 7 decimals (Stellar's precision) — e.g. 25 or 0.5."}:{ok:!0,value:t}}function Ee(e){const t=String(e??"").trim();return t?new TextEncoder().encode(t).length>Ke?{ok:!1,error:'A Stellar text memo is limited to 28 bytes — shorten the memo (e.g. "invoice-2026-001").'}:{ok:!0,value:t}:{ok:!1,error:"Enter a memo — writing and verifying the memo is the point of this lesson."}}const je={id:"lesson-3",number:3,title:"Pay with a memo",summary:"Write an amount and a memo yourself, send a real 25 XLM-style payment that carries the memo inside the transaction, then read that memo back from Horizon. This is how invoices and exchange deposits are matched on Stellar."},Oe=[{id:"step-1",title:"Create sender and recipient accounts",explain:"Two fresh keypairs: the sender signs the payment, the recipient receives it. In a real invoice flow the recipient would be the business you are paying, and their address would sit on the invoice next to a reference code — the memo you are about to write.",code:`import { Keypair } from '@stellar/stellar-sdk'

const sender = Keypair.random()       // signs the payment
const recipient = Keypair.random()    // gets paid`,run:async()=>{const e=g(),t=g();return{state:{sender:e,recipient:t},lines:[{label:"Sender public key",value:e.publicKey},{label:"Sender secret",value:e.secret,secret:!0},{label:"Recipient public key",value:t.publicKey},{label:"Recipient secret",value:t.secret,secret:!0}],note:"Testnet-only keys. Never share a mainnet secret with anyone — including this page."}}},{id:"step-2",title:"Fund both accounts with Friendbot",explain:"Both accounts need their minimum reserve before they can take part. Friendbot creates each one on testnet with 10,000 XLM in two separate funding transactions.",code:`async function fund(publicKey) {
  const res = await fetch(
    \`https://friendbot.stellar.org?addr=\${publicKey}\`
  )
  if (res.status === 429) { /* rate limit — retry */ }
  return res.json() // { hash }
}

await fund(senderPublic)

await fund(recipientPublic)`,run:async({prev:e})=>{const{sender:t,recipient:n}=e("step-1"),s=await v(t.publicKey),r=await v(n.publicKey),a=[];return s.friendbotTx&&a.push({label:"Sender funding tx",value:s.friendbotTx}),r.friendbotTx&&a.push({label:"Recipient funding tx",value:r.friendbotTx}),{ok:"Both accounts are live on testnet, funded with 10,000 XLM each.",lines:a,note:s.alreadyFunded||r.alreadyFunded?"One account already existed on testnet, so Friendbot skipped it.":void 0}}},{id:"step-3",title:"Send a payment with your amount and memo",explain:"A memo is a small note that travels inside the transaction envelope, signed together with the payment. Anyone looking at the transaction on Horizon or an explorer sees it. Edit the amount and memo below if you like — the defaults are 25 XLM and “invoice-2026-001”. A text memo is limited to 28 bytes, which is why real invoice references are short and unique.",code:`// Memo.text() attaches up to 28 bytes to the transaction envelope.
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: recipientPublic,
    asset: Asset.native(),
    amount,                     // e.g. '25'
  }))
  .addMemo(Memo.text(memo))     // e.g. 'invoice-2026-001'
  .setTimeout(30)
  .build()

tx.sign(senderKeypair)
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,inputs:[{id:"amount",label:"Amount (XLM)",defaultValue:"25",placeholder:"25",inputMode:"decimal",maxLength:12},{id:"memo",label:"Memo (text, max 28 bytes)",defaultValue:"invoice-2026-001",placeholder:"invoice-2026-001",maxLength:28}],run:async({prev:e,inputs:t})=>{const n=$e(t.amount);if(!n.ok)throw new Error(n.error);const s=Ee(t.memo);if(!s.ok)throw new Error(s.error);const r=n.value,a=s.value,{sender:i,recipient:l}=e("step-1"),b=await Y(i.secret,l.publicKey,r,a);return{state:{hash:b.hash,memo:a},ok:`Sent ${r} XLM with memo “${a}”.`,lines:[{label:"Recipient (G…)",value:l.publicKey},{label:"Tx hash",value:b.hash}],note:b.ledger?`Settled in testnet ledger ${b.ledger}. The memo is sealed inside transaction ${b.hash.slice(0,8)}….`:void 0}}},{id:"step-4",title:"Read the memo back from Horizon",explain:"This is what an invoice system or an exchange deposit scanner does: take the transaction hash, ask Horizon for the transaction record, and read memo and memo_type off it. No screenshot, no receipt — straight from the network. The explorer shows the same memo on your transaction page.",code:`const record = await server
  .transactions()
  .transaction(txHash)
  .call()

console.log(record.memo)       // 'invoice-2026-001'
console.log(record.memo_type)  // 'text'
console.log(record.successful) // true — settled on testnet`,run:async({prev:e})=>{const{hash:t,memo:n}=e("step-3"),s=await we(t),r=D(t);return{ok:s.memo===n?`Horizon confirms memo_type “${s.memoType}” with value “${s.memo}”.`:`Horizon returned memo “${s.memo}” (type “${s.memoType}”).`,lines:[{label:"Memo",value:s.memo||"(none)"},{label:"Memo type",value:s.memoType},{label:"Tx hash",value:s.hash}],note:s.createdAt?`Settled at ${s.createdAt}.`:void 0,link:{href:r,label:"Open the transaction on testnet.steexp.com"}}}}],Le={...je,steps:Oe},E="CENT",Ce="1000000000",Ie={id:"lesson-4",number:4,title:"Put your asset on Soroban",summary:"Deploy a real Stellar Asset Contract (SAC) for a fresh test asset, call its mint() function on testnet, and read the contract back through simulation. Five steps, every one of them hits Stellar testnet — no WASM upload needed."},Pe=[{id:"step-1",title:"Create an issuer and a recipient account",explain:"A Stellar Asset Contract wraps a classic Stellar asset — it is identified by asset code plus issuer address. Generate both accounts in your browser: the issuer is the contract admin (only it can mint), and the recipient holds the tokens.",code:`import { Keypair } from '@stellar/stellar-sdk'

const issuer = Keypair.random()      // SAC admin — only it can mint
const recipient = Keypair.random()   // receives the minted tokens

// Contract id is deterministic for code + issuer:
const asset = new Asset('CENT', issuer.publicKey())
const contractId = asset.contractId(Networks.TESTNET)`,run:async()=>{const e=g(),t=g();return{state:{issuer:e,recipient:t},lines:[{label:"Issuer public key",value:e.publicKey},{label:"Issuer secret",value:e.secret,secret:!0},{label:"Recipient public key",value:t.publicKey},{label:"Recipient secret",value:t.secret,secret:!0}],note:"Both keys are testnet-only and generated locally. The issuer is the SAC admin."}}},{id:"step-2",title:"Fund both accounts with Friendbot",explain:"The issuer needs XLM to pay transaction fees for deploying the contract and minting, and the recipient needs XLM for its account reserve. Friendbot creates both accounts on testnet with 10,000 XLM each. Rate-limited calls are retried per account automatically.",code:`async function fundWithRetry(publicKey) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(
      \`https://friendbot.stellar.org?addr=\${publicKey}\`
    )
    if (res.status === 429) { await sleep(3000); continue } // rate limit
    return res.json() // { hash }
  }
}

await fundWithRetry(issuer.publicKey())
await fundWithRetry(recipient.publicKey())`,run:async({prev:e})=>{const{issuer:t,recipient:n}=e("step-1"),s=await v(t.publicKey),r=await v(n.publicKey),a=[];return s.friendbotTx&&a.push({label:"Issuer funding tx",value:s.friendbotTx}),r.friendbotTx&&a.push({label:"Recipient funding tx",value:r.friendbotTx}),{ok:"Both accounts are live on testnet, funded with 10,000 XLM each.",lines:a,note:s.alreadyFunded||r.alreadyFunded?"One account already existed on testnet, so Friendbot skipped it.":void 0}}},{id:"step-3",title:"Open a trustline for CENT",explain:"For an account (G…) to hold a classic asset — and the Stellar Asset Contract that wraps it — it needs a trustline naming the asset code and issuer. The recipient signs this changeTrust transaction itself.",code:`const asset = new Asset('CENT', issuerPublic)

const source = await server.loadAccount(recipientPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.changeTrust({ asset }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(recipientSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,run:async({prev:e})=>{const{issuer:t,recipient:n}=e("step-1"),s=await W(n.secret,E,t.publicKey);return{ok:`Trustline created: the recipient now accepts ${E}.`,lines:[{label:"Trustline tx",value:s.hash},{label:"Asset",value:`${E}:${t.publicKey}`}],note:s.ledger?`Settled in testnet ledger ${s.ledger}.`:void 0}}},{id:"step-4",title:"Deploy the Stellar Asset Contract",explain:"A Stellar Asset Contract is a built-in Soroban contract that gives a classic asset a smart-contract interface (mint, transfer, balance, name, symbol, decimals). The issuer deploys it with one createStellarAssetContract operation — no Rust, no WASM upload. The contract id is deterministic for the asset code + issuer.",code:`import { Operation, Asset, TransactionBuilder, Networks, rpc } from '@stellar/stellar-sdk'

const server = new rpc.Server('https://soroban-testnet.stellar.org')
const asset = new Asset('CENT', issuerPublic)

// 1. Build the deploy operation; 2. prepare adds footprint + fee
const account = await server.getAccount(issuerPublic)
const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.createStellarAssetContract({ asset }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx)
prepared.sign(Keypair.fromSecret(issuerSecret))
const sent = await server.sendTransaction(prepared)
// poll getTransaction(hash) until SUCCESS
const contractId = asset.contractId(Networks.TESTNET)`,run:async({prev:e})=>{const{issuer:t,recipient:n}=e("step-1"),s=await oe({issuerSecret:t.secret,assetCode:E});return{state:{contractId:s.contractId},ok:`Stellar Asset Contract deployed in ledger ${s.ledger}.`,lines:[{label:"Contract id",value:s.contractId},{label:"Deploy tx",value:s.hash},{label:"Ledger",value:String(s.ledger??"unknown")}],note:`The same id can be derived offline: sacContractId('${E}', issuer) = ${ie(E,t.publicKey)}.`,link:{href:L(s.contractId),label:"Open the contract on stellar.expert"},extraLinks:[{href:F(s.hash),label:"Open the deploy transaction"}]}}},{id:"step-5",title:"Mint through the contract and read it back",explain:"Now invoke the contract’s mint(recipient, amount) function as the issuer (the SAC admin), then read name, symbol, decimals and balance back with read-only simulateTransaction calls that never sign or submit. Balances are raw i128 base units with 7 decimals.",code:`import { Address, nativeToScVal } from '@stellar/stellar-sdk'

// Invoke mint(recipient, 1000000000) — issuer is the SAC admin
const args = [
  Address.fromString(recipientPublic).toScVal(),
  nativeToScVal(1000000000n, { type: 'i128' }),
]
const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'mint',
    args,
  }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx) // adds auth + footprint
prepared.sign(Keypair.fromSecret(issuerSecret))
const sent = await server.sendTransaction(prepared)

// Read-only: simulateTransaction returns result.retval (no signature)
const call = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
}).addOperation(Operation.invokeContractFunction({
  contract: contractId,
  function: 'balance',
  args: [Address.fromString(recipientPublic).toScVal()],
})).setTimeout(30).build()
const sim = await server.simulateTransaction(call)
const balance = scValToNative(sim.result.retval) // 1000000000n`,run:async({prev:e})=>{const{issuer:t,recipient:n}=e("step-1"),{contractId:s}=e("step-4"),r=await ce({issuerSecret:t.secret,contractId:s,recipientPublic:n.publicKey,amount:Ce}),a=await le({sourcePublic:n.publicKey,contractId:s}),i=await ue({sourcePublic:n.publicKey,contractId:s,holderPublic:n.publicKey}),l=de(i.balance,a.decimals);return{state:{mintHash:r.hash,balance:String(i.balance)},ok:`mint() confirmed in ledger ${r.ledger}; the contract reports balance ${l} ${a.symbol}.`,lines:[{label:"Mint tx",value:r.hash},{label:"Ledger",value:String(r.ledger??"unknown")},{label:"Contract",value:s},{label:"name()",value:a.name},{label:"symbol()",value:a.symbol},{label:"decimals()",value:String(a.decimals)},{label:"balance() raw i128",value:String(i.balance)},{label:"balance() formatted",value:`${l} ${a.symbol}`}],note:`Read-only simulation at ledger ${i.latestLedger??a.latestLedger??"latest"} — no signature, nothing submitted for the reads.`,link:{href:F(r.hash),label:"Open the mint transaction on stellar.expert"},extraLinks:[{href:L(s),label:"Open the contract on stellar.expert"}]}}}],Re={...Ie,steps:Pe},P="stellar_basics",w=re.completionCert.contractId,R=e=>d.Address.fromString(e).toScVal(),Fe=e=>d.nativeToScVal(e,{type:"symbol"}),_e=e=>d.nativeToScVal(BigInt(e),{type:"u64"});function Me(e){return JSON.parse(JSON.stringify(e,(t,n)=>typeof n=="bigint"?n.toString():n))}const Be={id:"lesson-5",number:5,title:"Issue a completion certificate on Soroban",summary:"Call our own Rust smart contract on Stellar testnet: an issuer signs issue(issuer, learner, course), then read the certificate straight back from the contract with read-only simulation. Four steps, two fresh accounts."},He=[{id:"step-1",title:"Create an issuer and a learner account",explain:"The completion-certificate contract stores who issued a certificate, who earned it, which course it is for and when it was awarded. Generate two testnet accounts in your browser: the issuer signs the certificate, the learner receives it.",code:`import { Keypair } from '@stellar/stellar-sdk'

const issuer = Keypair.random()   // signs the certificate (require_auth)
const learner = Keypair.random()  // earns it

// Our own Rust/WASM contract (contracts/completion-cert), already
// deployed on Stellar testnet:
const contractId = '${w}'`,run:async()=>{const e=g(),t=g();return{state:{issuer:e,learner:t},lines:[{label:"Issuer public key",value:e.publicKey},{label:"Issuer secret",value:e.secret,secret:!0},{label:"Learner public key",value:t.publicKey},{label:"Learner secret",value:t.secret,secret:!0},{label:"Certificate contract",value:w}],note:"Both keys are testnet-only and generated locally in your browser."}}},{id:"step-2",title:"Fund both accounts with Friendbot",explain:"The issuer needs XLM to pay the small Soroban fee for calling the contract, and the learner needs an existing account on testnet. Friendbot creates both with 10,000 test XLM; rate-limited calls are retried automatically.",code:`async function fundWithRetry(publicKey) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(
      \`https://friendbot.stellar.org?addr=\${publicKey}\`
    )
    if (res.status === 429) { await sleep(3000); continue }
    return res.json()
  }
}

await fundWithRetry(issuer.publicKey())
await fundWithRetry(learner.publicKey())`,run:async({prev:e})=>{const{issuer:t,learner:n}=e("step-1"),s=await v(t.publicKey),r=await v(n.publicKey),a=[];return s.friendbotTx&&a.push({label:"Issuer funding tx",value:s.friendbotTx}),r.friendbotTx&&a.push({label:"Learner funding tx",value:r.friendbotTx}),{ok:"Both accounts are live on testnet with 10,000 XLM each.",lines:a}}},{id:"step-3",title:`Issue the ${P} certificate`,explain:'The issuer signs a transaction that invokes issue(issuer, learner, "stellar_basics") on the completion-cert contract. The contract checks the issuer’s signature with require_auth(), stores the certificate, increments the learner’s count and returns the new certificate id.',code:`import { Operation, TransactionBuilder, Address, nativeToScVal, rpc } from '@stellar/stellar-sdk'

const server = new rpc.Server('https://soroban-testnet.stellar.org')
const args = [
  Address.fromString(issuerPublic).toScVal(),      // issuer (must sign)
  Address.fromString(learnerPublic).toScVal(),     // learner
  nativeToScVal('${P}', { type: 'symbol' }),  // course
]

const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'issue',
    args,
  }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx) // simulates + adds auth
prepared.sign(issuerKeypair)
const sent = await server.sendTransaction(prepared)`,run:async({prev:e})=>{const{issuer:t,learner:n}=e("step-1"),s=await he({signerSecret:t.secret,contractId:w,method:"issue",args:[R(t.publicKey),R(n.publicKey),Fe(P)]}),r=await C({sourcePublic:t.publicKey,contractId:w,method:"total_issued"}),a=Number(r.value);return{state:{certificateId:a},ok:`Certificate #${a} issued and stored by the contract in ledger ${s.ledger}.`,lines:[{label:"Issue tx",value:s.hash},{label:"Ledger",value:String(s.ledger??"unknown")},{label:"Contract",value:w},{label:"Certificate id",value:String(a)}],link:{href:F(s.hash),label:"Open the issue transaction on stellar.expert"},extraLinks:[{href:L(w),label:"Open the contract on stellar.expert"}]}}},{id:"step-4",title:"Read the certificate back from the contract",explain:"Anyone can verify the certificate without an account or a backend: read-only simulateTransaction calls get_certificate(id) and certificate_count(learner). The contract returns the issuer, learner, course and award timestamp. Nothing is signed or submitted for these reads.",code:`// 1) get_certificate(id) — read-only simulation, never signs or submits
const certTx = new TransactionBuilder(sourceAccount, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'get_certificate',
    args: [nativeToScVal(certificateId, { type: 'u64' })],
  }))
  .setTimeout(30)
  .build()
const certSim = await server.simulateTransaction(certTx)
const cert = scValToNative(certSim.result.retval)
// { id, issuer, learner, course, awarded_at }

// 2) certificate_count(learner) — how many certificates this learner holds
const countTx = new TransactionBuilder(sourceAccount, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'certificate_count',
    args: [Address.fromString(learnerPublic).toScVal()],
  }))
  .setTimeout(30)
  .build()
const countSim = await server.simulateTransaction(countTx)
const count = scValToNative(countSim.result.retval)`,run:async({prev:e})=>{const{issuer:t,learner:n}=e("step-1"),{certificateId:s}=e("step-3"),r=await C({sourcePublic:n.publicKey,contractId:w,method:"get_certificate",args:[_e(s)]}),a=await C({sourcePublic:n.publicKey,contractId:w,method:"certificate_count",args:[R(n.publicKey)]}),i=Me(r.value),l=Number(a.value);if(!i||i.issuer!==t.publicKey||i.learner!==n.publicKey)throw new Error("The contract returned a certificate that does not match this run.");return{ok:`The contract confirms certificate #${i.id}: "${i.course}" for the learner, issued by the issuer.`,lines:[{label:"certificate id",value:String(i.id)},{label:"issuer",value:String(i.issuer)},{label:"learner",value:String(i.learner)},{label:"course",value:String(i.course)},{label:"awarded_at (unix)",value:String(i.awarded_at)},{label:"certificate_count(learner)",value:String(l)},{label:"Contract",value:w}],note:`Read-only simulation at ledger ${r.latestLedger??a.latestLedger??"latest"} — nothing was signed or submitted for these reads.`,link:{href:L(w),label:"Open the certificate contract on stellar.expert"}}}}],ze={...Be,steps:He},T=[Se,Ae,Le,Re,ze],J="stellarplaybook.progress.v1";function _(){try{const e=window.localStorage.getItem(J);if(!e)return{};const t=JSON.parse(e);return!t||typeof t!="object"||Array.isArray(t)?{}:t}catch{return{}}}function Xe(e,t=Date.now()){try{const n=_();return n[e]={completed:!0,at:t},window.localStorage.setItem(J,JSON.stringify(n)),n}catch{return null}}function q(e,t){return!!(e&&e[t]&&e[t].completed)}function Ve(e){return e?Object.keys(e).filter(t=>q(e,t)).length:0}const M="stellarplaybook.run.v1.";function B(){try{return window.sessionStorage}catch{return null}}function Z(e){const t={state:{},inputs:{}};if(!e||typeof e!="object"||Array.isArray(e))return t;if(e.state&&typeof e.state=="object"&&!Array.isArray(e.state))for(const[n,s]of Object.entries(e.state))s&&typeof s=="object"&&s.status==="done"&&(t.state[n]={status:"done",data:s.data,view:s.view});if(e.inputs&&typeof e.inputs=="object"&&!Array.isArray(e.inputs))for(const[n,s]of Object.entries(e.inputs)){if(!s||typeof s!="object"||Array.isArray(s))continue;const r={};for(const[a,i]of Object.entries(s))typeof i=="string"&&(r[a]=i);t.inputs[n]=r}return t}function Ue(e){try{const t=B();if(!t)return{state:{},inputs:{}};const n=t.getItem(M+e);return n?Z(JSON.parse(n)):{state:{},inputs:{}}}catch{return{state:{},inputs:{}}}}function Ye(e,t,n){try{const s=B();if(!s)return!1;const r=Z({state:t,inputs:n});return s.setItem(M+e,JSON.stringify(r)),!0}catch{return!1}}function De(e){var t;try{(t=B())==null||t.removeItem(M+e)}catch{}}function Ge(e,t,n){const s={...t,[e[n].id]:{...t[e[n].id]??{},status:"running",error:void 0}};for(const r of e.slice(n+1))delete s[r.id];return s}function X(e,t,n,s,r){return n!==s?e:{...e,[t]:r}}function We({label:e,value:t,secret:n=!1}){const[s,r]=f.useState("idle");f.useEffect(()=>{if(s==="idle")return;const i=window.setTimeout(()=>r("idle"),1600);return()=>window.clearTimeout(i)},[s]);const a=async()=>{const i=await ae(t);r(i?"copied":"failed")};return o.jsxs("div",{className:"copyline",children:[e&&o.jsx("span",{className:"pill copy-label",children:e}),o.jsx("code",{className:n?"lesson-secret":"",children:t}),o.jsx("button",{type:"button",className:"btn btn-mini",onClick:a,children:s==="copied"?"Copied ✓":s==="failed"?"Copy failed":"Copy"}),o.jsx("span",{className:"sr-only","aria-live":"polite",children:s==="copied"?"Copied to clipboard":s==="failed"?"Copy failed":""})]})}function Je({status:e,error:t,onRetry:n}){return e==="running"?o.jsx("p",{className:"lesson-status muted",role:"status",children:"⏳ Running for real — local key generation or a live testnet call…"}):e==="error"?o.jsxs("div",{className:"lesson-error",role:"alert",children:[o.jsxs("p",{className:"bad",children:["✗ ",(t==null?void 0:t.message)??"Something failed for real — shown here, never faked."]}),(t==null?void 0:t.kind)==="rate-limit"&&o.jsx("button",{className:"btn",onClick:n,children:"Retry funding"})]}):null}function qe({result:e}){return o.jsxs("div",{className:"lesson-results",children:[e.ok&&o.jsxs("p",{className:"ok",children:["✓ ",e.ok]}),(e.lines??[]).map((t,n)=>o.jsx(We,{label:t.label,value:t.value,secret:t.secret},`${t.label}-${n}`)),e.note&&o.jsx("p",{className:"muted lesson-note",children:e.note}),e.link&&o.jsxs("a",{href:e.link.href,target:"_blank",rel:"noreferrer",className:"lesson-link",children:[e.link.label," ↗"]}),(e.extraLinks??[]).map((t,n)=>o.jsxs("a",{href:t.href,target:"_blank",rel:"noreferrer",className:"lesson-link",children:[t.label," ↗"]},`${t.href}-${n}`))]})}function Ze({lesson:e,onCompleted:t}){const{steps:n}=e,s=f.useRef(null);s.current||(s.current=Ue(e.id));const[r,a]=f.useState(s.current.state),[i,l]=f.useState({}),[b,h]=f.useState(s.current.inputs),k=f.useRef(r);f.useEffect(()=>{Ye(e.id,r,b)},[e.id,r,b]),f.useEffect(()=>{k.current=r},[r]);const K=f.useRef(0),$=c=>r[c]??{status:"idle"},N=f.useMemo(()=>n.filter(c=>$(c.id).status==="done").length,[r,n]),O=n.length>0&&N===n.length;f.useEffect(()=>{O&&(Xe(e.id),t&&t())},[O,e.id]);const Q=c=>c===0||$(n[c-1].id).status==="done",H=c=>{var u;const p={};for(const m of c.inputs??[])p[m.id]=((u=b[c.id])==null?void 0:u[m.id])??m.defaultValue??"";return p},ee=(c,p,u)=>h(m=>({...m,[c]:{...m[c]??{},[p]:u}})),z=async c=>{const p=n[c],u=++K.current;a(m=>Ge(n,m,c));try{const m=await p.run({prev:x=>{var y;return(y=k.current[x])==null?void 0:y.data},inputs:H(p)});a(x=>X(x,p.id,u,K.current,{status:"done",data:m==null?void 0:m.state,view:m??{}}))}catch(m){a(x=>X(x,p.id,u,K.current,{status:"error",error:m??new Error("Unknown error")}))}},te=c=>l(p=>({...p,[c]:!p[c]})),se=()=>{K.current+=1,De(e.id),a({}),l({}),h({})};return o.jsxs("div",{className:"lesson-runner",children:[o.jsxs("div",{className:"lesson-head",children:[o.jsxs("h2",{className:"lesson-title",children:[o.jsxs("span",{className:"pill",children:["Lesson ",e.number]})," ",e.title]}),o.jsx("p",{className:"muted lesson-summary",children:e.summary})]}),o.jsxs("div",{className:"lesson-warning",role:"note",children:["⚠️ ",o.jsx("strong",{children:"Secret keys shown are TESTNET-ONLY."})," Never paste a mainnet secret anywhere — not in a chat, not in a form, not here. Testnet XLM is free and worthless; mainnet keys move real money."]}),O&&o.jsxs("div",{className:"lesson-complete",role:"status",children:["🎉 ",o.jsx("strong",{children:"Lesson complete — every step ran for real: keys generated in your browser, transactions and network reads on Stellar testnet."})," Progress is saved in this browser."]}),o.jsxs("div",{className:"lesson-progress card",children:[o.jsxs("div",{className:"lesson-progress-row",children:[o.jsxs("span",{className:"pill",children:["Step ",Math.min(N+1,n.length)," of ",n.length]}),o.jsxs("span",{className:"muted",children:[N,"/",n.length," steps done · finished steps are kept for this browser tab · every step does real work — local key generation, a live testnet transaction or a network read"]}),o.jsx("button",{type:"button",className:"btn btn-mini lesson-reset",onClick:se,disabled:Object.keys(r).length===0,children:"Start over"})]}),o.jsx("div",{className:"lesson-bar",children:o.jsx("div",{className:"lesson-bar-fill",style:{width:`${N/n.length*100}%`}})})]}),o.jsx("ol",{className:"lesson-steps",children:n.map((c,p)=>{var x;const u=$(c.id),m=Q(p);return o.jsxs("li",{className:`card lesson-step ${u.status==="done"?"is-done":""}`,children:[o.jsxs("div",{className:"lesson-step-head",children:[o.jsx("span",{className:`lesson-step-num ${u.status==="done"?"ok":""}`,children:u.status==="done"?"✓":p+1}),o.jsx("h3",{className:"lesson-step-title",children:c.title}),o.jsx("button",{type:"button",className:"btn btn-mini",onClick:()=>te(c.id),"aria-expanded":!!i[c.id],children:i[c.id]?"Hide the code":"Show me the code"})]}),o.jsx("p",{className:"lesson-explain",children:c.explain}),i[c.id]&&o.jsx("pre",{children:c.code}),((x=c.inputs)==null?void 0:x.length)>0&&o.jsx("div",{className:"lesson-inputs",children:c.inputs.map(y=>o.jsxs("label",{className:"lesson-input-label",children:[y.label,o.jsx("input",{className:"lesson-input",value:H(c)[y.id],onChange:ne=>ee(c.id,y.id,ne.target.value),placeholder:y.placeholder,inputMode:y.inputMode,maxLength:y.maxLength,autoComplete:"off",spellCheck:"false"})]},y.id))}),o.jsxs("div",{className:"lesson-run-row",children:[o.jsx("button",{type:"button",className:"btn btn-primary",disabled:!m||u.status==="running",onClick:()=>z(p),children:u.status==="running"?"Running…":u.status==="done"?"Run again":"Run this step"}),!m&&o.jsxs("span",{className:"muted lesson-locked",children:["🔒 finish step ",p," first"]})]}),o.jsx(Je,{status:u.status,error:u.error,onRetry:()=>z(p)}),u.status==="done"&&u.view&&o.jsx(qe,{result:u.view})]},c.id)})}),o.jsx("p",{className:"muted lesson-foot",children:"Lesson runs 100% in your browser against Stellar's public testnet — no API keys, no backend. Re-run it as many times as you like; a full run creates fresh accounts and new transactions you can verify on the explorer. Key generation happens locally in your browser; funding, payments, trustlines, Horizon reads and Soroban contract calls are live calls to Stellar testnet. Finished steps are kept for this browser tab only (sessionStorage), so switching tabs or lessons does not lose your run."})]})}function tt(){const[e,t]=f.useState(T[0].id),[n,s]=f.useState({});f.useEffect(()=>{s(_())},[]);const r=T.find(i=>i.id===e)??T[0],a=Ve(n);return o.jsxs("section",{className:"lesson",children:[o.jsxs("div",{className:"lesson-head",children:[o.jsx("h1",{className:"lesson-title",children:"Learn Stellar by building"}),o.jsx("p",{className:"muted lesson-summary",children:"Real classes, not slideshows. Pick a lesson — keys are generated in your browser, and funding, payments, trustlines, Horizon reads and Soroban contract calls are live calls to Stellar's public testnet. Every step shows the core code it runs (trimmed of UI plumbing)."})]}),o.jsxs("div",{className:"lesson-picker",role:"tablist","aria-label":"Lessons",children:[T.map(i=>{const l=q(n,i.id),b=i.id===r.id;return o.jsxs("button",{id:`lesson-tab-${i.id}`,type:"button",role:"tab","aria-selected":b,"aria-controls":`lesson-panel-${i.id}`,tabIndex:b?0:-1,className:`lesson-pick card${b?" active":""}`,onClick:()=>t(i.id),onKeyDown:h=>{var N;if(h.key!=="ArrowRight"&&h.key!=="ArrowLeft")return;h.preventDefault();const k=T.findIndex(O=>O.id===i.id),K=h.key==="ArrowRight"?1:-1,$=T[(k+K+T.length)%T.length];t($.id),(N=document.getElementById(`lesson-tab-${$.id}`))==null||N.focus()},children:[o.jsxs("span",{className:"pill",children:["Lesson ",i.number]}),o.jsx("strong",{children:i.title}),o.jsx("span",{className:`lesson-pick-status${l?" done":""}`,children:l?"✓ Completed":`${i.steps.length} steps`})]},i.id)}),o.jsxs("div",{className:"lesson-picker-count muted",children:[a,"/",T.length," lessons completed in this browser"]})]}),o.jsx("div",{role:"tabpanel",id:`lesson-panel-${r.id}`,"aria-labelledby":`lesson-tab-${r.id}`,children:o.jsx(Ze,{lesson:r,onCompleted:()=>s(_())},r.id)})]})}export{tt as default};

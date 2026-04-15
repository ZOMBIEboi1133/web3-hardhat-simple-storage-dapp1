# Minimal Hardhat + Web3.js loyiha

Bu loyiha o'quv topshirig'i uchun minimal, to'liq ishlaydigan namunadir:
- Solidity kontrakt yaratish
- Hardhat localhost ga deploy qilish
- ABI ni alohida JSON faylga chiqarish
- Node.js + Web3.js bilan `call` va `send` qilish
- `gas`, `gasPrice`, `from` ni qo'lda berish
- `.env` orqali maxfiy ma'lumotlarni boshqarish
- MetaMask localhost tarmog'iga ulash

## 1) Papka tuzilmasi

```text
1-topshiriq/
├─ abi/
│  └─ SimpleStorage.json
├─ contracts/
│  └─ SimpleStorage.sol
├─ deployments/
│  └─ localhost/
│     └─ SimpleStorage.address
├─ scripts/
│  ├─ deploy.js
│  └─ interact.js
├─ .env.example
├─ .gitignore
├─ hardhat.config.js
├─ package.json
└─ README.md
```

## 2) O'rnatish

```bash
npm install
cp .env.example .env
```

## 3) Compile

```bash
npm run compile
```

## 4) Local node ishga tushirish

Yangi terminalda:

```bash
npm run node
```

Bu terminalni yopmang.

## 5) Deploy

Ikkinchi terminalda:

```bash
npm run deploy
```

Deploy natijasida:
- kontrakt manzili `deployments/localhost/SimpleStorage.address` ga yoziladi
- ABI `abi/SimpleStorage.json` ga yoziladi

Agar xohlasangiz `.env` ichida `CONTRACT_ADDRESS` ni deploy chiqqan qiymatga almashtiring.

## 6) Interact scriptni ishga tushirish

```bash
npm run interact
```

Script quyidagilarni bajaradi:
- `getValue()` ni `call` qiladi
- `setValue(newValue)` ni `send` bilan yuboradi
- `gas`, `gasPrice`, `from` ni qo'lda beradi
- `try/catch` bilan xatolarni tushunarli formatda chiqaradi

## 7) MetaMask localhost ga ulash

1. MetaMask oching va tarmoq tanlashdan `Add network` ni bosing.
2. `Add a network manually` ni tanlang.
3. Quyidagilarni kiriting:
   - Network Name: `Hardhat Local`
   - New RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`
4. Saqlang.
5. Hardhat node terminalida berilgan private keylardan birini MetaMask ga `Import account` orqali qo'shing.
   - Masalan Account #0 private key `.env.example` ichida bor.
6. Endi MetaMask shu localhost tarmoqdagi balans va tranzaksiyalarni ko'rsatadi.

## 8) Sample output

### Deploy

```text
================ DEPLOY START ================
Network: localhost
Deployer: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
Contract deployed at: 0x5FbDB2315678afecb367f032d93F642f64180aa3
ABI saved to: /home/goat/Desktop/1-topshiriq/abi/SimpleStorage.json
Address saved to: /home/goat/Desktop/1-topshiriq/deployments/localhost/SimpleStorage.address
================ DEPLOY DONE =================
```

### Interact

```text
================ INTERACT START ================
[INFO] RPC URL: http://127.0.0.1:8545
[INFO] Chain ID: 31337
[INFO] From: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
[INFO] Contract: 0x5FbDB2315678afecb367f032d93F642f64180aa3
[OK] Hozirgi qiymat (call): 100
[WARN] Yangi qiymat yuboriladi: 107
[WARN] Qo'lda berilgan gasLimit: 120000
[WARN] Qo'lda berilgan gasPrice: 2000000000 wei
[OK] Tx hash: 0xc7ce8dd4dfef50a3bdf68c0cef55645739f3b094df02ee26416161002cf28188
[OK] Block number: 2
[OK] Gas ishlatilgan: 30397
[OK] Yangilangan qiymat (call): 107
[OK] Last updater: 0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266
================ INTERACT DONE =================
```

## 9) ABI manbasi haqida

Hozirgi loyiha `abi/SimpleStorage.json` dan foydalanadi.

Alternativa sifatida Hardhat artifact ichidan ham olishingiz mumkin:
- `artifacts/contracts/SimpleStorage.sol/SimpleStorage.json`
- undagi `abi` maydonini ishlatasiz.

Bu loyihada `scripts/deploy.js` artifactdan o'qib, avtomatik `abi/SimpleStorage.json` ga yozib beradi.

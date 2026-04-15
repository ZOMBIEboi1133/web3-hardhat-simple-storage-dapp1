require("dotenv").config();

const fs = require("fs");
const path = require("path");
const Web3 = require("web3").default;

const COLORS = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m"
};

function logInfo(message) {
  console.log(`${COLORS.cyan}[INFO]${COLORS.reset} ${message}`);
}

function logSuccess(message) {
  console.log(`${COLORS.green}[OK]${COLORS.reset} ${message}`);
}

function logWarn(message) {
  console.log(`${COLORS.yellow}[WARN]${COLORS.reset} ${message}`);
}

function logError(message) {
  console.error(`${COLORS.red}[ERROR]${COLORS.reset} ${message}`);
}

function formatError(error) {
  const candidates = [
    error?.shortMessage,
    error?.reason,
    error?.message,
    error?.data?.message,
    error?.cause?.message
  ];

  const best = candidates.find((item) => typeof item === "string" && item.trim().length > 0);
  return best || "Noma'lum xatolik yuz berdi";
}

function loadAbi() {
  const abiPath = path.join(__dirname, "..", "abi", "SimpleStorage.json");
  if (!fs.existsSync(abiPath)) {
    throw new Error(`ABI topilmadi: ${abiPath}. Avval deploy scriptini ishga tushiring.`);
  }

  return JSON.parse(fs.readFileSync(abiPath, "utf8"));
}

function loadContractAddress() {
  if (process.env.CONTRACT_ADDRESS && process.env.CONTRACT_ADDRESS.trim()) {
    return process.env.CONTRACT_ADDRESS.trim();
  }

  const fallbackPath = path.join(__dirname, "..", "deployments", "localhost", "SimpleStorage.address");
  if (fs.existsSync(fallbackPath)) {
    return fs.readFileSync(fallbackPath, "utf8").trim();
  }

  throw new Error("CONTRACT_ADDRESS topilmadi. .env ga yozing yoki avval deploy qiling.");
}

async function main() {
  console.log("\n================ INTERACT START ================");

  const rpcUrl = process.env.LOCALHOST_RPC_URL || "http://127.0.0.1:8545";
  const privateKey = process.env.PRIVATE_KEY;

  if (!privateKey) {
    throw new Error("PRIVATE_KEY .env da topilmadi.");
  }

  const abi = loadAbi();
  const contractAddress = loadContractAddress();

  const web3 = new Web3(rpcUrl);

  const account = web3.eth.accounts.privateKeyToAccount(privateKey);
  web3.eth.accounts.wallet.add(account);
  const from = account.address;

  const chainId = await web3.eth.getChainId();
  logInfo(`RPC URL: ${rpcUrl}`);
  logInfo(`Chain ID: ${chainId}`);
  logInfo(`From: ${from}`);
  logInfo(`Contract: ${contractAddress}`);

  const contract = new web3.eth.Contract(abi, contractAddress);

  let oldValue;
  try {
    oldValue = await contract.methods.getValue().call();
    logSuccess(`Hozirgi qiymat (call): ${oldValue}`);
  } catch (error) {
    throw new Error(`View funksiyani chaqirishda xatolik: ${formatError(error)}`);
  }

  const newValue = Number(oldValue) + 7;
  const gasLimit = 120000;
  const gasPrice = web3.utils.toWei("2", "gwei");

  logWarn(`Yangi qiymat yuboriladi: ${newValue}`);
  logWarn(`Qo'lda berilgan gasLimit: ${gasLimit}`);
  logWarn(`Qo'lda berilgan gasPrice: ${gasPrice} wei`);

  try {
    const receipt = await contract.methods.setValue(newValue).send({
      from,
      gas: gasLimit,
      gasPrice
    });

    logSuccess(`Tx hash: ${receipt.transactionHash}`);
    logSuccess(`Block number: ${receipt.blockNumber.toString()}`);
    logSuccess(`Gas ishlatilgan: ${receipt.gasUsed.toString()}`);
  } catch (error) {
    throw new Error(`Send tranzaksiyada xatolik: ${formatError(error)}`);
  }

  try {
    const updatedValue = await contract.methods.getValue().call();
    const lastUpdater = await contract.methods.getLastUpdater().call();
    logSuccess(`Yangilangan qiymat (call): ${updatedValue}`);
    logSuccess(`Last updater: ${lastUpdater}`);
  } catch (error) {
    throw new Error(`Tranzaksiyadan keyingi tekshiruvda xatolik: ${formatError(error)}`);
  }

  console.log("================ INTERACT DONE =================\n");
}

main().catch((error) => {
  logError(formatError(error));
  process.exit(1);
});

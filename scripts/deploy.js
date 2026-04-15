const fs = require("fs");
const path = require("path");
const hre = require("hardhat");

async function main() {
  console.log("\n================ DEPLOY START ================");
  console.log(`Network: ${hre.network.name}`);

  const [deployer] = await hre.ethers.getSigners();
  console.log(`Deployer: ${deployer.address}`);

  const initialValue = 100;
  const Factory = await hre.ethers.getContractFactory("SimpleStorage");
  const contract = await Factory.deploy(initialValue);
  await contract.waitForDeployment();

  const contractAddress = await contract.getAddress();
  console.log(`Contract deployed at: ${contractAddress}`);

  const artifact = await hre.artifacts.readArtifact("SimpleStorage");

  const abiDir = path.join(__dirname, "..", "abi");
  if (!fs.existsSync(abiDir)) {
    fs.mkdirSync(abiDir, { recursive: true });
  }

  const abiPath = path.join(abiDir, "SimpleStorage.json");
  fs.writeFileSync(abiPath, JSON.stringify(artifact.abi, null, 2));
  console.log(`ABI saved to: ${abiPath}`);

  const deploymentsDir = path.join(__dirname, "..", "deployments", "localhost");
  if (!fs.existsSync(deploymentsDir)) {
    fs.mkdirSync(deploymentsDir, { recursive: true });
  }

  const addressPath = path.join(deploymentsDir, "SimpleStorage.address");
  fs.writeFileSync(addressPath, `${contractAddress}\n`);
  console.log(`Address saved to: ${addressPath}`);

  console.log("================ DEPLOY DONE =================\n");
}

main().catch((error) => {
  console.error("Deploy xatoligi:", error);
  process.exit(1);
});

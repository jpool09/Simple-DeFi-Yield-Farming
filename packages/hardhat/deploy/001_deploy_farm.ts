import { DeployFunction } from "hardhat-deploy/types";
import { HardhatRuntimeEnvironment } from "hardhat/types";

const func: DeployFunction = async (hre: HardhatRuntimeEnvironment) => {
  const { deployments, getNamedAccounts, ethers } = hre;
  const { deploy, log } = deployments;
  const { deployer } = await getNamedAccounts();

  // DAppToken
  const dapp = await deploy("DAppToken", {
    from: deployer,
    args: [deployer], // initialOwner
    log: true,
  });

  // LPToken
  const lp = await deploy("LPToken", {
    from: deployer,
    args: [deployer], // initialOwner
    log: true,
  });

  // TokenFarm
  await deploy("TokenFarm", {
    from: deployer,
    args: [], // constructor(DAppToken, LPToken)
    log: true,
  });

  log(`DAppToken: ${dapp.address}`);
  log(`LPToken:   ${lp.address}`);
};
export default func;
func.tags = ["farm"];

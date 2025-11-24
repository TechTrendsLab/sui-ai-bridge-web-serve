import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      packageId: "0x7b637743838ff095744efd0af5fbef20948257bc00d50995c00c25a722094cd8",
      surgeState: "0x704b87c12d2939f55f62ab48ae5489c5ce75b8a7ba21a2cd207942a260c35800",
      ACL: "0x5d7ef5d8c36b24e8f75e7bfc8e0d3d356fe1fe7e92b051a93efc91a8a297a965",
      superAdmin: "0x3a7196a15547ca4b502b84d9e69aa091f88947c91c007639d0ff9b0118d87564",
      treasuryCap: "0x965cbb970e5154e94ce019e3396089c4893fec88f013dedfa86207f010f40fd0",
      state: "0x31358d198147da50db32eda2562951d53973a0c0ad5ed738e9b17d88b213d790",
      bridgeState: "0x8011e34d55342b78a7702ee3e83ca0643539cbb6b480fd95434904a032531f3c"

    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };

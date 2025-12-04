import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      packageId: "0xd9596c60a3da9687632f9c079451b2b37b7aa90cad418ef20d38f4b27cd082dd",
      surgeState: "0x0273855c377f9b485440c5402ccf2642023f6e73281133501fb466b40662f72c",
      ACL: "0xf18cbae10edd2d4e30820ff637989c8d7927a116f0329b7de5a001d5d2593310",
      superAdmin: "0xb03404959a2e5769ca7cb28432c315fb062a6a0bd7aa52c3cfe8968b3099998a",
      treasuryCap: "0xdd61451351810e190578ff7b5d143aa35f66b2c57c3f77d3fb9aaa6291d9e061",
      state: "0xaeab97f96cf9877fee2883315d459552b2b921edc16d7ceac6eab944dd88919c",
      bridgeState: "0xd1892fc1120717999883bf275b8e58c54e17cefa2b816f9570d3885d3cd64d36"
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };

import { networkConfig } from "../suiNetworkConfig";
import { Transaction, coinWithBalance } from "@mysten/sui/transactions";
import { SuiClient } from "@mysten/sui/client";

const DEFAULT_FEE_AMOUNT = 10000000;

const suiClient = new SuiClient({
    url: networkConfig.mainnet.url,
});

export const querySurgeBalance = async (address: string) => {
    const balance = await suiClient.getBalance({
        owner: address,
        coinType: `${networkConfig.mainnet.packageId}::surge::SURGE`,
    });
    console.log("balance", balance);
    return balance;
};

// surge_state: &mut SurgeBridgeState,
// state: &mut State,
// buf: vector<u8>,
// clock: &Clock,
// ctx: &mut TxContext,
export const unlock = async (
    surgeState: string,
    buf: number[],
) => {
    console.log("surgeState", surgeState);
    console.log("buf", buf);
    console.log("networkConfig.mainnet.state", networkConfig.mainnet.state);
    console.log("networkConfig.mainnet.packageId", networkConfig.mainnet.packageId);
    const tx = new Transaction();
    tx.moveCall({
        target: `${networkConfig.mainnet.packageId}::surge::unlock`,
        arguments: [
            tx.object(networkConfig.mainnet.bridgeState),
            tx.object(networkConfig.mainnet.state),
            tx.pure.vector("u8", buf),
            tx.object("0x6")
        ],
    });
    return tx;
};

// surge_state: &mut SurgeBridgeState,
// state: &mut State,
// buf: vector<u8>,
// clock: &Clock,
// ctx: &mut TxContext,
export const lock = async (
    address: string,
    amount: bigint,
    recipient: number[],
) => {
    console.log("address", address);
    console.log("amount", amount);
    console.log("recipient", recipient);
    const tx = new Transaction();
    tx.setSender(address);
    // Convert amount to string for coinWithBalance (it accepts string | bigint | number)
    tx.moveCall({
        target: `${networkConfig.mainnet.packageId}::surge::lock`,
        arguments: [
            tx.object(networkConfig.mainnet.state),
            tx.object(networkConfig.mainnet.bridgeState),
            coinWithBalance({ type: `${networkConfig.mainnet.packageId}::surge::SURGE`, balance: amount }),
            coinWithBalance({ type: "0x2::sui::SUI", balance: DEFAULT_FEE_AMOUNT }),
            tx.pure.vector("u8", recipient),
            tx.object("0x6"),
        ],
    });
    return tx;
};
"use client";

import { useState } from "react";
import { 
  useAccount, 
  useReadContract, 
  useWriteContract, 
  usePublicClient, 
} from "wagmi";
import { parseEther, formatEther, erc20Abi } from "viem";
import { dscEngineAbi } from "@/src/abis/DSCEngine";

// --- Constants ---
const DSC_ADDRESS = "0x893e658C92F77a36851B852F629d1FB040Bd502B";
const ENGINE_ADDRESS = "0xBa38179b9AeeE8F46B5039155a9fD4e64BFe0FC2";
const WETH_ADDRESS = "0xbdbfdf645a29c02d5e9ed4a428d4477f62b8d472";

const MINT_ABI = [{
  name: "mint",
  type: "function",
  stateMutability: "nonpayable",
  inputs: [{ name: "to", type: "address" }, { name: "amount", type: "uint256" }],
}] as const;

export default function DSCDashboard() {
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();
  const publicClient = usePublicClient();

  // --- State ---
  const [isPending, setIsPending] = useState(false);
  const [amounts, setAmounts] = useState({
    collateral: "",
    mintDsc: "",
    faucetWeth: "",
    liquidateAmount: ""
  });
  const [targetAddress, setTargetAddress] = useState("");

  // --- Read Hooks ---
  const { data: wethBalance, refetch: refetchWeth } = useReadContract({
    address: WETH_ADDRESS, abi: erc20Abi, functionName: "balanceOf", args: address ? [address] : undefined,
  });

  const { data: dscBalance, refetch: refetchDsc } = useReadContract({
    address: DSC_ADDRESS, abi: erc20Abi, functionName: "balanceOf", args: address ? [address] : undefined,
  });

  const { data: accountInfo, refetch: refetchAccount } = useReadContract({
    address: ENGINE_ADDRESS, abi: dscEngineAbi, functionName: "getAccountInfo", args: address ? [address] : undefined,
  });

  const { data: healthFactor } = useReadContract({
    address: ENGINE_ADDRESS, abi: dscEngineAbi, functionName: "getHealthFactorOfUser", args: address ? [address] : undefined,
  });

  // --- Logic Helpers ---
  const handleTx = async (txFunc: () => Promise<`0x${string}` | undefined>) => {
    setIsPending(true);
    try {
      const hash = await txFunc();
      if (hash && publicClient) {
        await publicClient.waitForTransactionReceipt({ hash });
        alert("Transaction Successful!");
        // Refresh all data
        refetchWeth();
        refetchDsc();
        refetchAccount();
      }
    } catch (err: any) {
      console.error("TX Error:", err);
      alert(err.shortMessage || "Transaction Failed");
    } finally {
      setIsPending(false);
    }
  };

  // --- Contract Actions ---
  const depositAndMint = async () => {
    await handleTx(async () => {
      const appHash = await writeContractAsync({
        address: WETH_ADDRESS, abi: erc20Abi, functionName: "approve",
        args: [ENGINE_ADDRESS, parseEther(amounts.collateral)],
      });
      await publicClient?.waitForTransactionReceipt({ hash: appHash });

      return await writeContractAsync({
        address: ENGINE_ADDRESS, abi: dscEngineAbi, functionName: "depositCollateralAndMintDsc",
        args: [WETH_ADDRESS, parseEther(amounts.collateral), parseEther(amounts.mintDsc)],
      });
    });
  };

  const redeemAndBurn = async () => {
    if (!accountInfo) return;
    await handleTx(async () => {
      const mintedDsc = accountInfo[0];
      const appHash = await writeContractAsync({
        address: DSC_ADDRESS, abi: erc20Abi, functionName: "approve",
        args: [ENGINE_ADDRESS, mintedDsc],
      });
      await publicClient?.waitForTransactionReceipt({ hash: appHash });

      return await writeContractAsync({
        address: ENGINE_ADDRESS, abi: dscEngineAbi, functionName: "redeemCollateralForDsc",
        args: [WETH_ADDRESS, parseEther(amounts.collateral), mintedDsc],
      });
    });
  };

  const handleLiquidate = async () => {
    await handleTx(async () => {
      // 1. Approve DSC to be burned by engine for liquidation
      const hashapp = await writeContractAsync({
        address: DSC_ADDRESS, abi: erc20Abi, functionName: "approve",
        args: [ENGINE_ADDRESS, parseEther(amounts.liquidateAmount)],
      });
      await publicClient?.waitForTransactionReceipt({ hash: hashapp });

      // 2. Perform Liquidation
      return await writeContractAsync({
        address: ENGINE_ADDRESS, abi: dscEngineAbi, functionName: "liquidate",
        args: [WETH_ADDRESS, targetAddress as `0x${string}`, parseEther(amounts.liquidateAmount)],
      });
    });
  };

  // --- UI Component ---
  const StatCard = ({ label, value, unit }: { label: string, value: string, unit: string }) => (
    <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl backdrop-blur-sm">
      <p className="text-slate-400 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-white mt-1">{value} <span className="text-sm text-indigo-400">{unit}</span></p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-8 font-sans relative">
      
      {isPending && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              DSC Protocol
            </h1>
            <p className="text-slate-400 text-sm">Collateralized by WETH</p>
          </div>
          <div className="flex items-center gap-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${isConnected ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {isConnected ? "● Connected" : "○ Disconnected"}
            </span>
            <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 text-xs font-mono">
              {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : "Connect Wallet"}
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard label="WETH Balance" value={wethBalance ? Number(formatEther(wethBalance)).toFixed(4) : "0"} unit="WETH" />
          <StatCard label="DSC Balance" value={dscBalance ? Number(formatEther(dscBalance)).toFixed(2) : "0"} unit="DSC" />
          <StatCard label="Minted Debt" value={accountInfo ? Number(formatEther(accountInfo[0])).toFixed(2) : "0"} unit="DSC" />
          <StatCard label="Health Factor" value={healthFactor ? (Number(formatEther(healthFactor)) > 100 ? "Safe" : Number(formatEther(healthFactor)).toFixed(2)) : "N/A"} unit="" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">🪙</span>
              Manage Position
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-500 mb-2 block uppercase font-bold tracking-wider">Collateral (WETH)</label>
                <input 
                  type="number" 
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                  placeholder="0.00"
                  value={amounts.collateral}
                  onChange={(e) => setAmounts({...amounts, collateral: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs text-slate-500 mb-2 block uppercase font-bold tracking-wider">DSC Amount</label>
                <input 
                  type="number"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 outline-none focus:border-indigo-500"
                  placeholder="0.00"
                  value={amounts.mintDsc}
                  onChange={(e) => setAmounts({...amounts, mintDsc: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <button 
                  onClick={depositAndMint}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-xl transition-all"
                >
                  Deposit & Mint
                </button>
                <button 
                  onClick={redeemAndBurn}
                  className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-4 rounded-xl transition-all border border-slate-700"
                >
                  Burn & Redeem
                </button>
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 tracking-widest">Faucet</h3>
              <div className="flex gap-2">
                <input 
                  placeholder="Amt"
                  className="w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 text-sm"
                  value={amounts.faucetWeth}
                  onChange={(e) => setAmounts({...amounts, faucetWeth: e.target.value})}
                />
                <button 
                  onClick={() => handleTx(() => writeContractAsync({
                    address: WETH_ADDRESS, abi: MINT_ABI, functionName: "mint", args: [address!, parseEther(amounts.faucetWeth)]
                  }))}
                  className="flex-1 bg-cyan-600/20 text-cyan-400 hover:bg-cyan-600/30 py-2 rounded-lg text-xs font-bold border border-cyan-600/30"
                >
                  Mint Test WETH
                </button>
              </div>
            </div>

            <div className="bg-red-900/10 border border-red-900/30 rounded-2xl p-6">
              <h3 className="text-xs font-bold text-red-400 uppercase mb-4 tracking-widest">Liquidation Hub</h3>
              <div className="space-y-3">
                <input 
                  placeholder="Target User Address"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300"
                  value={targetAddress}
                  onChange={(e) => setTargetAddress(e.target.value)}
                />
                <input 
                  placeholder="Debt to Pay (DSC)"
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300"
                  value={amounts.liquidateAmount}
                  onChange={(e) => setAmounts({...amounts, liquidateAmount: e.target.value})}
                />
                <button 
                  onClick={handleLiquidate}
                  className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-lg text-xs font-bold shadow-lg shadow-red-900/20"
                >
                  Liquidate Target
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
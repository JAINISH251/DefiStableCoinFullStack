export const dscEngineAbi = [
  {
    type: "constructor",
    inputs: [
      { name: "tokenCollateral", type: "address[]", internalType: "address[]" },
      { name: "priceFeeds", type: "address[]", internalType: "address[]" },
      { name: "dscAddress", type: "address", internalType: "address" }
    ],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "ReddemCollateralForDsc",
    inputs: [
      { name: "tokenCollateral", type: "address", internalType: "address" },
      { name: "amountCollateral", type: "uint256", internalType: "uint256" },
      { name: "amountDscToBurn", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "burnDsc",
    inputs: [
      { name: "amountDscToBurn", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "depositCollateral",
    inputs: [
      { name: "tokenCollateral", type: "address", internalType: "address" },
      { name: "amountCollateral", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "depositCollateralAndMintDsc",
    inputs: [
      { name: "tokenCollateral", type: "address", internalType: "address" },
      { name: "amountCollateral", type: "uint256", internalType: "uint256" },
      { name: "amountDscToMint", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "getAccountCollateralValue",
    inputs: [
      { name: "user", type: "address", internalType: "address" }
    ],
    outputs: [
      { name: "totalCollateralValueInUsd", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getAccountInfo",
    inputs: [
      { name: "user", type: "address", internalType: "address" }
    ],
    outputs: [
      { name: "totalDscMinted", type: "uint256", internalType: "uint256" },
      { name: "totalCollateralValueInUsd", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getCollateralTokenPriceFeed",
    inputs: [
      { name: "token", type: "address", internalType: "address" }
    ],
    outputs: [
      { name: "", type: "address", internalType: "address" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getHealthFactorOfUser",
    inputs: [
      { name: "user", type: "address", internalType: "address" }
    ],
    outputs: [
      { name: "", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getTokenFromUsd",
    inputs: [
      { name: "token", type: "address", internalType: "address" },
      { name: "amountUsd", type: "uint256", internalType: "uint256" }
    ],
    outputs: [
      { name: "amountToken", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getUsdValue",
    inputs: [
      { name: "token", type: "address", internalType: "address" },
      { name: "amountCollateral", type: "uint256", internalType: "uint256" }
    ],
    outputs: [
      { name: "totalUsdValue", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "liquidate",
    inputs: [
      { name: "token", type: "address", internalType: "address" },
      { name: "user", type: "address", internalType: "address" },
      { name: "debtToCover", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "mintDsc",
    inputs: [
      { name: "amountDscToMint", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "redeemCollateral",
    inputs: [
      { name: "tokenCollateral", type: "address", internalType: "address" },
      { name: "amountCollateral", type: "uint256", internalType: "uint256" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },

  // Errors
  { type: "error", name: "DSCEngine__AmountMustBeMoreThenZero", inputs: [] },
  {
    type: "error",
    name: "DSCEngine__HealthFactorIsBroken",
    inputs: [{ name: "healthFactor", type: "uint256", internalType: "uint256" }]
  },
  { type: "error", name: "DSCEngine__HealthFactorIsOk", inputs: [] },
  { type: "error", name: "DSCEngine__HealthFactorNotImproves", inputs: [] },
  { type: "error", name: "DSCEngine__MintFailed", inputs: [] },
  { type: "error", name: "DSCEngine__TokenAndPriceFeedLengthMustBeSame", inputs: [] },
  { type: "error", name: "DSCEngine__TokenIsNotAllowed", inputs: [] },
  { type: "error", name: "DSCEngine__TokenTransferFailed", inputs: [] },
  { type: "error", name: "PriceFeedOutdated", inputs: [] }
] as const;
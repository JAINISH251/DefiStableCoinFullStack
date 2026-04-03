// src/constants/addresses.ts

export const DSC_ENGINE_ADDRESS = "0x88C0aE78E00D3feccEd2d13fDC2C4247035D3Ea0" as const;
export const DSC_TOKEN_ADDRESS = "0x0e75Fd09f8fad88931e8db0A3Cf72577B369f99E" as const;
                                  
export const COLLATERAL_TOKENS = {
  weth: "0x19bf7edd1e53699ba641c8002720f65a72a94c6b",
  wbtc: "0xfbe063f721fe623463762fddbdbb24aa374be0b5",
} as const;

export const PRICE_FEEDS = {
  ethUsd: "0xf9bb81ca5aff29886448c1e63117dac48b291456",
  btcUsd: "0xc4ce8b18877ea41d543e04df905377cfdb6cd22e",
} as const;
import { defineConfig, type Config } from "eslint/config";
import baseEslintConfig from "./baseConfig.js";

interface Options {
  includeBase?: boolean;
}

export function createConfig(config: Config[], options: Options = {}): Config[] {
  const { includeBase = true } = options;

  return defineConfig(...config, [...(includeBase ? baseEslintConfig : [])]);
}

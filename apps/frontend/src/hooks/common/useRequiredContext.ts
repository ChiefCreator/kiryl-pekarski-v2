import { useContext } from "react";

interface Options {
  name?: string;
}

export default function useRequiredContext<T = undefined>(
  context: React.Context<T>,
  options: Options | undefined = {},
) {
  const { name } = options;

  const ctx = useContext(context);

  if (!ctx) throw new Error(`${name ?? context.name} must be used within ThemeProvider`);

  return ctx;
}

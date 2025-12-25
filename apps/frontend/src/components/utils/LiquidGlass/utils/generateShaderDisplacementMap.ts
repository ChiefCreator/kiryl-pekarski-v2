import { fragmentShaders, ShaderDisplacementGenerator } from "./shader";

export function generateShaderDisplacementMap(width: number, height: number): string {
  const generator = new ShaderDisplacementGenerator({
    width: Math.round(width),
    height: Math.round(height),
    fragment: fragmentShaders.liquidGlass,
  });

  const dataUrl = generator.updateShader();
  generator.destroy();

  return dataUrl;
}

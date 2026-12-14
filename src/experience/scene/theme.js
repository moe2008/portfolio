export const theme = {
  ink: "#0b0d0c",
  metal: "#161a18",
  stone: "#1c211f",
  mist: "#d7ddd9",
  mute: "#8b968f",
  accent: "#3f8f72",
  accentSoft: "#6aa892",
  line: "#9aa69e",
};

export function Metal({ accent = false, roughness = 0.38 }) {
  return (
    <meshPhysicalMaterial
      color={accent ? theme.stone : theme.metal}
      emissive={accent ? theme.accent : "#000000"}
      emissiveIntensity={accent ? 0.18 : 0}
      metalness={0.72}
      roughness={roughness}
      clearcoat={0.35}
      clearcoatRoughness={0.45}
      envMapIntensity={0.85}
    />
  );
}

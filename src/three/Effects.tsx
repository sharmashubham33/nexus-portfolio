import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { prefersReducedMotion } from "../store/scroll";

/** Cinematic bloom + vignette so every emissive surface glows. */
export function Effects() {
  return (
    <EffectComposer>
      <Bloom
        intensity={prefersReducedMotion ? 0.55 : 0.95}
        luminanceThreshold={0.18}
        luminanceSmoothing={0.42}
        mipmapBlur
      />
      <Vignette offset={0.26} darkness={0.72} eskil={false} />
    </EffectComposer>
  );
}

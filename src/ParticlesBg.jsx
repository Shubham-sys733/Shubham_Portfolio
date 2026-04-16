import { useCallback } from "react";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";

const ParticlesBg = () => {
  const init = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      init={init}
      options={{
        background: { color: "#000" },
        particles: {
          number: { value: 60 },
          size: { value: 2 },
          move: { enable: true, speed: 1 },
          links: {
            enable: true,
            distance: 120,
            color: "#3b82f6",
            opacity: 0.4,
          },
        },
      }}
    />
  );
};

export default ParticlesBg;
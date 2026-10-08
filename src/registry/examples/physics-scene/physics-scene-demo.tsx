import {
  PhysicsBody,
  PhysicsScene,
} from "@/registry/sonaui/physics-scene/physics-scene";

export default function PhysicsSceneDemo() {
  return (
    <PhysicsScene className="h-96 w-full" gravity={{ x: 0, y: 0.72 }}>
      <PhysicsBody
        aria-hidden="true"
        shape="circle"
        size={110}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Next%20Dark.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="circle"
        size={114}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Nitro.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="rectangle"
        width={138}
        height={100}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Nuxt.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="rectangle"
        width={93}
        height={112}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Svelte.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="polygon"
        size={118}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Turborepo.svg')",
        }}
      />
    </PhysicsScene>
  );
}

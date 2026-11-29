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
        position={{ x: 64, y: 66 }}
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
        position={{ x: 176, y: 64 }}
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
        position={{ x: 286, y: 64 }}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Nuxt.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="circle"
        size={110}
        position={{ x: 74, y: 182 }}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Next%20Dark.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="rectangle"
        width={93}
        height={112}
        position={{ x: 188, y: 180 }}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Svelte.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="circle"
        size={114}
        position={{ x: 294, y: 180 }}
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
        position={{ x: 118, y: 292 }}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Nuxt.svg')",
        }}
      />
      <PhysicsBody
        aria-hidden="true"
        shape="polygon"
        size={118}
        position={{ x: 256, y: 292 }}
        className="bg-contain bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/physics-scence/OSS%20Sticker%20Turborepo.svg')",
        }}
      />
    </PhysicsScene>
  );
}

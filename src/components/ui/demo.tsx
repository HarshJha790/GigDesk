'use client';

import { SplineScene } from '@/components/ui/splite';
import { Card } from '@/components/ui/card';

export function SplineSceneBasic() {
  return (
    <Card className="w-full h-[500px] bg-black relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
      <SplineScene
        scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
        className="w-full h-full"
      />
    </Card>
  );
}

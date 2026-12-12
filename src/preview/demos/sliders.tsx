import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { SliderField } from '../../components/ui/slider';

export default function SlidersDemo() {
  const [small, setSmall] = useState(25);
  const [medium, setMedium] = useState(50);
  const [large, setLarge] = useState(75);

  const reset = () => {
    setSmall(25);
    setMedium(50);
    setLarge(75);
  };

  return (
    <div className="space-y-6">
      <section className="space-y-6 rounded-2xl border bg-card/40 p-5">
        <div>
          <h2 className="text-lg font-semibold">Single-value sliders</h2>
          <p className="text-sm text-muted-foreground">Use pointer or keyboard arrows; Home and End move to the configured limits.</p>
        </div>
        <SliderField label="Small · size sm · step 5" size="sm" min={0} max={100} step={5} value={small} onValueChange={setSmall} helperText={`Local value: ${small}%`} />
        <SliderField label="Medium · size md · half steps" size="md" min={0} max={10} step={0.5} value={medium / 10} onValueChange={(value) => setMedium(value * 10)} helperText={`Local value: ${(medium / 10).toFixed(1)} of 10`} />
        <SliderField label="Large · size lg · step 10" size="lg" min={0} max={100} step={10} value={large} onValueChange={setLarge} helperText={`Local value: ${large}%`} />
        <SliderField label="Unavailable slider" size="md" min={0} max={100} value={40} disabled helperText="Disabled state." />
      </section>
      <div className="flex flex-wrap items-center gap-3">
        <Button variant="subtle" onClick={reset}>Reset slider values</Button>
        <p className="text-xs text-muted-foreground">Slider values are local preview state only.</p>
      </div>
    </div>
  );
}

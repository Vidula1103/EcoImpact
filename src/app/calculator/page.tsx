import CalculatorForm from '@/components/calculator/calculator-form';

export default function CalculatorPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl font-headline">
          Carbon Footprint Calculator
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
          Estimate the positive impact of your environmental activities. Use our simple calculator to see how much CO₂ you've helped save through recycling, tree planting, and more.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <CalculatorForm />
      </div>
    </div>
  );
}

import Heart3D from "@/components/Heart3D";
import Countdown from "@/components/Countdown";

export default function Home() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 text-center">
      <Heart3D />
      <div className="mt-12">
        <Countdown />
      </div>
    </section>
  );
}

/** Step 1. The timeline writes the real progress into #intro-count and #intro-bar. */
export default function LoadingScreen() {
  return (
    <>
      <div id="intro-loader" className="absolute inset-0 grid place-content-center text-center">
        <p id="intro-count" className="font-heading text-[clamp(6rem,20vw,13rem)] font-bold tabular-nums leading-none">
          00
        </p>
        <p className="mt-2 font-body text-[#b9b0d0]">Loading</p>
      </div>
      <div id="intro-bar" className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-[#a78bfa]" />
    </>
  );
}

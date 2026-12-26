import AuthButton from "./AuthButton";

/** What everybody sees who is not signed in as me */
export default function StudyGate({ refused }: { refused: boolean }) {
  return (
    <main className="grid min-h-[100svh] place-items-center px-5 font-body">
      <div className="max-w-[420px] text-center">
        <h1 className="font-heading text-3xl font-bold text-ink">{refused ? "Unauthorised" : "Private page"}</h1>
        <p className="mb-6 mt-3 text-ink-2">{refused ? "This Google account cannot open this page." : "Only Danish can open this page."}</p>
        <AuthButton action="in" />
      </div>
    </main>
  );
}

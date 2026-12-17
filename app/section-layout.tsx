export default function Section({ children }: { children: React.ReactNode }) {
  return (
    <>
      <section className="-mt-4 px-2">{children}</section>
    </>
  );
}

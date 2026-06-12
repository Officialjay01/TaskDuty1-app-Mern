import Navbar from "../components/Navbar";

interface Props {
  children: React.ReactNode;
}

export default function MainLayout({
  children,
}: Props) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
    </>
  );
}
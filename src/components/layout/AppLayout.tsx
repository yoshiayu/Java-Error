import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

type AppLayoutProps = {
  children: React.ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="appShell">
      <Sidebar />
      <div className="mainShell">
        <Header />
        <main className="contentArea">{children}</main>
      </div>
    </div>
  );
}

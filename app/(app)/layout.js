import Sidebar from "@/components/Sidebar";

export default function AppLayout({ children }) {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#020409' }}>
      <Sidebar />
      <main style={{ flex: 1, marginLeft: '240px', minHeight: '100vh', overflow: 'auto' }}>
        {children}
      </main>
    </div>
  );
}

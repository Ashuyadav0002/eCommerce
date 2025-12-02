import Sidebar from "../components/Sidebar";

const AdminLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <main className={`flex-1 p-6 bg-gray-100 min-h-screen sm:ml-10`}>
        {children}
      </main>
    </div>
  );
};

export default AdminLayout;

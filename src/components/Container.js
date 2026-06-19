export default function Container({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        {children}
      </div>
    </div>
  );
}
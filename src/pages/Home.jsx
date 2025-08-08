
function Home() {
  return (
    <div className="p-6 bg-green-50 min-h-[calc(100vh-64px)] flex justify-center items-center">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-green-700 mb-4">Welcome to the Home Page!</h2>
        <p className="text-gray-600">This is a protected area after login.</p>
      </div>
    </div>
  );
}

export default Home;

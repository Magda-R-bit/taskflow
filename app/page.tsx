import Counter from "./components/Counter";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-100 p-8">
      <h1 className="text-5xl font-bold text-slate-800">
        Welcome to TaskFlow!
      </h1>

      <p className="mt-4 text-lg text-slate-600">
        Organize your tasks. Manage your time.
      </p>
      <Counter />

      <button className="mt-8 rounded-lg bg-gray-600 px-6 py-3 text-white hover:bg-gray-700">
        Get Started
      </button>
    </main>
  );
}

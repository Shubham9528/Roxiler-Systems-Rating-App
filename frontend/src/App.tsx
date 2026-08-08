

function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white p-4">
      {/* Container for Centered Content */}
      <div className="text-center max-w-md space-y-4">
        <h1 className="text-4xl font-bold tracking-tight text-indigo-400">
          Centered Text with Tailwind CSS
        </h1>
        <p className="text-slate-300 text-lg">
          This text is centered horizontally using <code className="bg-slate-800 px-2 py-1 rounded text-indigo-300">text-center</code> and vertically on the page using Flexbox (<code className="bg-slate-800 px-2 py-1 rounded text-indigo-300">flex items-center justify-center</code>).
        </p>
      </div>
    </div>
  )
}

export default App


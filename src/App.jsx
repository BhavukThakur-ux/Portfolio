import { BrowserRouter, Route, Routes } from 'react-router-dom'

function Home() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-6xl flex-col justify-center px-4 py-12 xs:px-5 phone:px-6 md:px-10 lg:px-16">
      <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
        Portfolio
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 phone:text-4xl md:text-5xl lg:text-6xl">
        UX Design Engineering
      </h1>
      <p className="mt-4 max-w-prose text-base text-neutral-600 md:text-lg">
        Starter page. Replace this with your portfolio sections.
      </p>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

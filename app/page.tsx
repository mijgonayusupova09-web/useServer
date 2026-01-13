export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 dark:bg-black dark:text-white">
      <div className="max-w-xl text-center">

        <h1 className="mb-4 text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
          Welcome to Nexora
        </h1>

        <p className="mb-6 text-base leading-relaxed text-gray-600 dark:text-gray-300">
          This project is built with modern React and Next.js, focusing on clean
          structure, clear logic, and a smooth user experience.
        </p>

        <div className="text-sm text-gray-500 dark:text-gray-400">
          Use the navigation above to explore
          <span className="mx-1 font-medium text-gray-700 dark:text-gray-200">
            Sync
          </span>
          and
          <span className="mx-1 font-medium text-gray-700 dark:text-gray-200">
            Async
          </span>
          examples.
        </div>

      </div>
    </div>
  );
}

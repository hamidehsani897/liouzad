export default function Loading() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-white dark:bg-black">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-black dark:border-gray-700 dark:border-t-white" />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          در حال بارگذاری...
        </p>
      </div>
    </div>
  );
}

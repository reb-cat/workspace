export function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t dark:bg-gray-900/95 dark:border-gray-700">
      <div className="container flex h-14 items-center justify-between">
        <p className="mx-6 text-sm text-muted-foreground dark:text-gray-400">
          Built by <a href="https://pythagora.ai" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400">Pythagora</a>
        </p>
      </div>
    </footer>
  )
}
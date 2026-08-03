export default function LoadingSpinner({ size = 'md', message = '' }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className="flex flex-col items-center gap-3">
      <div className={`${sizes[size]} border-2 border-gold border-opacity-20
                       border-t-gold rounded-full animate-spin`} />
      {message && (
        <p className="text-gold text-opacity-70 text-sm">{message}</p>
      )}
    </div>
  )
}

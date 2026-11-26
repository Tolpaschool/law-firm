export default function Field({ label, error, children, className = "" }) {
  return (
    <div className={className}>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-ink">{label}</span>
        {children}
      </label>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
// app/components/sections/MottoTicker.tsx
export default function MottoTicker() {
  return (
    <div className="w-full border-t-2 border-brand">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-sm text-gray-700">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-brand"></span>
          The Cross-Stack Technology Company
        </span>
        <div className="flex gap-6 text-gray-600">
          <span>Cloud</span>
          <span>Data</span>
          <span>Platforms</span>
          <span>Workday</span>
          <span>Salesforce</span>
          <span>Pragmatic AI</span>
        </div>
      </div>
    </div>
  );
}
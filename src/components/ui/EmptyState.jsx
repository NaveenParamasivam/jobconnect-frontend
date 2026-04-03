export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <div className="w-16 h-16 rounded-2xl bg-brand-50 flex items-center justify-center">
        {Icon && <Icon className="h-8 w-8 text-brand-400" />}
      </div>
      <div>
        <h3 className="font-semibold text-slate-800 text-lg">{title}</h3>
        {description && <p className="text-slate-500 text-sm mt-1 max-w-xs">{description}</p>}
      </div>
      {action}
    </div>
  )
}

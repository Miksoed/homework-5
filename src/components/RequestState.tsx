interface RequestStateProps {
  isLoading: boolean
}

export default function RequestState({ isLoading }: RequestStateProps) {
  if (isLoading) return <p role="status" className="text-slate-600">Загрузка товаров…</p>
  return <p role="alert" className="text-red-700">Не удалось загрузить товары</p>
}

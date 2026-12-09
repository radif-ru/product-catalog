interface RequestStateProps {
  /** Что показать: идёт загрузка или запрос завершился ошибкой. */
  status: 'loading' | 'error'
}

/** Сообщение о загрузке или ошибке запроса списка товаров. */
export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p className="rounded-lg bg-slate-100 p-4 text-slate-700" role="status">
        Загрузка товаров…
      </p>
    )
  }

  return (
    <p className="rounded-lg bg-red-50 p-4 font-medium text-red-700" role="alert">
      Не удалось загрузить товары
    </p>
  )
}

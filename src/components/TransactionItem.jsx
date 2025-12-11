export default function TransactionItem({ description, category, amount, date, type, icon }) {
  const borderColor = type === 'income' ? 'border-green-500' : 'border-red-500';
  const amountColor = type === 'income' ? 'text-green-600' : 'text-red-600';
  const amountSign = type === 'income' ? '+' : '-';

  return (
    <div className={`border-l-4 ${borderColor} bg-gray-50 p-4 rounded-r-lg hover:bg-gray-100 transition-colors`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-lg">{icon}</span>
            <h3 className="font-medium text-gray-900">{description}</h3>
          </div>
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span>{category}</span>
            <span>•</span>
            <span>{date}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className={`text-lg font-semibold ${amountColor}`}>
            {amountSign}${amount}
          </span>
          <button className="text-red-500 hover:text-red-700 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
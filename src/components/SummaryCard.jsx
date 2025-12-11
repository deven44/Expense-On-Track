export default function SummaryCard({ title, amount, type, icon }) {
  const colorClasses = {
    balance: 'text-gray-900',
    income: 'text-green-600',
    expense: 'text-red-600'
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-600">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className={`text-3xl font-bold ${colorClasses[type]}`}>{amount}</p>
    </div>
  );
}
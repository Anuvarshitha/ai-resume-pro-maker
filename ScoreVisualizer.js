export default function ScoreVisualizer({ score = 0 }) {
  const color = score > 80 ? 'bg-green-500' : score > 60 ? 'bg-yellow-400' : 'bg-red-500'
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1">
        <div className="text-sm font-medium">ATS Score</div>
        <div className="text-sm font-semibold">{score}%</div>
      </div>
      <div className="w-full bg-gray-200 h-4 rounded">
        <div className={`${color} h-4 rounded`} style={{ width: `${score}%` }}></div>
      </div>
    </div>
  )
}

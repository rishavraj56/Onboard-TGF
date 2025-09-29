// A mock data array for demonstration purposes
const topMembers = [
  { id: 1, name: 'Alex "Pixel" Ryder', domain: 'Game Art', xp: 12500, rank: 1 },
  { id: 2, name: 'Jenna "Code" Smith', domain: 'Game Development', xp: 11800, rank: 2 },
  { id: 3, name: 'Carlos "Story" Vega', domain: 'Game Design', xp: 11250, rank: 3 },
  { id: 4, name: 'Samira "AI" Khan', domain: 'AI for Game Dev', xp: 10500, rank: 4 },
  { id: 5, name: 'Mike "Audio" Chen', domain: 'Creative', xp: 9800, rank: 5 },
];

export default function Leaderboard() {
  return (
    <div className="bg-gray-900 rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-indigo-400">🏆 Forge Masters - All-Time</h2>
      <div className="space-y-4">
        {topMembers.map((member) => (
          <div key={member.id} className="flex items-center justify-between bg-gray-800 p-3 rounded-md">
            <div className="flex items-center">
              <span className="text-lg font-bold text-gray-400 mr-4">{member.rank}</span>
              <div>
                <p className="font-semibold text-white">{member.name}</p>
                <p className="text-sm text-gray-500">{member.domain}</p>
              </div>
            </div>
            <span className="font-bold text-indigo-500">{member.xp} XP</span>
          </div>
        ))}
      </div>
    </div>
  );
}
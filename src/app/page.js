import Leaderboard from "@/components/Leaderboard";

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Main Content: Activity Feed (Left Column) */}
        <div className="lg:col-span-2">
          <div className="bg-gray-900 rounded-lg shadow-lg p-6">
            <h1 className="text-3xl font-bold mb-4">Main Anvil Activity</h1>
            {/* Placeholder for the activity feed */}
            <div className="border-2 border-dashed border-gray-700 rounded-lg h-96 p-4">
              <p className="text-gray-500 text-center">Activity feed will be displayed here...</p>
            </div>
          </div>
        </div>

        {/* Sidebar: Leaderboard and other widgets (Right Column) */}
        <div className="space-y-8">
          <Leaderboard />
          
          {/* Placeholder for the Quests widget */}
          <div className="bg-gray-900 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">📜 Your Daily Quests</h2>
            <div className="border-2 border-dashed border-gray-700 rounded-lg h-48 p-4">
              <p className="text-gray-500 text-center">Daily quests will appear here...</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
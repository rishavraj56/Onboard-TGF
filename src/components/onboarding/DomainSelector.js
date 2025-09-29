// A simple data structure for our domains
const domains = [
  { name: 'Game Development', description: 'Programming, engines, and tools.' },
  { name: 'Game Design', description: 'Mechanics, level design, and narrative.' },
  { name: 'Game Art', description: '2D/3D modeling, animation, and VFX.' },
  { name: 'AI for Game Development', description: 'NPC behavior, ML, and procedural generation.' },
  { name: 'Creative', description: 'Sound design, music, and voice acting.' },
  { name: 'Corporate', description: 'Marketing, project management, and business.' },
];

export default function DomainSelector({ selectedDomain, onSelectDomain }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-center mb-6">Choose Your Primary Domain</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {domains.map((domain) => (
          <div
            key={domain.name}
            onClick={() => onSelectDomain(domain.name)}
            className={`
              p-6 rounded-lg border-2 cursor-pointer transition-all duration-200
              ${selectedDomain === domain.name 
                ? 'bg-indigo-600 border-indigo-400 shadow-lg' 
                : 'bg-gray-800 border-gray-700 hover:bg-gray-700 hover:border-gray-500'
              }
            `}
          >
            <h3 className="text-lg font-bold text-white">{domain.name}</h3>
            <p className="text-gray-400 mt-1">{domain.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
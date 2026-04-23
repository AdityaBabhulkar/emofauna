import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function ResultCard({ data }) {
  const getEmotionClass = (emotion) => {
    if (!emotion) return "calm";
    const e = emotion.toLowerCase();
    if (["stress", "aggressive", "sadness", "angry"].includes(e)) return e;
    return "calm";
  };

  const getAnimalEmoji = (animal) => {
    if (!animal) return "🐾";
    const a = animal.toLowerCase();
    if (a === "dog") return "🐶";
    if (a === "cat") return "🐱";
    if (a === "human") return "🧑";
    return "🐾";
  };

  const displayEmotion = data.emotion || "Unknown";
  const hasProbabilities = data.probabilities && Object.keys(data.probabilities).length > 0;
  
  let chartData = [];
  if (hasProbabilities) {
    chartData = Object.entries(data.probabilities).map(([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: value
    }));
  }

  return (
    <div className="result-card">
      <h2 className="result-animal">{getAnimalEmoji(data.animal)} Animal: {data.animal}</h2>
        <div className="result-emotion">
          Emotion Detected: 
          <span className={`emotion-badge ${getEmotionClass(displayEmotion)}`}>
            {displayEmotion}
          </span>
        </div>

        {hasProbabilities && (
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" stroke="#94a3b8" tick={{ fill: '#e2e8f0', fontSize: 14 }} />
                <YAxis stroke="#94a3b8" tick={{ fill: '#e2e8f0', fontSize: 14 }} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                  contentStyle={{ background: '#121929', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#e2e8f0' }}
                />
                <Bar dataKey="value" fill="#00f0ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
  );
}

export default ResultCard;
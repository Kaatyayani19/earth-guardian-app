export function GlacierDashboard() {
    return (
      <div className="space-y-8">
  
        {/* HEADER CARD */}
        <div className="bg-gradient-to-r from-blue-200/40 to-cyan-200/40 backdrop-blur-lg rounded-3xl p-6 flex items-center justify-between border border-white/20">
          <div className="flex items-center gap-4">
            <div className="bg-cyan-500/20 p-3 rounded-xl">
              ❄️
            </div>
            <div>
              <h2 className="text-2xl font-bold">
                AI Glacier Monitoring & Prediction System
              </h2>
              <p className="text-sm text-muted-foreground">
                Real-time Climate Analysis and Glacier Risk Prediction
              </p>
            </div>
          </div>
  
          <div className="bg-green-400/20 text-green-500 px-4 py-1 rounded-full text-sm">
            ● SYSTEM ACTIVE
          </div>
        </div>
  
        {/* TOP GRID */}
        <div className="grid grid-cols-3 gap-6">
  
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/20">
            <h3 className="font-semibold mb-4">Environmental Inputs</h3>
            <div className="space-y-4 text-sm">
              <p>🌡️ Temperature: 2°C</p>
              <p>🌧️ Precipitation: 130 mm</p>
              <p>⛰️ Elevation: 5900 m</p>
              <p>💧 Humidity: 55%</p>
              <p>📅 Year: 2025</p>
            </div>
          </div>
  
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 text-center">
            <h3 className="font-semibold mb-3">Prediction Output</h3>
  
            <h1 className="text-5xl font-bold my-4 text-cyan-400">
              8.8 <span className="text-lg">cm/yr</span>
            </h1>
  
            <p className="text-green-400 text-sm">
              ↓ -0.6 cm/yr vs baseline
            </p>
  
            <div className="mt-6 text-left text-sm">
              <p className="mb-1">Risk Index</p>
              <div className="w-full h-2 bg-white/20 rounded-full">
                <div className="w-1/4 h-2 bg-green-400 rounded-full"></div>
              </div>
              <p className="text-right text-xs mt-1">22/100</p>
            </div>
          </div>
  
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/20">
            <h3 className="font-semibold mb-4">Your Impact on Glacier</h3>
  
            <div className="space-y-3 text-sm">
              <p>🚗 Days without car: 14</p>
              <p>⚡ Electricity saved: 379 kWh</p>
              <p>🌲 Trees planted: 100</p>
            </div>
          </div>
  
        </div>
  
        {/* MIDDLE */}
        <div className="grid grid-cols-3 gap-6">
  
          <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/20">
            <h3 className="font-semibold mb-3">Glacier Status</h3>
            <h2 className="text-2xl text-green-400 font-bold">Stable</h2>
          </div>
  
          <div className="col-span-2 bg-white/10 backdrop-blur-xl rounded-3xl p-5 border border-white/20">
            <h3 className="font-semibold mb-3">Smart Insights</h3>
            <div className="space-y-3 text-sm">
              <div className="bg-white/10 p-3 rounded-xl">
                Temperature increase has highest impact (~42%).
              </div>
              <div className="bg-white/10 p-3 rounded-xl">
                Your actions reduce melting by 6.9%.
              </div>
            </div>
          </div>
  
        </div>
  
      </div>
    );
  }
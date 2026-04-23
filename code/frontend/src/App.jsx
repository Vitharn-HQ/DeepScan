import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, AlertTriangle, Activity, Lock, Eye, Globe, Server, Database, Play, Pause } from 'lucide-react'

function App() {
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [threats, setThreats] = useState([])
  const [networkTraffic, setNetworkTraffic] = useState([])
  const [securityScore, setSecurityScore] = useState(92)

  useEffect(() => {
    let interval
    if (isMonitoring) {
      interval = setInterval(() => {
        const newTraffic = {
          id: Date.now(),
          source: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          destination: `10.0.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
          port: Math.floor(Math.random() * 65535),
          protocol: ['TCP', 'UDP', 'HTTP', 'HTTPS'][Math.floor(Math.random() * 4)],
          bytes: Math.floor(Math.random() * 10000),
          threat: Math.random() > 0.85
        }
        setNetworkTraffic(prev => [...prev.slice(-19), newTraffic])
        
        if (newTraffic.threat) {
          setThreats(prev => [...prev.slice(-4), {
            id: Date.now(),
            type: ['DDoS Attack', 'Port Scan', 'Malware', 'SQL Injection'][Math.floor(Math.random() * 4)],
            source: newTraffic.source,
            severity: Math.random() > 0.5 ? 'high' : 'medium',
            time: new Date().toLocaleTimeString()
          }])
          setSecurityScore(prev => Math.max(50, prev - 5))
        } else {
          setSecurityScore(prev => Math.min(100, prev + 1))
        }
      }, 1500)
    }
    return () => clearInterval(interval)
  }, [isMonitoring])

  const getSeverityColor = (severity) => {
    return severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-red-400 via-orange-400 to-rose-400 bg-clip-text text-transparent mb-4"
          >
            DeepScan
          </motion.h1>
          <p className="text-gray-400 text-lg">Real-Time Network Intrusion Detection Visualizer</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Security Status
              </h2>
              
              <div className="text-center mb-6">
                <div className="relative inline-block">
                  <motion.div
                    animate={{ rotate: isMonitoring ? 360 : 0 }}
                    transition={{ duration: 2, repeat: isMonitoring ? Infinity : 0, ease: "linear" }}
                    className="w-32 h-32 rounded-full border-4 border-red-500/30 flex items-center justify-center"
                  >
                    <div className="text-4xl font-bold">{securityScore}</div>
                  </motion.div>
                  <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full ${securityScore > 80 ? 'bg-green-500' : securityScore > 60 ? 'bg-yellow-500' : 'bg-red-500'}`} />
                </div>
                <div className="mt-4 text-gray-400">Security Score</div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-blue-400" />
                    <span className="text-sm">Firewall</span>
                  </div>
                  <span className="text-green-400 text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-purple-400" />
                    <span className="text-sm">IDS</span>
                  </div>
                  <span className="text-green-400 text-sm">Monitoring</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">Encryption</span>
                  </div>
                  <span className="text-green-400 text-sm">AES-256</span>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsMonitoring(!isMonitoring)}
              className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                isMonitoring 
                  ? 'bg-red-500 hover:bg-red-600' 
                  : 'bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600'
              }`}
            >
              {isMonitoring ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isMonitoring ? 'Stop Monitoring' : 'Start Monitoring'}
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-400" />
                Network Traffic
              </h2>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                <AnimatePresence>
                  {networkTraffic.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                      <Activity className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p>Click "Start Monitoring" to view traffic</p>
                    </div>
                  ) : (
                    networkTraffic.map((packet) => (
                      <motion.div
                        key={packet.id}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className={`flex items-center gap-3 p-3 rounded-lg text-sm ${
                          packet.threat ? 'bg-red-500/20 border border-red-500/30' : 'bg-white/5'
                        }`}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400">{packet.source}</span>
                            <span className="text-gray-600">→</span>
                            <span className="text-gray-400">{packet.destination}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                            <span>{packet.protocol}</span>
                            <span>Port {packet.port}</span>
                            <span>{packet.bytes} bytes</span>
                          </div>
                        </div>
                        {packet.threat && (
                          <AlertTriangle className="w-5 h-5 text-red-400" />
                        )}
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Detected Threats
              </h2>

              <div className="space-y-3 max-h-48 overflow-y-auto">
                <AnimatePresence>
                  {threats.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                      <Shield className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p>No threats detected</p>
                    </div>
                  ) : (
                    threats.map((threat) => (
                      <motion.div
                        key={threat.id}
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        className="flex items-center gap-3 p-3 bg-red-500/10 rounded-xl border border-red-500/20"
                      >
                        <AlertTriangle className="w-5 h-5 text-red-400" />
                        <div className="flex-1">
                          <div className="font-medium">{threat.type}</div>
                          <div className="text-sm text-gray-400">Source: {threat.source}</div>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(threat.severity)}`}>
                          {threat.severity.toUpperCase()}
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-red-400">{networkTraffic.length}</div>
            <div className="text-gray-400 text-sm">Packets Analyzed</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-orange-400">{threats.length}</div>
            <div className="text-gray-400 text-sm">Threats Blocked</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-rose-400">AI</div>
            <div className="text-gray-400 text-sm">ML Detection</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">24/7</div>
            <div className="text-gray-400 text-sm">Active Protection</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App

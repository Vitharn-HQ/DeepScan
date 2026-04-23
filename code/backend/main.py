from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="DeepScan API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class NetworkPacket(BaseModel):
    id: int
    source: str
    destination: str
    port: int
    protocol: str
    bytes: int
    timestamp: str
    threat: bool

class Threat(BaseModel):
    id: int
    type: str
    source: str
    severity: str
    timestamp: str
    blocked: bool

class SecurityStatus(BaseModel):
    score: int
    firewall_active: bool
    ids_active: bool
    encryption_level: str
    threats_blocked: int

@app.get("/")
async def root():
    return {"message": "DeepScan API - Network Intrusion Detection", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/security-status", response_model=SecurityStatus)
async def get_security_status():
    return SecurityStatus(
        score=random.randint(75, 100),
        firewall_active=True,
        ids_active=True,
        encryption_level="AES-256",
        threats_blocked=random.randint(10, 100)
    )

@app.get("/api/network-traffic", response_model=List[NetworkPacket])
async def get_network_traffic():
    packets = []
    protocols = ["TCP", "UDP", "HTTP", "HTTPS"]
    
    for i in range(20):
        is_threat = random.random() > 0.85
        packets.append(NetworkPacket(
            id=i,
            source=f"192.168.{random.randint(1, 255)}.{random.randint(1, 255)}",
            destination=f"10.0.{random.randint(1, 255)}.{random.randint(1, 255)}",
            port=random.randint(1, 65535),
            protocol=random.choice(protocols),
            bytes=random.randint(100, 10000),
            timestamp=datetime.now().isoformat(),
            threat=is_threat
        ))
    
    return packets

@app.get("/api/threats", response_model=List[Threat])
async def get_threats():
    threats = []
    threat_types = ["DDoS Attack", "Port Scan", "Malware", "SQL Injection", "XSS Attack"]
    
    for i in range(random.randint(0, 5)):
        threats.append(Threat(
            id=i,
            type=random.choice(threat_types),
            source=f"192.168.{random.randint(1, 255)}.{random.randint(1, 255)}",
            severity=random.choice(["high", "medium", "low"]),
            timestamp=datetime.now().isoformat(),
            blocked=True
        ))
    
    return threats

@app.post("/api/analyze-packet")
async def analyze_packet(packet: dict):
    is_threat = random.random() > 0.9
    threat_type = None
    
    if is_threat:
        threat_type = random.choice(["DDoS Attack", "Port Scan", "Malware"])
    
    return {
        "is_threat": is_threat,
        "threat_type": threat_type,
        "confidence": round(random.uniform(0.85, 0.99), 2),
        "action_taken": "blocked" if is_threat else "allowed"
    }

@app.post("/api/block-ip")
async def block_ip(ip_address: str):
    return {
        "message": f"IP {ip_address} has been blocked",
        "blocked": True,
        "timestamp": datetime.now().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

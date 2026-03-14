export const MENU = {
    "beginner": {
        "fundamentals": [
            "Client-Server Architecture",
            "HTTP / HTTPS",
            "DNS",
            "REST APIs",
            "WebSockets",
            "Serialization (JSON, Protobuf)",
            "Latency vs Throughput",
            "Vertical vs Horizontal Scaling"
        ],
        "data_storage": [
            "Relational Databases (SQL)",
            "Basic NoSQL Concepts",
            "Indexes",
            "ACID Transactions",
            "CAP Theorem (basic understanding)"
        ],
        "caching": [
            "In-memory caching",
            "Cache-aside pattern",
            "Read-through cache",
            "Write-through cache"
        ],
        "load_balancing": [
            "What is a Load Balancer",
            "Round Robin",
            "Least Connections",
            "Health Checks"
        ],
        "basic_architecture_patterns": [
            "Monolith Architecture",
            "3-tier Architecture",
            "MVC Pattern"
        ]
    },

    "intermediate": {
        "distributed_systems": [
            "CAP Theorem",
            "Consistency Models",
            "Eventual Consistency",
            "Strong Consistency"
        ],
        "databases": [
            "Sharding",
            "Replication",
            "Leader-Follower Replication",
            "Multi-leader Replication",
            "Database Partitioning"
        ],
        "caching_strategies": [
            "Cache Invalidation",
            "Write-back cache",
            "Distributed cache",
            "Cache Eviction Policies (LRU, LFU)"
        ],
        "messaging": [
            "Message Queues",
            "Pub/Sub",
            "Event-driven architecture",
            "Message brokers"
        ],
        "scalability_patterns": [
            "Stateless services",
            "Autoscaling",
            "Service discovery",
            "API Gateway"
        ],
        "reliability": [
            "Retries",
            "Timeouts",
            "Circuit Breaker",
            "Rate Limiting",
            "Backpressure"
        ],
        "security": [
            "Authentication",
            "Authorization",
            "OAuth",
            "JWT",
            "API keys"
        ]
    },

    "advanced": {
        "architecture": [
            "Microservices Architecture",
            "Service Mesh",
            "Event Sourcing",
            "CQRS",
            "Hexagonal Architecture"
        ],
        "data_management": [
            "Distributed Transactions",
            "Two Phase Commit",
            "Saga Pattern",
            "Multi-region databases"
        ],
        "scaling": [
            "Global Load Balancing",
            "CDN",
            "Edge Computing",
            "Geo-replication"
        ],
        "data_streaming": [
            "Stream Processing",
            "Event Streaming",
            "Real-time pipelines"
        ],
        "observability": [
            "Logging",
            "Metrics",
            "Distributed Tracing",
            "Monitoring"
        ],
        "data_consistency": [
            "Quorum reads/writes",
            "Conflict resolution",
            "CRDTs"
        ]
    },

    "expert": {
        "distributed_systems_deep": [
            "Consensus Algorithms",
            "Raft",
            "Paxos",
            "Leader Election"
        ],
        "large_scale_storage": [
            "LSM Trees",
            "B-Trees",
            "Columnar Storage",
            "Data Compaction"
        ],
        "fault_tolerance": [
            "Replication Strategies",
            "Self-healing systems",
            "Disaster Recovery",
            "Multi-region failover"
        ],
        "performance_engineering": [
            "Hot partition mitigation",
            "Tail latency reduction",
            "Load shedding",
            "Adaptive throttling"
        ],
        "specialized_systems": [
            "Search systems",
            "Recommendation systems",
            "Ad serving systems",
            "Real-time analytics"
        ]
    },

    "faang systems design": {
        "facebook": [
            "News Feed"
        ],
        "google": [
            "Google Search"
        ],
        "amazon": [
            "E-commerce Platform"
        ],
        "netflix": [
            "Video Streaming"
        ],
        "uber": [
            "Ride Matching"
        ],
        "common_systems": [
            "URL Shortener"
        ]
    }
}
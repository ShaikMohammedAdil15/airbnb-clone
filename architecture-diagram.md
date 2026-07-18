# Production-Scale Vacation Rental Marketplace — Architecture Diagram

## High-Level System Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        Browser["Browser / PWA"]
        MobileApp["Mobile App (React Native)"]
    end

    subgraph "CDN & Edge"
        CDN["CloudFront / Vercel Edge"]
        EdgeFn["Edge Functions (Geo-routing)"]
    end

    subgraph "Frontend"
        NextJS["Next.js SSR/ISR/SSG"]
        StaticAssets["Static Assets (S3)"]
    end

    subgraph "API Gateway"
        Gateway["API Gateway (Kong / AWS API GW)"]
        RateLimit["Rate Limiter"]
        Auth["Auth Middleware (JWT + OAuth)"]
        LB["Load Balancer (ALB)"]
    end

    subgraph "Core Microservices"
        ListingSvc["Listing Service"]
        BookingSvc["Booking Service"]
        UserSvc["User Service"]
        ReviewSvc["Review Service"]
        SearchSvc["Search Service"]
        MsgSvc["Messaging Service"]
        PaymentSvc["Payment Service"]
        NotifSvc["Notification Service"]
        MediaSvc["Media Service"]
    end

    subgraph "Data Layer"
        PG_Primary["PostgreSQL Primary"]
        PG_Replica["PostgreSQL Read Replicas"]
        Redis["Redis Cluster (Cache + Sessions)"]
        ES["Elasticsearch (Search + Geo)"]
        Mongo["MongoDB (Messages + Logs)"]
    end

    subgraph "Storage"
        S3["AWS S3 (Images/Media)"]
        ImgCDN["Image CDN (imgix/CloudFront)"]
    end

    subgraph "Event Bus"
        Kafka["Apache Kafka / SQS"]
        DLQ["Dead Letter Queue"]
    end

    subgraph "Infrastructure"
        K8s["Kubernetes (EKS)"]
        CI_CD["CI/CD (GitHub Actions)"]
        Monitor["Monitoring (Datadog)"]
        Logging["Centralized Logging (ELK)"]
        Secrets["Secrets Manager"]
    end

    Browser --> CDN
    MobileApp --> CDN
    CDN --> EdgeFn
    EdgeFn --> NextJS
    NextJS --> StaticAssets
    NextJS --> Gateway
    
    Gateway --> RateLimit
    RateLimit --> Auth
    Auth --> LB
    
    LB --> ListingSvc
    LB --> BookingSvc
    LB --> UserSvc
    LB --> ReviewSvc
    LB --> SearchSvc
    LB --> MsgSvc
    LB --> PaymentSvc
    LB --> NotifSvc
    LB --> MediaSvc
    
    ListingSvc --> PG_Primary
    BookingSvc --> PG_Primary
    UserSvc --> PG_Primary
    ReviewSvc --> PG_Primary
    PG_Primary --> PG_Replica
    
    ListingSvc --> Redis
    SearchSvc --> Redis
    UserSvc --> Redis
    BookingSvc --> Redis
    
    SearchSvc --> ES
    ListingSvc --> ES
    
    MsgSvc --> Mongo
    
    MediaSvc --> S3
    S3 --> ImgCDN
    
    ListingSvc --> Kafka
    BookingSvc --> Kafka
    PaymentSvc --> Kafka
    Kafka --> NotifSvc
    Kafka --> DLQ
    
    K8s -.-> ListingSvc
    K8s -.-> BookingSvc
    K8s -.-> UserSvc
    CI_CD -.-> K8s
    Monitor -.-> K8s
    Logging -.-> K8s
```

---

## Service Descriptions

### Frontend Tier
| Component | Technology | Scaling Strategy |
|---|---|---|
| **SSR/ISR Application** | Next.js 15 (App Router) | Vercel/Kubernetes with auto-scaling, ISR for listing pages (revalidate: 60s) |
| **Static Assets** | S3 + CloudFront | CDN with edge caching, immutable hashes for cache-busting |
| **Edge Functions** | Vercel Edge / CloudFlare Workers | Geo-based routing, A/B testing, bot detection |

### API Gateway
| Component | Technology | Purpose |
|---|---|---|
| **Gateway** | Kong / AWS API Gateway | Request routing, API versioning, throttling |
| **Rate Limiter** | Redis + Token Bucket | Per-user and per-IP rate limiting (100 req/min) |
| **Auth** | JWT + OAuth 2.0 (Google, Apple) | Stateless auth with refresh tokens in Redis |

### Core Services
| Service | Responsibility | Database | Scaling |
|---|---|---|---|
| **Listing Service** | CRUD listings, availability, pricing | PostgreSQL + Elasticsearch | Horizontal pods, read replicas |
| **Booking Service** | Reservations, calendar sync, payments | PostgreSQL + Redis (locks) | Event-driven, saga pattern |
| **User Service** | Auth, profiles, preferences | PostgreSQL + Redis (sessions) | Horizontal pods |
| **Search Service** | Full-text search, geo-queries, filters | Elasticsearch (primary) + Redis | Dedicated ES cluster, caching |
| **Review Service** | Reviews, ratings, moderation | PostgreSQL | Read replicas, CDN caching |
| **Messaging Service** | Host-guest communication | MongoDB + WebSockets | Connection pooling, partitioning |
| **Payment Service** | Stripe integration, payouts, refunds | PostgreSQL (encrypted) | PCI-compliant isolated VPC |
| **Notification Service** | Email, SMS, push notifications | Kafka consumer | Queue-based, batch processing |
| **Media Service** | Image upload, resize, optimization | S3 + imgix/Sharp | Lambda for on-the-fly resizing |

### Data Layer Scaling

```mermaid
graph LR
    subgraph "Write Path"
        App["Application"] --> PG_Primary["PostgreSQL Primary"]
        PG_Primary --> WAL["WAL Streaming"]
    end
    
    subgraph "Read Path"
        WAL --> Replica1["Read Replica 1"]
        WAL --> Replica2["Read Replica 2"]
        WAL --> Replica3["Read Replica 3"]
    end
    
    subgraph "Cache Layer"
        App --> Redis["Redis Cluster"]
        Redis --> CacheHit{"Cache Hit?"}
        CacheHit -->|Yes| Response["Return Cached"]
        CacheHit -->|No| Replica1
    end
    
    subgraph "Search"
        PG_Primary --> CDC["Change Data Capture"]
        CDC --> ES["Elasticsearch"]
    end
```

### Search Architecture
- **Elasticsearch cluster** with dedicated data, master, and ingest nodes
- **Geo-spatial queries** using `geo_point` and `geo_shape` for location-based search
- **Faceted search** for price ranges, amenities, property types
- **CDC pipeline** (Debezium) streams PostgreSQL changes to Elasticsearch in near real-time
- **Redis caching** for popular searches with 5-minute TTL

### Image Pipeline

```mermaid
graph LR
    Upload["Client Upload"] --> Lambda["AWS Lambda (Validation)"]
    Lambda --> S3_Raw["S3 (Raw Images)"]
    S3_Raw --> Resize["Image Resize Service"]
    Resize --> S3_Opt["S3 (Optimized)"]
    S3_Opt --> CDN["CloudFront CDN"]
    CDN --> Client["Client (WebP/AVIF)"]
```

- Upload validation (type, size, NSFW detection)
- Generate multiple sizes: thumbnail (200x), medium (600x), large (1200x), original
- Serve WebP/AVIF with fallback
- Lazy loading with blur placeholders via `next/image`

### Deployment & Infrastructure

```mermaid
graph TB
    Dev["Developer"] --> GitHub["GitHub (Monorepo)"]
    GitHub --> GHA["GitHub Actions CI/CD"]
    GHA --> Tests["Unit + Integration Tests"]
    Tests --> Build["Docker Build"]
    Build --> ECR["AWS ECR (Registry)"]
    ECR --> Staging["Staging (EKS)"]
    Staging --> Canary["Canary Deploy (5%)"]
    Canary --> Prod["Production (EKS)"]
    
    Prod --> HPA["Horizontal Pod Autoscaler"]
    Prod --> Datadog["Datadog APM"]
    Prod --> PagerDuty["PagerDuty Alerts"]
```

- **Kubernetes (EKS)** with Horizontal Pod Autoscaler (CPU/memory-based)
- **Canary deployments** with 5% traffic split before full rollout
- **Blue-Green deployments** for zero-downtime database migrations
- **Multi-region** with primary in us-east-1, failover in eu-west-1

### Monitoring & Observability
| Tool | Purpose |
|---|---|
| **Datadog** | APM, distributed tracing, custom metrics |
| **ELK Stack** | Centralized logging (structured JSON logs) |
| **PagerDuty** | On-call alerting and incident management |
| **Sentry** | Error tracking and crash reporting |
| **Grafana** | Custom dashboards for business metrics |

---

## Key Design Decisions

1. **Event-Driven Architecture**: Booking flow uses saga pattern via Kafka for eventual consistency
2. **CQRS for Search**: Write to PostgreSQL, read from Elasticsearch for optimized queries
3. **CDN-First**: Static content and listing pages served from edge for <100ms TTFB
4. **Database per Service**: Each microservice owns its data, communicates via events
5. **PCI Compliance**: Payment service in isolated VPC with encrypted data at rest

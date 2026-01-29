# Kubernetes Fundamentals ☸️

> Learn Kubernetes (K8s) — the industry standard for container orchestration.

---

## 📚 Table of Contents

1. [What is Kubernetes?](#what-is-kubernetes)
2. [Core Concepts](#core-concepts)
3. [Architecture](#architecture)
4. [Key Resources](#key-resources)
5. [kubectl Commands](#kubectl-commands)
6. [YAML Configuration](#yaml-configuration)
7. [Common Patterns](#common-patterns)

---

## What is Kubernetes?

### The Problem K8s Solves

Docker runs containers. But in production, you need:
- **Scale**: Run 100s of containers
- **Self-healing**: Restart failed containers
- **Load balancing**: Distribute traffic
- **Updates**: Zero-downtime deployments

Kubernetes = **Container Orchestrator** (manages many containers)

### Docker vs Kubernetes

| Docker | Kubernetes |
|--------|------------|
| Runs single containers | Manages clusters of containers |
| `docker run` | Declarative config files |
| Manual scaling | Auto-scaling |
| Single machine | Multiple machines (cluster) |

---

## Core Concepts

### Key Terms

| Term | What it is | Analogy |
|------|------------|---------|
| **Cluster** | A set of machines running K8s | A fleet of ships |
| **Node** | A single machine in the cluster | One ship |
| **Pod** | Smallest deployable unit (1+ containers) | A shipping container |
| **Deployment** | Manages replica Pods | A shipping manifest |
| **Service** | Exposes Pods to network | A dock/port |
| **Namespace** | Logical isolation | Different warehouses |

### The Hierarchy

```
Cluster
└── Nodes (machines)
    └── Pods (containers)
        └── Containers
```

---

## Architecture

### Master Node (Control Plane)

Manages the cluster:
- **API Server** — Entry point for commands
- **Scheduler** — Decides which node runs what
- **Controller Manager** — Ensures desired state
- **etcd** — Database storing cluster state

### Worker Nodes

Run your applications:
- **Kubelet** — Agent that runs Pods
- **Kube-proxy** — Network routing
- **Container Runtime** — Docker or containerd

```
┌─────────────────────────────────────────────────────────┐
│                    CONTROL PLANE                        │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │
│  │API Server│ │Scheduler │ │Controller│ │  etcd    │   │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │
└─────────────────────────────────────────────────────────┘
                           │
          ┌────────────────┼────────────────┐
          ▼                ▼                ▼
    ┌──────────┐     ┌──────────┐     ┌──────────┐
    │  Node 1  │     │  Node 2  │     │  Node 3  │
    │ ┌──────┐ │     │ ┌──────┐ │     │ ┌──────┐ │
    │ │ Pod  │ │     │ │ Pod  │ │     │ │ Pod  │ │
    │ └──────┘ │     │ │ Pod  │ │     │ └──────┘ │
    │ ┌──────┐ │     │ └──────┘ │     │ ┌──────┐ │
    │ │ Pod  │ │     │          │     │ │ Pod  │ │
    │ └──────┘ │     │          │     │ └──────┘ │
    └──────────┘     └──────────┘     └──────────┘
```

---

## Key Resources

### 1. Pod

The smallest unit. Usually runs one container.

```yaml
apiVersion: v1
kind: Pod
metadata:
  name: my-pod
spec:
  containers:
    - name: nginx
      image: nginx:latest
      ports:
        - containerPort: 80
```

### 2. Deployment

Manages Pods (scaling, updates, rollbacks).

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: my-app
spec:
  replicas: 3                    # Run 3 copies
  selector:
    matchLabels:
      app: my-app
  template:                      # Pod template
    metadata:
      labels:
        app: my-app
    spec:
      containers:
        - name: my-app
          image: my-app:1.0
          ports:
            - containerPort: 3000
```

### 3. Service

Exposes Pods to the network.

```yaml
apiVersion: v1
kind: Service
metadata:
  name: my-app-service
spec:
  selector:
    app: my-app                  # Target Pods with this label
  ports:
    - port: 80                   # Service port
      targetPort: 3000           # Container port
  type: LoadBalancer             # Expose externally
```

**Service Types:**
| Type | Description |
|------|-------------|
| `ClusterIP` | Internal only (default) |
| `NodePort` | Expose on each node's IP |
| `LoadBalancer` | External load balancer (cloud) |

### 4. ConfigMap

Store configuration separately from code.

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: app-config
data:
  API_URL: "https://api.example.com"
  LOG_LEVEL: "info"
```

### 5. Secret

Store sensitive data (passwords, keys).

```yaml
apiVersion: v1
kind: Secret
metadata:
  name: app-secrets
type: Opaque
data:
  DB_PASSWORD: cGFzc3dvcmQxMjM=    # base64 encoded
```

### 6. Ingress

Route external HTTP traffic to services.

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: my-ingress
spec:
  rules:
    - host: myapp.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: my-app-service
                port:
                  number: 80
```

---

## kubectl Commands

### 🟢 Basic Commands

```bash
# View cluster info
kubectl cluster-info

# Get resources
kubectl get pods
kubectl get deployments
kubectl get services
kubectl get all

# Get detailed info
kubectl describe pod my-pod

# View logs
kubectl logs my-pod
kubectl logs -f my-pod      # Follow logs

# Execute command in Pod
kubectl exec -it my-pod -- bash
```

### 🟡 Working with Resources

```bash
# Apply configuration (create or update)
kubectl apply -f deployment.yaml

# Delete resource
kubectl delete -f deployment.yaml
kubectl delete pod my-pod

# Scale deployment
kubectl scale deployment my-app --replicas=5

# View rollout status
kubectl rollout status deployment/my-app

# Rollback
kubectl rollout undo deployment/my-app
```

### 🔴 Debugging

```bash
# Get events
kubectl get events

# Describe (shows events and status)
kubectl describe pod my-pod

# Port forward (access pod directly)
kubectl port-forward my-pod 8080:80

# View resource usage
kubectl top pods
kubectl top nodes
```

---

## YAML Configuration

### Common Structure

```yaml
apiVersion: v1          # API version
kind: Pod               # Resource type
metadata:               # Metadata
  name: my-pod
  labels:
    app: my-app
spec:                   # Specification
  containers:
    - name: container
      image: nginx
```

### Environment Variables

```yaml
spec:
  containers:
    - name: my-app
      image: my-app:1.0
      env:
        # Direct value
        - name: API_URL
          value: "https://api.example.com"
        # From ConfigMap
        - name: LOG_LEVEL
          valueFrom:
            configMapKeyRef:
              name: app-config
              key: LOG_LEVEL
        # From Secret
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: app-secrets
              key: DB_PASSWORD
```

### Resource Limits

```yaml
spec:
  containers:
    - name: my-app
      resources:
        requests:           # Minimum guaranteed
          memory: "128Mi"
          cpu: "250m"
        limits:             # Maximum allowed
          memory: "256Mi"
          cpu: "500m"
```

---

## Common Patterns

### 1. Deploy an Application

```bash
# Create deployment
kubectl create deployment nginx --image=nginx

# Expose it
kubectl expose deployment nginx --port=80 --type=LoadBalancer

# Scale it
kubectl scale deployment nginx --replicas=3
```

### 2. Rolling Update (Zero Downtime)

```bash
# Update image
kubectl set image deployment/my-app my-app=my-app:2.0

# Watch rollout
kubectl rollout status deployment/my-app

# Rollback if broken
kubectl rollout undo deployment/my-app
```

### 3. Blue-Green Deployment

Run two versions, switch traffic instantly:
1. Deploy v2 with different label
2. Update Service selector to point to v2
3. Delete v1 when confident

---

## 🎯 Quick Reference Card

| Command | What it does |
|---------|--------------|
| `kubectl get pods` | List pods |
| `kubectl get all` | List everything |
| `kubectl apply -f file.yaml` | Create/update from file |
| `kubectl delete -f file.yaml` | Delete resource |
| `kubectl describe pod name` | Detailed info |
| `kubectl logs pod-name` | View logs |
| `kubectl exec -it pod -- bash` | Enter pod |
| `kubectl scale deploy name --replicas=N` | Scale |
| `kubectl rollout undo deploy/name` | Rollback |
| `kubectl port-forward pod 8080:80` | Local access |

---

## 🆚 When to Use What

| Scenario | Tool |
|----------|------|
| Single machine, simple app | Docker |
| Single machine, multiple containers | Docker Compose |
| Production, multiple machines, high availability | Kubernetes |

---

**Next:** Take the [Kubernetes Quiz](./KUBERNETES-QUIZ.md) to test your knowledge!

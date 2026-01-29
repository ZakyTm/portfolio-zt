# Kubernetes Quiz 🎯

> Test your Kubernetes knowledge! Answers are at the bottom.

---

## 🟢 Level 1: Basics

### Q1. What is Kubernetes primarily used for?
- A) Writing code
- B) Orchestrating and managing containers at scale
- C) Building Docker images
- D) Version control

---

### Q2. What is a Pod in Kubernetes?
- A) A physical server
- B) The smallest deployable unit containing one or more containers
- C) A network router
- D) A storage volume

---

### Q3. What is the relationship between Docker and Kubernetes?
- A) They are the same thing
- B) Kubernetes replaces Docker
- C) Kubernetes orchestrates containers; Docker (or similar) runs them
- D) Docker orchestrates Kubernetes

---

### Q4. What does `kubectl get pods` show?
- A) All containers in Docker
- B) All running Pods in the current namespace
- C) All nodes in the cluster
- D) All images available

---

### Q5. What is a Kubernetes cluster?
- A) A single container
- B) A group of machines (nodes) running Kubernetes
- C) A Docker image
- D) A configuration file

---

## 🟡 Level 2: Resources

### Q6. What is a Deployment in Kubernetes?
- A) A single Pod
- B) A resource that manages Pods, including scaling and updates
- C) A network configuration
- D) A storage type

---

### Q7. What is a Service used for?
- A) To store data
- B) To expose Pods to network traffic
- C) To build images
- D) To schedule Pods

---

### Q8. What Service type exposes an application externally with a cloud load balancer?
- A) ClusterIP
- B) NodePort
- C) LoadBalancer
- D) ExternalName

---

### Q9. What is a ConfigMap used for?
- A) Storing container images
- B) Storing non-sensitive configuration data
- C) Storing Pods
- D) Managing network routing

---

### Q10. How should you store sensitive data like passwords in Kubernetes?
- A) In environment variables directly
- B) In ConfigMaps
- C) In Secrets
- D) In the Dockerfile

---

## 🔴 Level 3: Advanced

### Q11. What command applies a configuration file to create/update resources?
- A) `kubectl create -f file.yaml`
- B) `kubectl apply -f file.yaml`
- C) `kubectl run -f file.yaml`
- D) `kubectl start -f file.yaml`

---

### Q12. What is an Ingress used for?
- A) Storing data
- B) Managing HTTP routing from outside the cluster to Services
- C) Running containers
- D) Scheduling Pods

---

### Q13. What command would you use to scale a Deployment to 5 replicas?
- A) `kubectl replicas deployment/app 5`
- B) `kubectl scale deployment/app --replicas=5`
- C) `kubectl update deployment/app --count=5`
- D) `kubectl set replicas deployment/app 5`

---

### Q14. How do you perform a rollback after a bad update?
- A) `kubectl restart deployment/app`
- B) `kubectl rollout undo deployment/app`
- C) `kubectl revert deployment/app`
- D) `kubectl delete deployment/app`

---

### Q15. What is the purpose of `kubectl describe pod my-pod`?
- A) Delete the pod
- B) Show detailed info including events and status
- C) Update the pod
- D) Scale the pod

---

---

## ✅ Answers

| Q | Answer | Explanation |
|---|--------|-------------|
| 1 | **B** | K8s manages containers across multiple machines |
| 2 | **B** | Pod is the smallest unit, contains 1+ containers |
| 3 | **C** | K8s orchestrates; Docker (or containerd) runs containers |
| 4 | **B** | `kubectl get pods` lists Pods in current namespace |
| 5 | **B** | Cluster = group of nodes running K8s |
| 6 | **B** | Deployment manages Pods (scaling, rolling updates) |
| 7 | **B** | Service exposes Pods to network |
| 8 | **C** | LoadBalancer creates external cloud LB |
| 9 | **B** | ConfigMap stores non-sensitive config |
| 10 | **C** | Secrets store sensitive data (base64 encoded) |
| 11 | **B** | `kubectl apply -f` creates or updates |
| 12 | **B** | Ingress manages external HTTP routing |
| 13 | **B** | `kubectl scale` with `--replicas` |
| 14 | **B** | `rollout undo` reverts to previous version |
| 15 | **B** | `describe` shows detailed info and events |

---

## 📊 Score Yourself

| Score | Level |
|-------|-------|
| 13-15 | 🏆 K8s Expert |
| 10-12 | 🥈 Cluster Commander |
| 7-9 | 🥉 Pod Pilot |
| < 7 | 📚 Review the fundamentals |

---

## 🔄 Spaced Repetition Schedule

Review this quiz:
- [ ] Day 1 (today)
- [ ] Day 3
- [ ] Day 7
- [ ] Day 14
- [ ] Day 30

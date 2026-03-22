#!/usr/bin/env bash
# Exemplo de user-data ou script manual na EC2 (Amazon Linux 2023).
# Substitua REGISTRY/IMAGE/TAG pelos valores do seu ECR ou Docker Hub privado.
set -euo pipefail

sudo dnf update -y
sudo dnf install -y docker
sudo systemctl enable --now docker
sudo usermod -aG docker ec2-user || true

# Login ECR (exemplo — requer IAM role na instância com ecr:GetAuthorizationToken)
# aws ecr get-login-password --region us-east-1 | sudo docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com

# sudo docker pull <account>.dkr.ecr.us-east-1.amazonaws.com/calculadora-api:latest
# sudo docker run -d --name calculadora --restart unless-stopped -p 80:3000 <image>:latest

echo "Instale a imagem (ECR ou artefato) e execute docker run mapeando 80:3000."

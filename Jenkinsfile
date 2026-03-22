// Opcional (servidor Jenkins). Alternativa mais simples: GitHub Actions (.github/workflows/ci.yml) ou GitLab (.gitlab-ci.yml).

pipeline {
  agent any

  environment {
    IMAGE_NAME = 'calculadora-api'
    IMAGE_TAG = "${env.BUILD_NUMBER}"
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Instalar dependências') {
      steps {
        sh 'npm ci'
      }
    }

    stage('Auditoria de dependências (SCA)') {
      steps {
        sh 'npm audit --audit-level=high'
      }
    }

    stage('Lint') {
      steps {
        sh 'npm run lint'
      }
    }

    stage('Testes') {
      steps {
        sh 'npm test'
      }
    }

    // Opcional: instalar Trivy no agente Jenkins e descomentar
    // stage('Scan de imagem (container)') {
    //   steps {
    //     sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} .'
    //     sh 'trivy image --severity HIGH,CRITICAL --exit-code 1 ${IMAGE_NAME}:${IMAGE_TAG}'
    //   }
    // }

    stage('Build imagem Docker') {
      steps {
        sh 'docker build -t ${IMAGE_NAME}:${IMAGE_TAG} -t ${IMAGE_NAME}:latest .'
      }
    }

    // Deploy na EC2: use credenciais SSH no Jenkins + rsync ou docker save/load,
    // ou push para Amazon ECR e pull na instância (recomendado em produção).
    stage('Deploy EC2 (exemplo)') {
      when {
        expression { return false }
      }
      steps {
        echo 'Ative este stage e configure SSH/ECR conforme scripts/deploy/README na pasta scripts/'
      }
    }
  }

  post {
    failure {
      echo 'Pipeline falhou — revisar logs de teste, lint ou npm audit.'
    }
  }
}

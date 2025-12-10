pipeline {
    agent any

    environment {
        BACKEND_DIR = "backend"
        FRONTEND_DIR = "frontend-admin"

        BACKEND_IMAGE = "playschool-backend"
        FRONTEND_IMAGE = "playschool-frontend-admin"

        DOCKER_USER = credentials('dockerhub-username')
        DOCKER_PASS = credentials('dockerhub-password')

        REGISTRY = "docker.io"
        REGISTRY_NAMESPACE = "your-dockerhub-username"
    }

    stages {
        stage('Checkout Code') {
            steps {
                checkout scm
            }
        }

        stage('Backend — Install') {
            steps {
                dir("${BACKEND_DIR}") {
                    sh 'npm install'
                }
            }
        }

        stage('Backend — Prisma Generate & Build') {
            steps {
                dir("${BACKEND_DIR}") {
                    sh 'npx prisma generate'
                    sh 'npm run build'
                }
            }
        }

        stage('Frontend — Install & Build') {
            steps {
                dir("${FRONTEND_DIR}") {
                    sh 'npm install'
                    sh 'npm run build'
                }
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t ${BACKEND_IMAGE}:latest ${BACKEND_DIR}'
                sh 'docker build -t ${FRONTEND_IMAGE}:latest ${FRONTEND_DIR}'
            }
        }

        stage('Docker Login & Push') {
            steps {
                sh 'echo "${DOCKER_PASS}" | docker login -u "${DOCKER_USER}" --password-stdin'
                sh 'docker tag ${BACKEND_IMAGE}:latest ${REGISTRY}/${REGISTRY_NAMESPACE}/${BACKEND_IMAGE}:latest'
                sh 'docker tag ${FRONTEND_IMAGE}:latest ${REGISTRY}/${REGISTRY_NAMESPACE}/${FRONTEND_IMAGE}:latest'
                sh 'docker push ${REGISTRY}/${REGISTRY_NAMESPACE}/${BACKEND_IMAGE}:latest'
                sh 'docker push ${REGISTRY}/${REGISTRY_NAMESPACE}/${FRONTEND_IMAGE}:latest'
            }
        }

        stage('Deploy to EC2') {
            steps {
                script {
                    withCredentials([sshUserPrivateKey(credentialsId: 'ec2-ssh-key', keyFileVariable: 'SSH_KEY')]) {
                        sh 'ssh -o StrictHostKeyChecking=no -i ${SSH_KEY} ubuntu@YOUR_EC2_PUBLIC_IP "cd /home/ubuntu/playschool-app && docker compose pull && docker compose down && docker compose up -d"'
                    }
                }
            }
        }
    }

    post {
        success { echo "Pipeline completed successfully" }
        failure { echo "Pipeline failed" }
    }
}

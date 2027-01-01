
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Source Security Scan') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat '''
                        if not exist reports mkdir reports

                        trivy fs ^
                          --scanners vuln,secret,misconfig ^
                          --severity HIGH,CRITICAL ^
                          --exit-code 1 ^
                          --format json ^
                          --output reports/source-scan.json .
                    '''
                }
            }
        }

        stage('Build') {
            steps {
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                bat 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                bat 'docker build -t jenkins-demo:%BUILD_NUMBER% .'
            }
        }

        stage('Docker Image Security Scan') {
            steps {
                catchError(buildResult: 'FAILURE', stageResult: 'FAILURE') {
                    bat '''
                        trivy image ^
                          --scanners vuln,secret ^
                          --severity HIGH,CRITICAL ^
                          --exit-code 1 ^
                          --format json ^
                          --output reports/image-scan.json ^
                          jenkins-demo:%BUILD_NUMBER%
                    '''
                }
            }
        }

        stage('Deploy') {
            when {
                expression {
                    currentBuild.currentResult == 'SUCCESS'
                }
            }
            steps {
                withCredentials([
                    string(
                        credentialsId: 'APP_API_KEY',
                        variable: 'APP_API_KEY'
                    )
                ]) {
                    bat '''
                        docker stop jenkins-demo 2>NUL
                        docker rm jenkins-demo 2>NUL

                        docker run -d ^
                          --name jenkins-demo ^
                          -p 3000:3000 ^
                          -e APP_API_KEY ^
                          jenkins-demo:%BUILD_NUMBER%
                    '''
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts(
                artifacts: 'reports/*.json',
                allowEmptyArchive: true,
                fingerprint: true
            )
        }
    }
}

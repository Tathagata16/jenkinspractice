pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Checking out source code...'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node dependencies...'
                bat 'npm install'
            }
        }

        stage('Build') {
            steps {
                echo 'Building application...'
                bat 'npm run build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests...'
                bat 'npm test'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'

                powershell '''
                    $deployDir = "C:\\jenkins-deploy\\demo-app"

                    New-Item -ItemType Directory `
                        -Force -Path $deployDir | Out-Null

                    # Stop the old application process
                    $connections = Get-NetTCPConnection `
                        -LocalPort 3000 `
                        -State Listen `
                        -ErrorAction SilentlyContinue

                    if ($connections) {
                        $connections.OwningProcess |
                            Sort-Object -Unique |
                            ForEach-Object {
                                Stop-Process -Id $_ -Force
                            }
                    }

                    # Copy the new application
                    Copy-Item "dist" `
                        "$deployDir\\dist" `
                        -Recurse -Force

                    Copy-Item "server.js" `
                        "$deployDir\\server.js" `
                        -Force

                    # Start the deployed application
                    Start-Process -FilePath "node" `
                        -ArgumentList "server.js" `
                        -WorkingDirectory $deployDir `
                        -WindowStyle Hidden

                    Start-Sleep -Seconds 3

                    # Verify deployment
                    $response = Invoke-WebRequest `
                        -Uri "http://localhost:3000" `
                        -UseBasicParsing

                    if ($response.StatusCode -ne 200) {
                        throw "Deployment verification failed"
                    }

                    Write-Output "Deployment successful!"
                '''
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline completed successfully!'
        }

        failure {
            echo 'CI/CD Pipeline failed!'
        }
    }
}

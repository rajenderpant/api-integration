#!/bin/bash

# Start Backend Script
echo "Starting Java Spring Boot Backend..."

# Check if Java is installed
if ! command -v java &> /dev/null; then
    echo "Java is not installed. Please install Java 17 or higher."
    exit 1
fi

# Check if Maven is installed
if ! command -v mvn &> /dev/null; then
    echo "Maven is not installed. Please install Maven 3.6 or higher."
    exit 1
fi

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Navigate to backend directory (relative to script location)
cd "$SCRIPT_DIR/backend"

# Verify we're in the right directory
if [ ! -f "pom.xml" ]; then
    echo "Error: pom.xml not found in backend directory!"
    echo "Current directory: $(pwd)"
    exit 1
fi

echo "Working directory: $(pwd)"

# Clean and install dependencies
echo "Installing dependencies..."
mvn clean install -DskipTests

# Start the application
echo "Starting Spring Boot application..."
mvn spring-boot:run


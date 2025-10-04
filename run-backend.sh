#!/bin/bash

# Convenient wrapper script to run backend Maven commands from anywhere
# Usage: ./run-backend.sh [maven-command]
# Examples: 
#   ./run-backend.sh spring-boot:run
#   ./run-backend.sh clean compile
#   ./run-backend.sh package

# Get the directory where this script is located
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$SCRIPT_DIR/backend"

# Check if backend directory exists
if [ ! -d "$BACKEND_DIR" ]; then
    echo "Error: Backend directory not found at $BACKEND_DIR"
    exit 1
fi

# Check if pom.xml exists
if [ ! -f "$BACKEND_DIR/pom.xml" ]; then
    echo "Error: pom.xml not found in $BACKEND_DIR"
    exit 1
fi

# Navigate to backend directory
cd "$BACKEND_DIR"

echo "Running Maven command in: $(pwd)"

# If no arguments provided, default to spring-boot:run
if [ $# -eq 0 ]; then
    echo "No command provided. Running 'mvn spring-boot:run'"
    mvn spring-boot:run
else
    echo "Running: mvn $*"
    mvn "$@"
fi

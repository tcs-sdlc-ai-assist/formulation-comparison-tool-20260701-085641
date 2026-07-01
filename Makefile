# Makefile for Formulation Comparison Tool

# Docker Compose commands
up:
	docker-compose up --build -d

down:
	docker-compose down

logs:
	docker-compose logs -f

clean:
	docker-compose down -v --remove-orphans
	docker system prune -f

# Build the production image
build:
	docker-compose build

# Run tests inside the container (assumes test script is defined in package.json)
test:
	docker-compose run --rm app yarn test

# Run lint inside the container (assumes lint script is defined in package.json)
lint:
	docker-compose run --rm app yarn lint

# Run Storybook inside the container (assumes storybook script is defined)
storybook:
	docker-compose run --rm -p 6006:6006 app yarn storybook

# Show help
help:
	@echo "Available commands:"
	@echo "  up         Start the app in Docker (build if needed)"
	@echo "  down       Stop the app and remove containers"
	@echo "  logs       Tail logs from the app container"
	@echo "  clean      Remove containers, volumes, and unused images"
	@echo "  build      Build the Docker image"
	@echo "  test       Run tests inside the container"
	@echo "  lint       Run linter inside the container"
	@echo "  storybook  Run Storybook inside the container"
	@echo "  help       Show this help message"
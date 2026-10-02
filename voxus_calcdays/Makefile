APP_NAME := voxus_calcdays
CONTAINER_NAME := myapp

build:
	docker build -t $(APP_NAME) .

run:
	docker run -it --rm --name $(CONTAINER_NAME) $(APP_NAME) python main.py

test:
	docker run -it --rm --name $(CONTAINER_NAME) $(APP_NAME) python test.py
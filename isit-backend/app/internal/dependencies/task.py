from fastapi.params import Depends
from typing import Annotated

from internal.repositories.task import TaskRepository
from internal.services.task import TaskService

TaskRepositoryDependency = Annotated[TaskRepository, Depends(TaskRepository)]


def task_service_dep(repo: TaskRepositoryDependency):
    return TaskService(repo=repo)



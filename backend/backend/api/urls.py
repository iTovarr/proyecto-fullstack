from django.urls import path
from .views import estudiantes

urlpatterns = [
    path('estudiantes/', estudiantes),
]

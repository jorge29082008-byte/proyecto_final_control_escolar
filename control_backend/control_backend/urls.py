from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from escolar.views import AlumnoViewSet, MateriaViewSet, CalificacionViewSet

router = DefaultRouter()
router.register(r'alumnos', AlumnoViewSet)
router.register(r'materias', MateriaViewSet)
router.register(r'calificaciones', CalificacionViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
]
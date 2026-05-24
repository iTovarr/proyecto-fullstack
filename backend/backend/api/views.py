from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Estudiante
from .serializers import EstudianteSerializer

@api_view(['GET'])
def estudiantes(request):
    datos = Estudiante.objects.all()
    serializer = EstudianteSerializer(datos, many=True)
    return Response(serializer.data)

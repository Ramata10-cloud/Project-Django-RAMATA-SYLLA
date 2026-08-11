from django.shortcuts import render
from gestion.models import Filiere, Classe, Cours

def dashboard(request):
    context = {
        'nb_filieres': Filiere.objects.count(),
        'nb_classes': Classe.objects.count(),
        'nb_cours': Cours.objects.count(),
    }
    return render(request, 'gestion/dashboard.html', context)

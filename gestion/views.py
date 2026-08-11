from django.shortcuts import render, redirect, get_object_or_404
from django.http import JsonResponse
from .models import Filiere, Classe, Cours
from .forms import FiliereForm, ClasseForm, CoursForm

# API simple
def api_home(request):
    data = {"message": "Bienvenue sur l'API"}
    return JsonResponse(data)

# — Accueil ou index (tableau de bord simplifié)
def index(request):
    context = {
        'nb_filieres': Filiere.objects.count(),
        'nb_classes': Classe.objects.count(),
        'nb_cours': Cours.objects.count(),
    }
    return render(request, 'gestion/index.html', context)

# — Dashboard (page tableau de bord plus détaillée)
def dashboard(request):
    context = {
        'nb_filieres': Filiere.objects.count(),
        'nb_classes': Classe.objects.count(),
        'nb_cours': Cours.objects.count(),
    }
    return render(request, 'gestion/dashboard.html', context)

# — Filière
def filiere_list(request):
    filieres = Filiere.objects.all()
    return render(request, 'gestion/filiere_list.html', {'filieres': filieres})

def filiere_create(request):
    form = FiliereForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect('filiere_list')
    return render(request, 'gestion/filiere_form.html', {'form': form})

# — Classe
def classe_list(request):
    classes = Classe.objects.select_related('filiere').all()
    return render(request, 'gestion/classe_list.html', {'classes': classes})

def classe_create(request):
    form = ClasseForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect('classe_list')
    return render(request, 'gestion/classe_form.html', {'form': form})

# — Cours
def cours_list(request):
    cours_qs = Cours.objects.select_related('classe__filiere').all()
    return render(request, 'gestion/cours_list.html', {'cours_list': cours_qs})

def cours_create(request):
    form = CoursForm(request.POST or None)
    if form.is_valid():
        form.save()
        return redirect('cours_list')
    return render(request, 'gestion/cours_form.html', {'form': form})

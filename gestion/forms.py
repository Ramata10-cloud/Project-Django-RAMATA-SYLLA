from django import forms
from .models import Filiere, Classe, Cours

class FiliereForm(forms.ModelForm):
    class Meta:
        model = Filiere
        fields = ['nom']

class ClasseForm(forms.ModelForm):
    class Meta:
        model = Classe
        fields = ['nom', 'filiere']

class CoursForm(forms.ModelForm):
    class Meta:
        model = Cours
        fields = ['titre', 'classe', 'date_heure']


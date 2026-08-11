from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='gestion_index'),  # <== OBLIGATOIRE pour /gestion/
    path('dashboard/', views.dashboard, name='dashboard'),
    path('filieres/', views.filiere_list, name='filiere_list'),
    path('filieres/add/', views.filiere_create, name='filiere_create'),
    path('classes/', views.classe_list, name='classe_list'),
    path('classes/add/', views.classe_create, name='classe_create'),
    path('cours/', views.cours_list, name='cours_list'),
    path('cours/add/', views.cours_create, name='cours_create'),
]

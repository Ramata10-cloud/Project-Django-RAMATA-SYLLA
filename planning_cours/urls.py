from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView
from django.contrib.auth import views as auth_views  # <-- Important !

urlpatterns = [
    path('admin/', admin.site.urls),
    path('gestion/', include('gestion.urls')),
    path('', TemplateView.as_view(template_name='accueil.html'), name='accueil'),

    path('login/', auth_views.LoginView.as_view(template_name='login.html'), name='login'),
]

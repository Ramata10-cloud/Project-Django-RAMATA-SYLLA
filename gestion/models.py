from django.db import models

class Filiere(models.Model):
    nom = models.CharField(max_length=100, unique=True)
    code = models.CharField(max_length=10, unique=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.nom

class Classe(models.Model):
    nom = models.CharField(max_length=100)
    filiere = models.ForeignKey(Filiere, on_delete=models.CASCADE)

    def __str__(self):
        return self.nom

class Cours(models.Model):
    titre = models.CharField(max_length=200)
    classe = models.ForeignKey(Classe, on_delete=models.CASCADE)
    date_heure = models.DateTimeField()

    def __str__(self):
        return self.titre

from django.shortcuts import render
from rest_framework import viewsets
from .models import Product
from .serializers import ProductSerializer
from .seed_data import seed_data
from django.http import JsonResponse
from django.db.models import Count


class ProductViewset(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by("-id")
    serializer_class = ProductSerializer

def import_data(request):
    for data in seed_data:
        product = Product(
            name = data['name'],
            description = data['description'],
            category = data['category'],
            quantity = data['quantity'],
            price = data['price'],
        )

        product.save()

    message = {
        "message": "Seed Data imported Successfully"
    }

    return JsonResponse(message)


def chart_data(request):
        data = Product.objects.values('category').annotate(count=Count('category')).order_by('category')
        labels = [item['category'] for item in data]
        counts = [item['count'] for item in data]

        chart_data = {
            'labels': labels,
            'datasets': [{
                'label': 'Number of Products by Category',
                'data': counts,
                'backgroundColor': 'rgba(75, 192, 192, 0.4)',
                'borderColor': 'rgba(75, 192, 192, 1)',
                'borderWidth': 1,
            }]
        }
        return JsonResponse(chart_data)
    
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import generics, filters
from .models import Product, ChatMessage  # Added ChatMessage import
from .serializers import ProductSerializer

# --- Project 2: AI Form ---
@api_view(['POST'])
def save_form_data(request): # Removed 'self'
    data = request.data
    print(f"Received from AI Form: {data}")
    return Response({"message": "Data saved successfully!"}, status=200)

# --- Project 3: Optimized Search ---
class ProductSearchView(generics.ListAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'description']

# --- Project 4: AI Chat Module ---
@api_view(['POST'])
def ai_chat(request):
    user_text = request.data.get('message')
    
    if not user_text:
        return Response({"error": "No message provided"}, status=400)

    ai_text = f"AI Response to: {user_text}" 
    
    # This will now work because ChatMessage is imported
    ChatMessage.objects.create(user_message=user_text, ai_response=ai_text)
    
    return Response({"response": ai_text})

@api_view(['GET'])
def get_chat_history(request):
    history = ChatMessage.objects.all().order_by('-timestamp')[:10]
    data = [{"user": c.user_message, "ai": c.ai_response} for c in reversed(history)]
    return Response(data)

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from google import genai
from dotenv import load_dotenv as read_env
import os
import json

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

read_env(BASE_DIR / ".env")

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

@csrf_exempt
def home(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)
            message = data.get('message')
            history = data.get('history', [])
            
            
            response = client.models.generate_content(
                model="gemini-3.5-flash-lite",
                 contents=(
    "\n".join(
        f"{'User' if item['role'] == 'user' else 'Assistant'}: {item['text']}"
        for item in history
    )
    + f"\nUser: {message}\nAssistant:"
),
                 
             )

            return JsonResponse({
                'reply': response.text
            })

        except Exception as error:
            print("GEMINI ERROR:", error)
            return JsonResponse({
                'reply': "Something went wrong. Please try again."
            }, status=500)

    return JsonResponse({
        'message': 'Chatspace AI is ready!'
    })
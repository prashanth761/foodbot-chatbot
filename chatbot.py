import os
from dotenv import load_dotenv

load_dotenv()

def generate_response(user_input):
    # Mock responses for demonstration - replace with real API when billing is enabled
    mock_responses = {
        "hi": "Hello! How can I assist you today?",
        "hello": "Hi there! What can I help you with?",
        "heloo": "Hi there! What can I help you with?",  # Handle common typos
        "how are you": "I'm doing well, thank you! How about you?",
        "what is your name": "I'm your AI assistant chatbot.",
        "bye": "Goodbye! Have a great day!",
        "thank you": "You're welcome!",
        
    }
    
    # Check for exact matches (case insensitive)
    user_lower = user_input.lower().strip()
    for key, response in mock_responses.items():
        if key in user_lower:
            return response
    
    # Default response
    return f"I understand you said: '{user_input}'. This is a mock response for testing. To use real AI, enable billing on Google Cloud or OpenAI."

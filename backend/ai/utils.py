import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")

def generate_email(company, product):
    prompt = f"""
    Write a professional business email.

    Company: {company}
    Product: {product}

    Generate:
    1. Subject
    2. Professional Email
    """

    response = model.generate_content(prompt)
    return response.text
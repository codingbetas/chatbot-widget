from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app) # Allows React to talk to Flask

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    msg = data.get("message", "").lower()

    # Improved conversational flow
    if "hello" in msg or "hi" in msg:
        reply = "Hello! I'm here to help you learn more about the AmplifyEase internship. What would you like to know?"
    elif "great" in msg or "awesome" in msg:
        reply = "I'm glad to hear that! Do you have any specific questions about our pricing or contact info?"
    elif "pricing" in msg:
        reply = "Our 2-month internship is a paid position! Compensation details are discussed during the technical interview."
    elif "internship" in msg:
        reply = "It's a two-month software development internship with a chance for performance-based extension!"
    elif "contact" in msg:
        reply = "You can contact our team at vijaya@amplifyease.com."
    else:
        reply = "I'm still learning, but I can help you with Pricing, Internship Info, or Contact details!"

    return jsonify({"reply": reply})
if __name__ == "__main__":
    app.run(debug=True, port=5000)
# filepath: c:\Development\stamply\backend.py
from flask import Flask, jsonify, send_file
from flask_cors import CORS
import qrcode
import io

app = Flask(__name__)
CORS(app)

# Example mock data (copy from src/data/mock.ts)
MOCK_USER = { "username": "Andrei" }
MOCK_OFFERS = [
    { "id": "o1", "title": "10% off next coffee", "subtitle": "Until Sep 30", "image": "https://picsum.photos/200/120?1" },
    { "id": "o2", "title": "Double stamps Tuesday", "subtitle": "This week only", "image": "https://picsum.photos/200/120?2" },
    { "id": "o3", "title": "Free pastry", "subtitle": "When you buy 3", "image": "https://picsum.photos/200/120?3" },
]
MOCK_CARDS = [
    { 'id': 'c1', 'brand': 'Coffee Club', 'progress': 72, 'target': 100, 'stamps': 7, 'totalStamps': 10 },
    { 'id': 'c2', 'brand': 'Bakery Bonus', 'progress': 92, 'target': 100, 'stamps': 11, 'totalStamps': 12 },
    { 'id': 'c3', 'brand': 'Sushi Rewards', 'progress': 45, 'target': 100, 'stamps': 4, 'totalStamps': 9 },
    { 'id': 'c4', 'brand': 'Pizza', 'progress': 98, 'target': 100, 'stamps': 9, 'totalStamps': 9 },
]


@app.route('/user')
def user():
    return jsonify(MOCK_USER)

@app.route('/user/qr')
def user_qr():
    # Generate QR code for the username
    img = qrcode.make(MOCK_USER["username"])
    buf = io.BytesIO()
    img.save(buf, format='PNG')
    buf.seek(0)
    return send_file(buf, mimetype='image/png')


@app.route('/offers')
def offers():
    return jsonify(MOCK_OFFERS)

@app.route('/cards')
def cards():
    return jsonify(MOCK_CARDS)

if __name__ == '__main__':
    app.run(port=4000)
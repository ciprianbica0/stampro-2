from flask import Flask, jsonify, request, send_file
from flask_cors import CORS
import qrcode
import io

app = Flask(__name__)
CORS(app)

MOCK_USER = {"username": "Andrei", "type": "customer"}
MOCK_CAFE = {"username": "Loiber", "type": "cafe"}
MOCK_OFFERS = [
    {"id": "o1", "title": "10% off next coffee", "stamps": 5,
        "image": "https://picsum.photos/200/120?1"},
    {"id": "o2", "title": "Double stamps Tuesday", "stamps": 3,
        "image": "https://picsum.photos/200/120?2"},
    {"id": "o3", "title": "Free pastry", "stamps": 7,
        "image": "https://picsum.photos/200/120?3"},
]
MOCK_CARDS = [
    {'id': 'c1', 'brand': 'Coffee Club', 'progress': 72,
        'target': 100, 'stamps': 7, 'totalStamps': 10},
    {'id': 'c2', 'brand': 'Bakery Bonus', 'progress': 92,
        'target': 100, 'stamps': 11, 'totalStamps': 12},
    {'id': 'c3', 'brand': 'Sushi Rewards', 'progress': 45,
        'target': 100, 'stamps': 4, 'totalStamps': 9},
    {'id': 'c4', 'brand': 'Pizza', 'progress': 98,
        'target': 100, 'stamps': 9, 'totalStamps': 9},
]


@app.route('/user')
def user():
    return jsonify(MOCK_USER)


@app.route('/user/qr')
def user_qr():
    img = qrcode.make(MOCK_USER["username"])
    buf = io.BytesIO()
    img.save(buf)
    buf.seek(0)
    return send_file(buf, mimetype='image/png')


@app.route('/offers', methods=['GET', 'POST'])
def offers():
    if request.method == 'POST':
        data = request.get_json()
        new_offer = {
            "id": f"o{len(MOCK_OFFERS)+1}",
            "title": data.get("title", "Untitled"),
            "stamps": data.get("stamps", 1),
            "image": f"https://picsum.photos/200/120?random={len(MOCK_OFFERS)+1}"
        }
        MOCK_OFFERS.insert(0, new_offer)  # Add to top
        return jsonify(new_offer), 201
    return jsonify(MOCK_OFFERS)


@app.route('/cards')
def cards():
    return jsonify(MOCK_CARDS)


@app.route('/cafe')
def cafe():
    return jsonify(MOCK_CAFE)


if __name__ == '__main__':
    app.run(port=4000)

"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS
from sqlalchemy import select
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash


api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200

@api.route('/users', methods=['GET'])
def get_users():
    users = User.query.all()
    users_serialized = [user.serialize() for user in users]
    return jsonify(users_serialized), 200

@api.route('/users/<int:user_id>', methods=['GET'])
def get_user(user_id):
    user = User.query.get(user_id)
    if user is None:
        return jsonify({"message": "User not found"}), 404
    return jsonify(user.serialize()), 200

@api.route('/register', methods=['POST'])
def register():
    body = request.json
    if body is None:
        return jsonify({"message": "The request body is null"}), 400
    if 'email' not in body:
        return jsonify({"message": "You need to specify the email"}), 400
    if 'password' not in body:
        return jsonify({"message": "You need to specify the password"}), 400
    if 'user_name' not in body:
        return jsonify({"message": "You need to specify the user_name"}), 400

    user = User()
    user.email = body['email']
    user.password = generate_password_hash(body['password'])
    user.user_name = body['user_name']
    user.is_active = True 
    
    try:
        db.session.add(user)
        db.session.commit()
        return jsonify({"message": "Your user has been registered", "success": True}), 201
    except Exception as e:
        print(e)
        return jsonify({"message": "Something went wrong"}), 500
    
@api.route('/login', methods=['POST'])
def login():
    body = request.json
    query= select(User).where(User.email==body['email'])
    user = db.session.execute(query).scalar_one_or_none()
    if user is None:
        return jsonify({"message": "User not found"}), 404
    if not check_password_hash(user.password, body['password']):
        return jsonify({"message": "Wrong email/password"}), 400
    
    token = create_access_token(identity=str(user.id))

    return jsonify({"token": token, "data":"user logged in", "success": True }), 200 

@api.route('/private', methods=['GET'])
@jwt_required()
def private():
    id = get_jwt_identity()
    user = db.session.get(User, id)
    return jsonify({"sucess": True, "data": user.serialize() }), 200
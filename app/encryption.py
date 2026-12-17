from cryptography.fernet import Fernet

key = Fernet.generate_key()
fernet = Fernet(key)


def encrypt_message(message):
    encrypted = fernet.encrypt(message.encode())
    return encrypted.decode()


def decrypt_message(message):
    decrypted = fernet.decrypt(message.encode())
    return decrypted.decode()
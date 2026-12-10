from cryptography.fernet import Fernet


key = Fernet.generate_key()

text = Fernet(key)

print(text)
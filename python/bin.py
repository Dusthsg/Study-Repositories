binario = input("Digite um número binário: ")

decimal = 0

for digito in binario:
    decimal = decimal * 2 + int(digito)

print("Decimal:", decimal)
def BinDec():
   entry = input("Enter with a Bin number: ")
   decimal = int(entry, 2)
   print(f"Decimal is", decimal)


def HexDec():
  entry = input("Enter with a Hex number: ")
  decimal = int(entry, 16)
  print(f"The Decimal is", decimal)

print("Selecione um tipo de conversão\n1- Binany to Decimal\n2- Hexadecimal to Decimal")
choose = int(input("Escolha uma Opção: "))
if choose == 1:
 BinDec()
elif choose == 2:
  HexDec()  
else:
  print("opção inválida")
 
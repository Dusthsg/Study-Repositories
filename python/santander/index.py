""" def number():
    nums = input('Enter with a two or more numbers: ').split()
    if len(nums) < 2:
        print("enter with two or more numbers")
        return number()
    return nums
"""

def media(*nums):
    soma = sum(nums)
    qua = len(nums)
    media = soma / qua
    return media

print("Média: " , media(10, 20, 30, 40))

def soma(x):
    return x + 3

somar = lambda x: x + 3

print("somar a 3 a um número: ", soma(5))
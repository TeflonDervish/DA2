# Ячейка ноутбука для просмотра содержимого входного файла.
with open("f.txt", "r") as file:
    lines = file.readlines()

print("Содержимое f.txt:")
print(lines)  # Если вывод пустой, файл не содержит данных

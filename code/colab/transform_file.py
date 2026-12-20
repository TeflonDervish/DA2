import re

with open("f.txt", "r") as file:
    lines = file.readlines()

print("Исходные строки:")
print(lines)

with open("g.txt", "w") as output:
    for line in lines:
        digits = re.findall(r"\d", line)
        cleaned_line = re.sub(r"\d", "", line).strip()
        new_line = f"{cleaned_line} {''.join(digits)}\n"

        print(f"Обработанная строка: {new_line}")  # Отладочный вывод
        output.write(new_line)

print("Файл 'g.txt' создан.")

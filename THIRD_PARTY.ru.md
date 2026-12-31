[English](THIRD_PARTY.md) · **Русский**

# Сторонние компоненты MX ORBIT

## Windows 0.1.0 Alpha 3

В ZIP рядом с программой находятся папки `Licenses` и `Models`. В них включены лицензии и уведомления для TinyASR, TinyLID, моделей TelegramMessenger и Silero VAD, примеров Glide, библиотек Rust, LLVM, MinGW-w64 и Winpthreads.

## macOS 0.19.0

MX ORBIT распространяется в виде готового приложения. Эта страница перечисляет условия для сторонних компонентов. Внутри MX ORBIT.app их тексты находятся в папке `Contents/Resources`.

| Компонент | Лицензия и уведомления |
| --- | --- |
| [TinyASR и TinyLID](https://github.com/dkaraush/tinyasr/tree/c2e03f26442ab2e4b9e14c3919a85eede2f86d84) | Apache-2.0 · `LICENSE-TinyASR` |
| [Модели TelegramMessenger/TinyASR](https://huggingface.co/TelegramMessenger/TinyASR/tree/0b8ad96c026b90e3d47e20fa2b3d7b0c87a68239) | Apache-2.0 · `Models/LICENSE` |
| [Silero VAD](https://github.com/snakers4/silero-vad) | MIT · `Models/LICENSE-Silero` |
| [Примеры HID++ из Glide](https://github.com/AlborzAbutalebi/glide/tree/02ff3b584770b2604bbb4cf8402e3b8d68312939) | MIT · © 2026 Alborz Abutalebi · `ThirdParty.md` |
| Библиотеки Rust | `Rust-COPYRIGHT-library.html` |

## Дополнительное уведомление для TinyLID

В [конфигурации TinyLID](https://huggingface.co/TelegramMessenger/TinyASR/blob/0b8ad96c026b90e3d47e20fa2b3d7b0c87a68239/checkpoints/float32/tinylid/config.json) упоминается базовая модель openai/whisper-tiny. Здесь приведён [текст лицензии OpenAI](https://github.com/openai/whisper/blob/main/LICENSE).

    MIT License

    Copyright (c) 2022 OpenAI

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.

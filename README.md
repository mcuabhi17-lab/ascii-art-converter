# ASCII Art Converter

Convert any image into ASCII art directly in your terminal using Jimp.

## Features

- **Jimp-based**: Lightweight and pure JS (no native compilation needed).
- **Supports Formats**: JPEG, PNG, BMP, TIFF, GIF.
- **Adjustable Size**: Set custom width (height auto-adjusted).

## Usage

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Run:**
    ```bash
    # Basic usage
    node index.js path/to/image.jpg

    # Custom width (default 100)
    node index.js path/to/image.jpg 150
    ```

## Example

```bash
node index.js cat.png 80
```

## Requirements

- Node.js
- npm

## License

MIT License.

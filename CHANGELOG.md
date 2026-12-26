# Changes

## 0.1.2

- The same logo file can be chosen again after a profile without a logo was loaded. Nothing happened, because the browser reports no change for the same file.

## 0.1.1

- Choosing the same profile file again after editing loads it again. Nothing happened, because the browser reports no change for the same file.
- A profile file that holds no JSON reports "Invalid brand profile". The status line showed the message of the JSON parser.
- A file dialog closed without a file leaves the profile as it is. Some browsers empty the field, and the status line showed "Cannot read properties of undefined".

Opening a profile file that holds `null` reports "Invalid brand profile". The status line showed "Cannot read properties of null (reading 'name')".

## 0.1.0

Browser designer and ABAP style preview. [Open the designer](https://abap-documents.github.io/app-branding-editor/). Choose a preset, edit colors and upload a small PNG or JPEG.

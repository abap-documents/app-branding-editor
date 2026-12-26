# app-branding-editor

Visual editor for corporate design profiles shared across ABAP document formats.

[Open the designer](https://abap-documents.github.io/app-branding-editor/). Choose a preset, edit colors and upload a small PNG or JPEG.
Export JSON for Studio or ABAP for `zabapdoc_cl_adoc_brand`, which is part of [abap-business-documents](https://github.com/abap-documents/abap-business-documents) from 0.7. The ABAP snippet excludes binary logo content. Use the independent ABAP preview helper to build a two-color inline style. The interactive page runs locally in the browser without SAP or an upload service.

Install the tagged source with abapGit in its own package. Use the paired -702 tag on older systems. Run `npm ci` and `npm test` on Node 22. `node --test browser.test.mjs` checks the profile rules of the page. Checks use synthetic data and transpiled ABAP. Target system activation remains unverified.

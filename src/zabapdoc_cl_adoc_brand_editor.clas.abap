CLASS zabapdoc_cl_adoc_brand_editor DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! Builds a two-color inline style for an HTML preview.
    "! @parameter primary | Text color as #RRGGBB
    "! @parameter accent | Color of the top border as #RRGGBB
    "! @parameter style | Value for a style attribute, empty if one of the colors is invalid
    CLASS-METHODS preview
      IMPORTING
        primary      TYPE string
        accent       TYPE string
      RETURNING
        VALUE(style) TYPE string.
ENDCLASS.

CLASS zabapdoc_cl_adoc_brand_editor IMPLEMENTATION.
  METHOD preview.
    IF strlen( primary ) <> 7 OR strlen( accent ) <> 7.
      RETURN.
    ENDIF.
    IF primary(1) = '#' AND accent(1) = '#' AND primary+1 CO '0123456789abcdefABCDEF'
        AND accent+1 CO '0123456789abcdefABCDEF'.
      style = |color:{ primary };border-top:4px solid { accent }|.
    ENDIF.
  ENDMETHOD.
ENDCLASS.

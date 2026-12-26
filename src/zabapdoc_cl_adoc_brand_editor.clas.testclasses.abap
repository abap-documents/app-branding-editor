CLASS ltcl_test DEFINITION FINAL FOR TESTING DURATION SHORT RISK LEVEL HARMLESS.
  PRIVATE SECTION.
    METHODS scenario FOR TESTING.
    METHODS invalid_accent FOR TESTING.
    METHODS other_notations FOR TESTING.
ENDCLASS.

CLASS ltcl_test IMPLEMENTATION.
  METHOD scenario.
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = `#12xx56`
      accent  = `#abcdef` ) ).
    cl_abap_unit_assert=>assert_equals(
      exp = `color:#123456;border-top:4px solid #ABCdef`
      act = zabapdoc_cl_adoc_brand_editor=>preview(
        primary = `#123456`
        accent  = `#ABCdef` ) ).
  ENDMETHOD.

  METHOD invalid_accent.
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = `#123456`
      accent  = `#abcdeg` ) ).
  ENDMETHOD.

  METHOD other_notations.
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = ``
      accent  = `` ) ).
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = `#123`
      accent  = `#abc` ) ).
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = `#123456`
      accent  = `1abcdef` ) ).
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview(
      primary = `#123456;`
      accent  = `#abcdef` ) ).
  ENDMETHOD.
ENDCLASS.

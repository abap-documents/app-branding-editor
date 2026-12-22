CLASS ltcl_test DEFINITION FINAL FOR TESTING DURATION SHORT RISK LEVEL HARMLESS.
  PRIVATE SECTION.
    METHODS scenario FOR TESTING.
ENDCLASS.
CLASS ltcl_test IMPLEMENTATION.
  METHOD scenario.
    cl_abap_unit_assert=>assert_initial( zabapdoc_cl_adoc_brand_editor=>preview( primary = `#12xx56` accent = `#abcdef` ) ).
    cl_abap_unit_assert=>assert_not_initial( zabapdoc_cl_adoc_brand_editor=>preview( primary = `#123456` accent = `#abcdef` ) ).
  ENDMETHOD.
ENDCLASS.

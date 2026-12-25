---
type: interface
interface: IPropertyManagerPageNumberbox
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IPropertyManagerPageNumberbox

Allows you to access a PropertyManager page number box control.

## Remarks

| If you implement a... | Then... |
|---|---|
| Spin box | an edit box with attached up and down arrow buttons for incrementing and decrementing the value is created. |
| Combo box/spin box | a text box with: a down-arrow button to display the attached drop-down list. You must set up and control the attached drop-down list; up and down buttons for incrementing and decrementing the value; is created. Use IPropertyManagerPageNumberbox::Style to select the type of combo-box/spin-box number box you want to implement. |

For both types of number boxes, SOLIDWORKS automatically validates the values and units. The up and down arrow buttons automatically increment and decrement the value. Both types of number boxes:
- Accept numerical expressions.
- Store all values as meters or radians and display them in the units specified in the current unit settings.

NOTE: When a document's unit system is set to a non-metric setting, the dimension precision value (the number of digits displayed after a decimal point) is based on the number of digits specified. It is not based on the document's dimension precision settings.

See Using PropertyManagerPage2 and the Related Objects for more information.

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## Accessors

- `IPropertyManagerPage2.AddControl`
- `IPropertyManagerPage2.IAddControl`

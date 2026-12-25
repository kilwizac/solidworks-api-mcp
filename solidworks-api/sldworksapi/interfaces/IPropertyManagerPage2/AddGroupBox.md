---
type: method
interface: IPropertyManagerPage2
member: AddGroupBox
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPage2.AddGroupBox

Adds a group box to a PropertyManager page.

## Signature

```csharp
System.Object AddGroupBox(System.Int32 ID, System.String Caption, System.Int32 Options)
```

## Parameters

- `ID` (System.Int32): Resource ID of the group box
- `Caption` (System.String): Title of the group box
- `Options` (System.Int32): Options as defined in swAddGroupBoxOptions_e

## Return Value

Newly created PropertyManager page group box

## Remarks

Use this method to set properties on the PropertyManager page before the page is displayed or while it is closed. See IPropertyManagerPage2::Show2 and PropertyManagerPage2::Close for details.

To change the title of an existing group box, use IPropertyManagerPageGroup::Caption.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IPropertyManagerPage2.IAddGroupBox`

---
type: property
interface: IPropertyManagerPageSelectionbox
member: Height
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.Height

Gets or sets the height of this selection box.

## Signature

```csharp
System.Int16 Height {get; set;}
```

## Return Value

Selection box height

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

The height is in dialog-box units. You can convert these values to screen units (pixels) by using the MapDialogRect function.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

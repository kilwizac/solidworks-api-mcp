---
type: property
interface: IPropertyManagerPageSelectionbox
member: SingleEntityOnly
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [selections, ui]
readonly: false
---

# IPropertyManagerPageSelectionbox.SingleEntityOnly

Gets or sets whether this selection box is for single or multiple items.

## Signature

```csharp
System.Boolean SingleEntityOnly {get; set;}
```

## Return Value

True if the selection box is for a single item, false for multiple items

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

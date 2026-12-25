---
type: method
interface: IPropertyManagerPageControl
member: SetStandardPictureLabel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# IPropertyManagerPageControl.SetStandardPictureLabel

Sets the bitmap's or PNG image's label for this control on a PropertyManager page.

## Signature

```csharp
System.Boolean SetStandardPictureLabel(System.Int32 Bitmap)
```

## Parameters

- `Bitmap` (System.Int32): Label type as defined in swControlBitmapLabelType_e

## Return Value

True if successful, false if not

## Remarks

You can only use this method on a PropertyManager page before the page is displayed, while it is displayed, or when it is closed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

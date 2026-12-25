---
type: method
interface: IPropertyManagerPageBitmapButton
member: SetStandardBitmaps
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [ui]
---

# IPropertyManagerPageBitmapButton.SetStandardBitmaps

Sets the standard images for this button.

## Signature

```csharp
System.Boolean SetStandardBitmaps(System.Int32 Bitmap)
```

## Parameters

- `Bitmap` (System.Int32): Standard images as defined by swPropertyManagerPageBitmapButtons_e

## Return Value

True if standard images are set, false if not

## Remarks

This is the quickest and easiest way to set images on a bitmap button control after the control is created. The not-clicked, clicked, and disabled states for the control are automatically set by the SOLIDWORKS Design application.

You must call this method after calling either of the following methods to create the bitmap button control:
- IPropertyManagerPage2::AddControl or IPropertyManagerPage2::IAddControl
- IPropertyManagerPageGroup::AddControl or IPropertyManagerPageGroup::IAddControl

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IPropertyManagerPageBitmapButton](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageBitmapButton.html)

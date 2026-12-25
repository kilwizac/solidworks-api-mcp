---
type: method
interface: IPropertyManagerPageBitmap
member: SetStandardBitmap
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IPropertyManagerPageBitmap.SetStandardBitmap

Sets the bitmap or PNG image for this control.

## Signature

```csharp
System.Boolean SetStandardBitmap(System.Int32 Bitmap)
```

## Parameters

- `Bitmap` (System.Int32): Control standard type as defined in swBitmapControlStandardTypes_e

## Return Value

True if the bitmap or PNG image is set, false if not

## Remarks

You can use this method before, during, or after the PropertyManager page is displayed or closed. If you use this method when the PropertyManager page is displayed, use a bitmap or PNG image that is the same size.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IPropertyManagerPageBitmap](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPageBitmap.html)

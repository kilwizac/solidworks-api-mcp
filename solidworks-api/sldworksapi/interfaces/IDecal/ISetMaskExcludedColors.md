---
type: method
interface: IDecal
member: ISetMaskExcludedColors
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IDecal.ISetMaskExcludedColors

Sets the colors to exclude from the mask image for this decal.

## Signature

```csharp
void ISetMaskExcludedColors(System.Int32 Count, ref System.Int32 MaskColors)
```

## Parameters

- `Count` (System.Int32): Number of colors to exclude from the mask image
- `MaskColors` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of the RGB colors excluded from the mask image

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IDecal.GetMaskExcludedColorsCount`
- `IDecal.IGetMaskExcludedColors`
- `IDecal.MaskFilename`
- `IDecal.MaskInvert`
- `IDecal.MaskType`

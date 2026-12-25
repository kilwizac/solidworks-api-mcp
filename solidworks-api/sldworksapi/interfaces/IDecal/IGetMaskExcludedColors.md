---
type: method
interface: IDecal
member: IGetMaskExcludedColors
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IDecal.IGetMaskExcludedColors

Gets the colors excluded from the mask image for this decal.

## Signature

```csharp
System.Int32 IGetMaskExcludedColors(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of colors excluded from the mask image

## Return Value

- in-process, unmanaged C++: Pointer to an array of the RGB colors excluded from the mask image

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IDecal::GetMaskExcludedColorsCount to get the value of Count.

## Availability

SOLIDWORKS 2008FCS, Revision Number 16.0

## See Also

- `IDecal.ISetMaskExcludedColors`
- `IDecal.MaskFilename`
- `IDecal.MaskInvert`
- `IDecal.MaskType`

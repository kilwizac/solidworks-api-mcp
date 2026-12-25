---
type: method
interface: IDecal
member: GetMaskExcludedColorsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IDecal.GetMaskExcludedColorsCount

Gets the number of colors excluded from the mask image for this decal.

## Signature

```csharp
System.Int32 GetMaskExcludedColorsCount()
```

## Return Value

Number of colors excluded from the mask image

## Remarks

Call this method before calling IDecal::IGetMaskExcludedColors to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IDecal.ISetMaskExcludedColors`
- `IDecal.MaskFilename`
- `IDecal.MaskInvert`
- `IDecal.MaskType`

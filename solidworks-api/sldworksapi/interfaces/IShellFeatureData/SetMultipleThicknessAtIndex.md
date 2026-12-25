---
type: method
interface: IShellFeatureData
member: SetMultipleThicknessAtIndex
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IShellFeatureData.SetMultipleThicknessAtIndex

Sets the thickness of the shell at this index in this shell feature.

## Signature

```csharp
void SetMultipleThicknessAtIndex(System.Int32 Index, System.Double Thickness)
```

## Parameters

- `Index` (System.Int32): 0-based index for new thickness
- `Thickness` (System.Double): New thickness

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IShellFeatureData.GetMultipleThicknessAtIndex`
- `IShellFeatureData.GetMultipleThicknessFacesCount`
- `IShellFeatureData.ISetMultipleThicknessFaces`
- `IShellFeatureData.MultipleThicknessFaces`
- `IShellFeatureData.Thickness`
- `IShellFeatureData.IGetMultipleThicknessFaces`

---
type: method
interface: IShellFeatureData
member: GetMultipleThicknessAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IShellFeatureData.GetMultipleThicknessAtIndex

Gets the thickness of the shell at the specified index in this shell feature.

## Signature

```csharp
System.Double GetMultipleThicknessAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index for the thickness

## Return Value

Shell thickness

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the IShellFeatureData examples.

## See Also

- `IShellFeatureData.GetMultipleThicknessFacesCount`
- `IShellFeatureData.IGetMultipleThicknessFaces`
- `IShellFeatureData.ISetMultipleThicknessFaces`
- `IShellFeatureData.SetMultipleThicknessAtIndex`
- `IShellFeatureData.MultipleThicknessFaces`
- `IShellFeatureData.Thickness`

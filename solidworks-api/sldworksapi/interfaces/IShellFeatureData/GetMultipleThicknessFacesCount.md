---
type: method
interface: IShellFeatureData
member: GetMultipleThicknessFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IShellFeatureData.GetMultipleThicknessFacesCount

Gets the number of faces with multiple thickness in this shell feature.

## Signature

```csharp
System.Int32 GetMultipleThicknessFacesCount()
```

## Return Value

Number of faces with multiple thickness

## Remarks

Call this method before calling IShellFeatureData::IGetMultipleThicknessFaces to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IShellFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IShellFeatureData.html)

## See Also

- `IShellFeatureData.GetMultipleThicknessAtIndex`
- `IShellFeatureData.ISetMultipleThicknessFaces`
- `IShellFeatureData.SetMultipleThicknessAtIndex`
- `IShellFeatureData.MultipleThicknessFaces`
- `IShellFeatureData.Thickness`

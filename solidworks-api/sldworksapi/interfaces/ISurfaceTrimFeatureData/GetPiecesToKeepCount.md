---
type: method
interface: ISurfaceTrimFeatureData
member: GetPiecesToKeepCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
---

# ISurfaceTrimFeatureData.GetPiecesToKeepCount

Gets the number of pieces to keep for this surface trim feature.

## Signature

```csharp
System.Int32 GetPiecesToKeepCount()
```

## Return Value

Number of pieces to keep

## Remarks

Call this method before calling ISurfaceTrimFeatureData::IGetPiecesToKeep to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus SP2 and later

## Examples

- [ISurfaceTrimFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfaceTrimFeatureData.html)

## See Also

- `ISurfaceTrimFeatureData.ISetPiecesToKeep`
- `ISurfaceTrimFeatureData.PiecesToKeep`

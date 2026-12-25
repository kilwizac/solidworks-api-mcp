---
type: method
interface: IReplaceFaceFeatureData
member: GetReplacementSurfacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IReplaceFaceFeatureData.GetReplacementSurfacesCount

Gets the number of replacement surfaces for this feature.

## Signature

```csharp
System.Int32 GetReplacementSurfacesCount()
```

## Return Value

Number of replacement surfaces

## Remarks

Call this method before calling IReplaceFaceFeatureData::IGetReplacementSurfaces.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IReplaceFaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IReplaceFaceFeatureData.html)

## See Also

- `IReplaceFaceFeatureData.ISetReplacementSurfaces`
- `IReplaceFaceFeatureData.ReplacementSurfaces`

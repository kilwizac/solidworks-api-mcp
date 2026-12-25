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

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the IReplaceFaceFeatureData examples.

## See Also

- `IReplaceFaceFeatureData.ISetReplacementSurfaces`
- `IReplaceFaceFeatureData.ReplacementSurfaces`

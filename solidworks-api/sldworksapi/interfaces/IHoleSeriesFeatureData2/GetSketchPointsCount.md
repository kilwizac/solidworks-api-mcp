---
type: method
interface: IHoleSeriesFeatureData2
member: GetSketchPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, sketches]
---

# IHoleSeriesFeatureData2.GetSketchPointsCount

Gets the number of center-hole sketch points in this hole series.

## Signature

```csharp
System.Int32 GetSketchPointsCount()
```

## Return Value

Number of center-hole sketch points in this hole series

## Remarks

Call this method before calling IHoleSeriesFeatureData::IGetSketchPoints to get the size of the array for that method.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples in IHoleSeriesFeatureData2.

## See Also

- `IHoleSeriesFeatureData2.GetSketchPoints`

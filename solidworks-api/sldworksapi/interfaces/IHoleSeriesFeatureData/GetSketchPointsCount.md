---
type: method
interface: IHoleSeriesFeatureData
member: GetSketchPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features, sketches]
---

# IHoleSeriesFeatureData.GetSketchPointsCount

Obsolete. Superseded by IHoleSeriesFeatureData2::GetSketchPointsCount.

## Signature

```csharp
System.Int32 GetSketchPointsCount()
```

## Return Value

Number of center-hole sketch points in this hole series

## Remarks

Call this method before calling IHoleSeriesFeatureData::IGetSketchPoints to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.GetSketchPoints`

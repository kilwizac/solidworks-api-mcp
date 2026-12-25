---
type: method
interface: IHoleSeriesFeatureData2
member: IGetSketchPoints
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, sketches]
---

# IHoleSeriesFeatureData2.IGetSketchPoints

Gets the center-hole sketch points in this hole series.

## Signature

```csharp
SketchPoint IGetSketchPoints(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of center-hole sketch points

## Return Value

- in-process, unmanaged C++: Pointer to an array of center-hole sketch points

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IHoleSeriesFeatureData2::GetSketchPointsCount to get the value for NCount.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IHoleSeriesFeatureData2.GetSketchPoints`

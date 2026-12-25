---
type: method
interface: IHoleSeriesFeatureData
member: IGetSketchPoints
returns: SketchPoint
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features, sketches]
---

# IHoleSeriesFeatureData.IGetSketchPoints

Obsolete. Superseded by IHoleSeriesFeatureData2::IGetSketchPoints.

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

Before calling this method, call IHoleSeriesFeatureData::GetSketchPointsCount to get the value for NCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.GetSketchPoints`

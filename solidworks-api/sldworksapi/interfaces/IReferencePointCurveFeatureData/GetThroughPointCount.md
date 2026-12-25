---
type: method
interface: IReferencePointCurveFeatureData
member: GetThroughPointCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IReferencePointCurveFeatureData.GetThroughPointCount

Gets the number of points through which this curve passes.

## Signature

```csharp
System.Int32 GetThroughPointCount()
```

## Return Value

Number of points

## Remarks

Call this method before calling IReferencePointCurveFeatureData::IGetThroughPoints.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [IReferencePointCurveFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IReferencePointCurveFeatureData.html)

## See Also

- `IReferencePointCurveFeatureData.GetThroughPoints`
- `IReferencePointCurveFeatureData.ISetThroughPoints`
- `IReferencePointCurveFeatureData.SetThroughPoints`

---
type: method
interface: IReferencePointCurveFeatureData
member: ISetThroughPoints
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IReferencePointCurveFeatureData.ISetThroughPoints

Sets the points through which this curve passes.

## Signature

```csharp
void ISetThroughPoints(System.Int32 Count, ref System.Object Pts)
```

## Parameters

- `Count` (System.Int32): Number of points
- `Pts` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of points
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IReferencePointCurveFeatureData.SetThroughPoints`
- `IReferencePointCurveFeatureData.GetThroughPoints`
- `IReferencePointCurveFeatureData.IGetThroughPoints`
- `IReferencePointCurveFeatureData.GetThroughPointCount`

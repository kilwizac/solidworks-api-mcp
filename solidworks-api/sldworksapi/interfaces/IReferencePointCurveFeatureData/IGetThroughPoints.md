---
type: method
interface: IReferencePointCurveFeatureData
member: IGetThroughPoints
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IReferencePointCurveFeatureData.IGetThroughPoints

Gets the points through which this curve passes.

## Signature

```csharp
System.Object IGetThroughPoints(System.Int32 Count, out System.Int32 Type)
```

## Parameters

- `Count` (System.Int32): Number of points
- `Type` (System.Int32): Type of entities (sketch points or vertices) as defined by swSelectType_e

## Return Value

- in-process, unmanaged C++: Pointer to an array of points

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IReferencePointCurveFeatureData::GetThroughPointCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IReferencePointCurveFeatureData.GetThroughPoints`
- `IReferencePointCurveFeatureData.ISetThroughPoints`
- `IReferencePointCurveFeatureData.SetThroughPoints`

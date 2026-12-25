---
type: method
interface: IImportedCurveFeatureData
member: ISetCurves
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
---

# IImportedCurveFeatureData.ISetCurves

Sets the curves for this imported curve feature.

## Signature

```csharp
void ISetCurves(System.Int32 Count, ref System.Object DispArr)
```

## Parameters

- `Count` (System.Int32): Number of curves
- `DispArr` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of curves of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IImportedCurveFeatureData.GetCurveCount`
- `IImportedCurveFeatureData.IGetCurves`
- `IImportedCurveFeatureData.Curves`

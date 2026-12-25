---
type: method
interface: IImportedCurveFeatureData
member: IGetCurves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, file-io]
---

# IImportedCurveFeatureData.IGetCurves

Gets the curves for this imported curve feature.

## Signature

```csharp
System.Object IGetCurves(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of curves

## Return Value

- in-process, unmanaged C++: Pointer to an array of curves of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IImportedCurveFeatureData::GetCurveCount before calling this method.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision number 11.0

## See Also

- `IImportedCurveFeatureData.ISetCurves`
- `IImportedCurveFeatureData.Curves`

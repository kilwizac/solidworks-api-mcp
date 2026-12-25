---
type: method
interface: ISketchSpline
member: IEnumPoints
returns: EnumSketchPoints
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
---

# ISketchSpline.IEnumPoints

Gets an enumeration of sketch points for the spline.

## Signature

```csharp
EnumSketchPoints IEnumPoints()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of enumeration of sketch points or NULL if the operation fails

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISketchSpline.GetPoints2`
- `ISketchSpline.InsertPoint`
- `ISketchSpline.DeletePoint`
- `ISketchSpline.GetPointCount`
- `ISplineHandle.SplinePointNumber`
- `ISketchSpline.ShowInflectionPoints`

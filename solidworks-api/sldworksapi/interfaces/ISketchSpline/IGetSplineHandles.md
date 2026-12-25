---
type: method
interface: ISketchSpline
member: IGetSplineHandles
returns: SplineHandle
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.IGetSplineHandles

Gets the handles of this spline.

## Signature

```csharp
SplineHandle IGetSplineHandles(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of spline handles

## Return Value

- in-process, unmanaged C++: Pointer to an array of spline handles

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchSpline::GetSplineHandleCount to get the value for Count.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.ResetAllHandles`
- `ISketchSpline.ShowSplineHandles`

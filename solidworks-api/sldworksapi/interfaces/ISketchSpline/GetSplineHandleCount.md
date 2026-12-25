---
type: method
interface: ISketchSpline
member: GetSplineHandleCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchSpline.GetSplineHandleCount

Gets the number of handles in this spline.

## Signature

```csharp
System.Int32 GetSplineHandleCount()
```

## Return Value

Number of handles

## Remarks

Call this method before calling ISketchSpline::IGetSplineHandles to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.ResetAllHandles`
- `ISketchSpline.ShowSplineHandles`

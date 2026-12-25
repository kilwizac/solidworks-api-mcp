---
type: method
interface: ISketch
member: GetSplineParamsCount2
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2000 SP0
categories: [sketches]
---

# ISketch.GetSplineParamsCount2

Obsolete. Superseded by ISketch::GetSplineParamsCount3.

## Signature

```csharp
System.Int32 GetSplineParamsCount2(out System.Int32 Size)
```

## Parameters

- `Size` (System.Int32): Size of array required for a call to ISketch::IGetSplineParams2

## Return Value

Number of splines

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISketch.GetSplineCount`
- `ISketch.GetSplineInterpolateCount`
- `ISketch.GetSplines`
- `ISketch.GetSplinesInterpolate`
- `ISketch.IGetSplines`
- `ISketch.IGetSplinesInterpolate`
- `ISketch.GetSplineParams2`

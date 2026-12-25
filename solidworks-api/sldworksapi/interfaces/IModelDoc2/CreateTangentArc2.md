---
type: method
interface: IModelDoc2
member: CreateTangentArc2
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreateTangentArc2

Obsolete. Superseded by ISketchManager::CreateTangentArc.

## Signature

```csharp
System.Boolean CreateTangentArc2(System.Double P1x, System.Double P1y, System.Double P1z, System.Double P2x, System.Double P2y, System.Double P2z, System.Int32 ArcTypeIn)
```

## Parameters

- `P1x` (System.Double): x coordinate of start point in meters
- `P1y` (System.Double): y coordinate of start point in meters
- `P1z` (System.Double): Always 0
- `P2x` (System.Double): x coordinate of end point in meters
- `P2y` (System.Double): y coordinate of end point in meters
- `P2z` (System.Double): Always 0
- `ArcTypeIn` (System.Int32): Type of tangent arc as defined in swTangentArcTypes_e

## Return Value

1 = success, 0 = failure

## Remarks

This method can only create 2D tangent arcs. Use ISketchManager::CreateTangentArc to create 3D tangent arcs.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.Create3PointArc`
- `IModelDoc2.CreateArc2`
- `IModelDoc2.CreateArcByCenter`
- `IModelDoc2.ICreateArc2`

---
type: method
interface: IModeler
member: GetBodyOutline
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [documents, geometry]
---

# IModeler.GetBodyOutline

Obsolete. Superseded by IModeler::GetBodyOutline2.

## Signature

```csharp
System.Int32 GetBodyOutline(System.Object BodyVar, MathVector Direction, System.Double Tolerance, out System.Object CurvesOut, out System.Object TopolEntities, out System.Object Outline)
```

## Parameters

- `BodyVar` (System.Object): Array of bodies
- `Direction` (MathVector): Direction of view
- `Tolerance` (System.Double): Tolerance (Parasolid default 0.00001)
- `CurvesOut` (System.Object): Array of 3D trimmed curves that form the outline
- `TopolEntities` (System.Object): Array of topological entities associated with the outline
- `Outline` (System.Object): Array of integers indicating which curves belong to which outline

## Return Value

Number of curves that form the outline of a body

## Remarks

See Parasolid's documentation of PK_BODY_make_curves_outline for more information about the output.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

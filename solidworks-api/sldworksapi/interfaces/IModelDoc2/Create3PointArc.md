---
type: method
interface: IModelDoc2
member: Create3PointArc
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.Create3PointArc

Obsolete. Superseded by ISketchManager::Create3PointArc.

## Signature

```csharp
System.Boolean Create3PointArc(System.Double P1x, System.Double P1y, System.Double P1z, System.Double P2x, System.Double P2y, System.Double P2z, System.Double P3x, System.Double P3y, System.Double P3z)
```

## Parameters

- `P1x` (System.Double): X value of point 1
- `P1y` (System.Double): Y value of point 1
- `P1z` (System.Double): Z value of point 1
- `P2x` (System.Double): X value of point 2
- `P2y` (System.Double): Y value of point 2
- `P2z` (System.Double): Z value of point 2
- `P3x` (System.Double): X value of point 3
- `P3y` (System.Double): Y value of point 3
- `P3z` (System.Double): Z value of point 3

## Return Value

True if successfully created, false otherwise

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CreateArc2`
- `IModelDoc2.CreateArcByCenter`
- `IModelDoc2.CreateTangentArc2`
- `IModelDoc2.ICreateArc2`

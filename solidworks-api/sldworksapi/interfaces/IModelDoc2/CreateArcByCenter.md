---
type: method
interface: IModelDoc2
member: CreateArcByCenter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreateArcByCenter

Creates an arc by center in this model document.

## Signature

```csharp
System.Boolean CreateArcByCenter(System.Double P1x, System.Double P1y, System.Double P1z, System.Double P2x, System.Double P2y, System.Double P2z, System.Double P3x, System.Double P3y, System.Double P3z)
```

## Parameters

- `P1x` (System.Double): X coordinate for first point
- `P1y` (System.Double): Y coordinate for first point
- `P1z` (System.Double): Z coordinate for first point
- `P2x` (System.Double): X coordinate for second point
- `P2y` (System.Double): Y coordinate for second point
- `P2z` (System.Double): Z coordinate for second point
- `P3x` (System.Double): X coordinate for third point
- `P3y` (System.Double): Y coordinate for third point
- `P3z` (System.Double): Z coordinate for third point

## Return Value

True if successful, false otherwise

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.Create3PointArc`
- `IModelDoc2.CreateArc2`
- `IModelDoc2.ICreateArc2`
- `IModelDoc2.CreateTangentArc2`

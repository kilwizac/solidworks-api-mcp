---
type: method
interface: IModelDoc2
member: CreateEllipticalArcByCenterVB
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreateEllipticalArcByCenterVB

Obsolete. Superseded by SketchManager::CreateEllipticalArc.

## Signature

```csharp
System.Boolean CreateEllipticalArcByCenterVB(System.Double CenterX, System.Double CenterY, System.Double CenterZ, System.Double MajorX, System.Double MajorY, System.Double MajorZ, System.Double MinorX, System.Double MinorY, System.Double MinorZ, System.Double StartX, System.Double StartY, System.Double StartZ, System.Double EndX, System.Double EndY, System.Double EndZ)
```

## Parameters

- `CenterX` (System.Double): X values for the ellipse center point
- `CenterY` (System.Double): Y values for the ellipse center point
- `CenterZ` (System.Double): Z values for the ellipse center point
- `MajorX` (System.Double): X values for a point on the ellipse and on the major axis
- `MajorY` (System.Double): Y values for a point on the ellipse and on the major axis
- `MajorZ` (System.Double): Z values for a point on the ellipse and on the major axis
- `MinorX` (System.Double): X values for a point on the ellipse and on the minor axis
- `MinorY` (System.Double): Y values for a point on the ellipse and on the minor axis
- `MinorZ` (System.Double): Z values for a point on the ellipse and on the minor axis
- `StartX` (System.Double): X values for CCW elliptical arc start point
- `StartY` (System.Double): Y values for CCW elliptical arc start point
- `StartZ` (System.Double): Z values for CCW elliptical arc start point
- `EndX` (System.Double): X values for CCW elliptical arc end point
- `EndY` (System.Double): Y values for CCW elliptical arc end point
- `EndZ` (System.Double): Z values for CCW elliptical arc end point

## Return Value

True if successfully created, false otherwise

## Remarks

The Start* and End* arguments should be specified in a counter-clockwise (CCW) manner.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ICreateEllipse2`
- `IModelDoc2.ICreateEllipticalArc2`
- `IModelDoc2.ICreateEllipticalArcByCenter`
- `IModelDoc2.CreateEllipse2`
- `IModelDoc2.CreateEllipticalArc2`
- `IModelDoc2.CreateEllipticalArcByCenter`

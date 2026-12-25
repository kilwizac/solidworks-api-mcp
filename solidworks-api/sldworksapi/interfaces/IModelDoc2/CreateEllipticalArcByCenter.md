---
type: method
interface: IModelDoc2
member: CreateEllipticalArcByCenter
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreateEllipticalArcByCenter

Obsolete. Superseded by SketchManager::CreateEllipticalArc.

## Signature

```csharp
System.Boolean CreateEllipticalArcByCenter(System.Object Center, System.Object Major, System.Object Minor, System.Object Start, System.Object End)
```

## Parameters

- `Center` (System.Object): Array of 3 doubles(x1, y1, z1) in meters that describe the ellipse center
- `Major` (System.Object): Array of 3 doubles (x1, y1, z1) in meters that describe a point on the ellipse and on the major axis
- `Minor` (System.Object): Array of 3 doubles (x1, y1, z1) in meters that describe a point on the ellipse and on the minor axis
- `Start` (System.Object): Array of 3 doubles (x1, y1, z1) in meters that describe the start point of the ellipse
- `End` (System.Object): Array of 3 doubles (x1, y1, z1) in meters that describe the end point of the ellipse

## Return Value

True if successfully created, false otherwise

## Remarks

The Start and End arguments should be specified in a counter-clockwise (CCW) manner.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ICreateEllipticalArcByCenter`
- `IModelDoc2.ICreateEllipticalArc2`
- `IModelDoc2.ICreateEllipse2`
- `IModelDoc2.CreateEllipticalArc2`
- `IModelDoc2.CreateEllipse2`
- `IModelDoc2.CreateEllipticalArcByCenterVB`

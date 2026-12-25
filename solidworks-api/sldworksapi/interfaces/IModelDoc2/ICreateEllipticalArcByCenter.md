---
type: method
interface: IModelDoc2
member: ICreateEllipticalArcByCenter
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.ICreateEllipticalArcByCenter

Creates an elliptical arc trimmed between two points.

## Signature

```csharp
void ICreateEllipticalArcByCenter(ref System.Double Center, ref System.Double Major, ref System.Double Minor, ref System.Double Start, ref System.Double End)
```

## Parameters

- `Center` (System.Double): Array of 3 doubles (x1, y1, z1) in meters that describe the ellipse center
- `Major` (System.Double): Array of 3 doubles (x1, y1, z1) in meters that describe a point on the ellipse and on the major axis
- `Minor` (System.Double): Array of 3 doubles (x1, y1, z1) in meters that describe a point on the ellipse and on the minor axis
- `Start` (System.Double): Array of 3 doubles (x1, y1, z1) in meters that describe the start point of the ellipse
- `End` (System.Double): Array of 3 doubles (x1, y1, z1) in meters that describe the end point of the ellipse

## Return Value

True if successfully created, false if not

## Remarks

The Start and End arguments should be specified in a counter-clockwise (CCW) manner.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.CreateEllipse2`
- `IModelDoc2.CreateEllipticalArc2`
- `IModelDoc2.CreateEllipticalArcByCenter`
- `IModelDoc2.CreateEllipticalArcByCenterVB`
- `IModelDoc2.ICreateEllipse2`
- `IModelDoc2.ICreateEllipticalArc2`

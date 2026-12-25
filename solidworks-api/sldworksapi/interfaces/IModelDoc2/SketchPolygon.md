---
type: method
interface: IModelDoc2
member: SketchPolygon
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchPolygon

Obsolete. Superseded by ISketchManager::CreatePolygon.

## Signature

```csharp
System.Boolean SketchPolygon(System.Double XCenter, System.Double YCenter, System.Double XEdge, System.Double YEdge, System.Int32 NSides, System.Boolean BInscribed)
```

## Parameters

- `XCenter` (System.Double): X component of the polygon's center
- `YCenter` (System.Double): Y component of the polygon's center
- `XEdge` (System.Double): X component of the first vertex on the polygon
- `YEdge` (System.Double): Y component of the first vertex on the polygon
- `NSides` (System.Int32): Number of sides for the polygon
- `BInscribed` (System.Boolean): True to show an inscribed construction circle, false to show a circumscribed construction circle

## Return Value

True if polygon created, false if not

## Remarks

After using this method, the PropertyManager page is in edit mode for the polygon. To exit this PropertyManager page and complete the operation, use IModelDoc2::SetPickMode, IModelDoc2::ClearSelection2, or exit the sketch.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

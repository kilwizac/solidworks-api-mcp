---
type: method
interface: IModelDoc2
member: IInsertSketchForEdgeFlange
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, geometry, sketches, ui]
---

# IModelDoc2.IInsertSketchForEdgeFlange

Inserts a sketch for IFeatureManager::InsertSheetMetalEdgeFlange2 in this sheet metal part.

## Signature

```csharp
Feature IInsertSketchForEdgeFlange(Edge FlangeEdge, System.Double DAngle, System.Boolean FlipDir)
```

## Parameters

- `FlangeEdge` (Edge): Edge to which to apply flange
- `DAngle` (System.Double): Angle of flange
- `FlipDir` (System.Boolean): True reverses the offset direction of the flange, false does not

## Return Value

Sketch for the edge flagne, returned as a feature

## Remarks

After calling this method, you must create the profile for the flange on the appropriate plane. After creating the profile, call IFeatureManager::InsertSheetMetalEdgeFlange2 to create the flange.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.InsertSheetMetalMiterFlange`

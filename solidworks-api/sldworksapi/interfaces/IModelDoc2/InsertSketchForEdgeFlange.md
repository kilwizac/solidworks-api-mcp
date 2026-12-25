---
type: method
interface: IModelDoc2
member: InsertSketchForEdgeFlange
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, geometry, sketches, ui]
---

# IModelDoc2.InsertSketchForEdgeFlange

Inserts a profile sketch of an edge flange in this sheet metal part.

## Signature

```csharp
System.Object InsertSketchForEdgeFlange(System.Object FlangeEdge, System.Double DAngle, System.Boolean FlipDir)
```

## Parameters

- `FlangeEdge` (System.Object): Edge with which to create an edge flange
- `DAngle` (System.Double): Angle of flange
- `FlipDir` (System.Boolean): True reverses the offset direction of the flange, false does not

## Return Value

Sketch for the edge flange, returned as a feature

## Remarks

After calling this method, you must create the profile for the flange on the appropriate plane. Then use IFeatureManager::CreateDefinition, IEdgeFlangeFeatureData, and IFeatureManager::CreateFeature to create the edge flange.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

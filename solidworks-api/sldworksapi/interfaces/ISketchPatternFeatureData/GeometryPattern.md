---
type: property
interface: ISketchPatternFeatureData
member: GeometryPattern
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
readonly: false
---

# ISketchPatternFeatureData.GeometryPattern

Gets or sets whether to create the pattern using only the geometry (faces and edges) of the feature.

## Signature

```csharp
System.Boolean GeometryPattern {get; set;}
```

## Return Value

True to create the pattern using only the geometry of the feature, false to pattern the entire feature

## Remarks

This property is valid only if ISketchPatternFeatureData::BodyPattern is false.

If this property is set to true, you can call ISketchPatternFeatureData::SetFeatureScope.

For more information, see the Sketch Driven Patterns topic in the SOLIDWORKS Help.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ISketchPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPatternFeatureData.html)

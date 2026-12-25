---
type: method
interface: ISketchPatternFeatureData
member: GetReferencePointType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, sketches]
---

# ISketchPatternFeatureData.GetReferencePointType

Gets the type of reference point for this sketch pattern feature.

## Signature

```csharp
System.Int32 GetReferencePointType()
```

## Return Value

Type of reference point:
- -1 = centroid
- 0 = closed curve
- 1 = sketch point
- 2 = vertex

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ISketchPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchPatternFeatureData.html)

## See Also

- `ISketchPatternFeatureData.ReferencePoint`

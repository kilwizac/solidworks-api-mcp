---
type: property
interface: IOneBendFeatureData
member: FlatPatternSketchSegments2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP2
categories: [features, sketches]
readonly: true
---

# IOneBendFeatureData.FlatPatternSketchSegments2

Gets the sketch segments and bend lines for this bend.

## Signature

```csharp
System.Object FlatPatternSketchSegments2 {get;}
```

## Return Value

Array of ISketchSegments

## Remarks

The sketch segments are calculated in the flattened model. Before calling this method, flatten the model either by unsuppressing the flat pattern in the FeatureManager design tree or by calling IModelDoc2::SetBendState to set BendState to swSMBendState_e.swSMBendStateFlattened.

This property returns the bend lines for older parts that do not have flat patterns.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2012 SP02, Revision Number 20.2

## Examples

- [Get Names of Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VB.htm)

## See Also

- `IOneBendFeatureData.IFlatPatternSketchSegments2`
- `IOneBendFeatureData.GetFlatPatternSketchSegmentCount2`

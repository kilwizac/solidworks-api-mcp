---
type: property
interface: IOneBendFeatureData
member: FlatPatternSketchSegments
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2011 SP2
categories: [features, sketches]
readonly: true
---

# IOneBendFeatureData.FlatPatternSketchSegments

Obsolete. Superseded by IOneBendFeatureData::FlatPatternSketchSegments2.

## Signature

```csharp
System.Object FlatPatternSketchSegments {get;}
```

## Return Value

Array of ISketchSegments

## Remarks

The sketch segments are calculated in the flattened model. Before calling this method, flatten the model either by un-suppressing the flat pattern in the FeatureManager design tree or by calling IModelDoc2::SetBendState to set BendState to swSMBendState_e.swSMBendStateFlattened.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2011 SP02, Revision Number 19.2

## Examples

- [Get Names of Sketch Segments (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VB.htm)
- [Get Names of Sketch Segments (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_VBNET.htm)
- [Get Names of Sketch Segments (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Sketch_Segments_Example_CSharp.htm)

## See Also

- `IOneBendFeatureData.IFlatPatternSketchSegments`
- `IOneBendFeatureData.GetFlatPatternSketchSegmentCount`

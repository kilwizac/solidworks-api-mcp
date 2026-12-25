---
type: property
interface: IOneBendFeatureData
member: FlatPatternSketchSegment
returns: SketchSegment
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [features, sketches]
readonly: true
---

# IOneBendFeatureData.FlatPatternSketchSegment

Obsolete. Superseded by IOneBendFeatureData::FlatPatternSketchSegments.

## Signature

```csharp
SketchSegment FlatPatternSketchSegment {get;}
```

## Return Value

Sketch segment for this bend

## Remarks

The sketch segment is not calculated until the part is unfolded through the user interface or by IModelDoc2::SetBendState with BendState of swSMBendStateFlattened.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

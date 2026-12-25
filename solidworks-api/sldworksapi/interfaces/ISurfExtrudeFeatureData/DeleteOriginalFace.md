---
type: property
interface: ISurfExtrudeFeatureData
member: DeleteOriginalFace
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [features, geometry]
readonly: false
---

# ISurfExtrudeFeatureData.DeleteOriginalFace

Gets or sets whether to delete the original faces of this extruded surface.

## Signature

```csharp
System.Boolean DeleteOriginalFace {get; set;}
```

## Return Value

True to delete the original faces, false to not (see Remarks)

## Remarks

This property is only available if ISurfExtrudeFeatureData::BothDirections = false.

Deleting original faces results in the model being hollow where the faces were deleted and creates multiple bodies. To create a single body when original faces are deleted, use ISurfExtrudeFeatureData::KnitResult.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2017 SP0 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

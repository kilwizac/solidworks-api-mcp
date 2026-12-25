---
type: property
interface: IMirrorComponentFeatureData
member: AlignmentReferences
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.AlignmentReferences

Gets or sets the alignment references for components whose orientation axes align to them.

## Signature

```csharp
System.Object AlignmentReferences {get; set;}
```

## Return Value

Array of IEdge, IFace2, IRefPlane, ISketchSegment (linear)

## Remarks

This property is valid only if IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection is not null or Nothing.

There is a one-to-one mapping between this property's array and IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection. If this array contains fewer elements than IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection, then the feature will fail to be created.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

## See Also

- `IMirrorComponentFeatureData.FlipDirections`

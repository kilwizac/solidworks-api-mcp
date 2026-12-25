---
type: property
interface: IMirrorComponentFeatureData
member: ComponentOrientationsAlignToSelection
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, selections]
readonly: false
---

# IMirrorComponentFeatureData.ComponentOrientationsAlignToSelection

Gets or sets the array of orientations for the components whose axes align to a selected reference.

## Signature

```csharp
System.Object ComponentOrientationsAlignToSelection {get; set;}
```

## Return Value

Array of swMirrorComponentOrientation2_e values

## Remarks

There is a one-to-one mapping between this array and IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection. If there are fewer elements in this array than are in IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection, then missing orientations default to swMirrorComponentOrientation2_e.swOrientation_MirroredX_MirroredY.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

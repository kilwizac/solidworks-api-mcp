---
type: property
interface: IMirrorComponentFeatureData
member: ComponentOrientationsAlignToComponentOrigin
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.ComponentOrientationsAlignToComponentOrigin

Gets or sets the array of orientations for the components whose axes align to origins.

## Signature

```csharp
System.Object ComponentOrientationsAlignToComponentOrigin {get; set;}
```

## Return Value

Array of swMirrorComponentOrientation2_e values

## Remarks

There is a one-to-one mapping between this array and IMirrorComponentFeatureData::ComponentsToInstanceAlignToComponentOrigin. If there are fewer elements in this array than are in IMirrorComponentFeatureData::ComponentsToInstanceAlignToComponentOrigin, then missing orientations default to swMirrorComponentOrientation2_e.swOrientation_MirroredX_MirroredY.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

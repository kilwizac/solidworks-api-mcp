---
type: property
interface: IMirrorComponentFeatureData
member: FlipDirections
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.FlipDirections

Gets or sets whether to reverse the direction of alignment for selected alignment references.

## Signature

```csharp
System.Object FlipDirections {get; set;}
```

## Return Value

Array of Boolean values; true to flip alignment directions, false to not

## Remarks

This property is valid only if IMirrorComponentFeatureData::AlignmentReferences is not Nothing or null.

If this property is not explicitly set, it defaults to false.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

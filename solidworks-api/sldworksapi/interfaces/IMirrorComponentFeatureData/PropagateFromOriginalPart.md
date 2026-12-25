---
type: property
interface: IMirrorComponentFeatureData
member: PropagateFromOriginalPart
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, parts]
readonly: false
---

# IMirrorComponentFeatureData.PropagateFromOriginalPart

Gets or sets whether to propagate visual properties from the orginal part to the opposite-hand versions.

## Signature

```csharp
System.Boolean PropagateFromOriginalPart {get; set;}
```

## Return Value

True to propagate visual properties from the original part, false to not

## Remarks

This property is valid only if IMirrorComponentFeatureData::CreateDerivedConfigurations is false.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

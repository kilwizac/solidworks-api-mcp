---
type: property
interface: IMirrorComponentFeatureData
member: PreserveZAxis
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.PreserveZAxis

Gets or sets whether to preserve the orientation of the Z-axis in the opposite-hand versions.

## Signature

```csharp
System.Boolean PreserveZAxis {get; set;}
```

## Return Value

True to preserve the orientation of the Z-axis, false to not

## Remarks

This property is valid only if IMirrorComponentFeatureData::CreateDerivedConfigurations is false.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

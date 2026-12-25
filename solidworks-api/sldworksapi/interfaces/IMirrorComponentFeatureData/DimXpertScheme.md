---
type: property
interface: IMirrorComponentFeatureData
member: DimXpertScheme
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.DimXpertScheme

Gets or sets whether to copy the DimXpert scheme of the original components to the opposite-hand versions.

## Signature

```csharp
System.Boolean DimXpertScheme {get; set;}
```

## Return Value

True to copy the DimXpert scheme, false (default) to not

## Remarks

This property is valid only if:
- IMirrorComponentFeatureData::CreateDerivedConfigurations is false,

- and -

- IMirrorComponentFeatureData::BreakLinksToOriginalPart is false.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

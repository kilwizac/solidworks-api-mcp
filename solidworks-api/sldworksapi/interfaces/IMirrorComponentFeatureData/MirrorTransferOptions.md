---
type: property
interface: IMirrorComponentFeatureData
member: MirrorTransferOptions
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.MirrorTransferOptions

Gets or sets the items to transfer to the opposite-hand versions.

## Signature

```csharp
System.Int32 MirrorTransferOptions {get; set;}
```

## Return Value

Items to transfer as defined in swMirrorPartOptions_e

## Remarks

This property is valid only if:
- IMirrorComponentFeatureData::CreateDerivedConfigurations is false,

- and -

- IMirrorComponentFeatureData::BreakLinksToOriginalPart is false.

If not set, this property defaults to swMirrorPartOptions_e.swMirrorPartoptions_ImportSolids.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

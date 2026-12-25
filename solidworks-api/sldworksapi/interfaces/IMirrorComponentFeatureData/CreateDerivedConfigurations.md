---
type: property
interface: IMirrorComponentFeatureData
member: CreateDerivedConfigurations
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.CreateDerivedConfigurations

Gets or sets whether to create a derived configuration of the opposite-hand components in the original assembly.

## Signature

```csharp
System.Boolean CreateDerivedConfigurations {get; set;}
```

## Return Value

True to create a derived configuration of the opposite-hand components in the original assembly, false (default) to create new part files

## Remarks

This property is valid only:
- If IMirrorComponentFeatureData::OppositeHandComponents is not Nothing or null.
- At creation time. You cannot edit this property after it is set.

| If this property is... | And IMirrorComponentFeatureData::NameModifierType is... | Then use... |
|---|---|---|
| True | swMirrorComponentName_Prefix; or -; swMirrorComponentName_Suffix | IMirrorComponentFeatureData::NameModifier to prepend a prefix or append a suffix to the configuration name of the original component to create a derived configuration name for the new opposite-hand versions. |
| True | swMirrorComponentName_Custom | IMirrorComponentFeatureData::MirroredComponentFilenames to specify the derived configuration name. |
| False | swMirrorComponentName_Prefix; or -; swMirrorComponentName_Suffix | IMirrorComponentFeatureData::NameModifier to prepend a prefix or append a suffix to the orginal component file name to create a new opposite-hand version file name. |
| False | swMirrorComponentName_Custom | IMirrorComponentFeatureData::MirroredComponentFilenames to specify the opposite-hand version file names. |

If you set this property to false, you can also specify the following import features:
- IMirrorComponentFeatureData::BreakLinksToOriginalPart (if set to false, you can also set IMirrorComponentFeatureData::DimXpertScheme and/or IMirrorComponentFeatureData::MirrorTransferOptions)
- IMirrorComponentFeatureData::PreserveZAxis
- IMirrorComponentFeatureData::PropagateFromOriginalPart

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

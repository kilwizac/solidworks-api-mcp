---
type: property
interface: IMirrorComponentFeatureData
member: NameModifier
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.NameModifier

Gets or sets the prefix or suffix to add to the file or configuration names of the components to be mirrored.

## Signature

```csharp
System.String NameModifier {get; set;}
```

## Return Value

Prefix or suffix text; "Mirror" by default

## Remarks

This property is valid only if:
- IMirrorComponentFeatureData::NameModifierType is either swMirrorComponentNameModifier_e.swMirrorComponentName_Prefix or swMirrorComponentNameModifier_e.swMirrorComponentNameName_Suffix,

- and -

- IMirrorComponentFeatureData::OppositeHandComponents is not Nothing or null,

- and -

- IMirrorComponentFeatureData::MirroredComponentFilenames is not Nothing or null.

If IMirrorComponentFeatureData::CreateDerivedConfigurations is:
- True, then this property prepends a prefix or appends a suffix to the configuration name of the original component to create new opposite-hand version configuration names.
- False, then this property prepends a prefix or appends a suffix to the orginal component file name to create new opposite-hand version file names.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

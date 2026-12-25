---
type: property
interface: IMirrorComponentFeatureData
member: NameModifierType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.NameModifierType

Gets or sets the type of modifier to apply to the opposite-hand version file name.

## Signature

```csharp
System.Int32 NameModifierType {get; set;}
```

## Return Value

Type of file name modifier as defined in swMirrorComponentNameModifier_e

## Remarks

This property is valid only if:
- IMirrorComponentFeatureData::OppositeHandComponents is not Nothing or null,

- and -

- IMirrorComponentFeatureData::MirroredComponentFilenames is not Nothing or null.

If this property is not set, then it defaults to swMirrorComponentNameModifier_e.swMirrorComponentName_Prefix.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

## See Also

- `IMirrorComponentFeatureData.NameModifier`

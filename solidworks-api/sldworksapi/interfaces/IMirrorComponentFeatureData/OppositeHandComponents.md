---
type: property
interface: IMirrorComponentFeatureData
member: OppositeHandComponents
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.OppositeHandComponents

Gets or sets the array of components for which to create opposite-hand versions.

## Signature

```csharp
System.Object OppositeHandComponents {get; set;}
```

## Return Value

Array of IComponent2

## Remarks

Use IMirrorComponentFeatureData::ComponentsToInstanceAlignToComponentOrigin or IMirrorComponentFeatureData::ComponentsToInstanceAlignToSelection to create non-opposite-hand versions of selected components.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

## See Also

- `IMirrorComponentFeatureData.CreateDerivedConfigurations`
- `IMirrorComponentFeatureData.ReplaceFileLocations`
- `IMirrorComponentFeatureData.NameModifier`
- `IMirrorComponentFeatureData.NameModifierType`
- `IMirrorComponentFeatureData.MirroredComponentFilenames`

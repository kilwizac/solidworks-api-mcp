---
type: property
interface: IMirrorComponentFeatureData
member: ReplaceFileLocations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, file-io]
readonly: false
---

# IMirrorComponentFeatureData.ReplaceFileLocations

Gets or sets the file locations of existing files that are to be replaced with new opposite-hand versions.

## Signature

```csharp
System.Object ReplaceFileLocations {get; set;}
```

## Return Value

Array of existing file paths

## Remarks

This property is valid only if:
- IMirrorComponentFeatureData::CreateDerivedConfigurations is false,

- and -

- IMirrorComponentFeatureData::OppositeHandComponents is not Nothing or null. There is a one-to-one mapping between this property's array and IMirrorComponentFeatureData::OppositeHandComponents.

If this property is not set, it defaults to the current assembly's folder.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

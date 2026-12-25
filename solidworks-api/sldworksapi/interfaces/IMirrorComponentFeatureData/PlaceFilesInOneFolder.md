---
type: property
interface: IMirrorComponentFeatureData
member: PlaceFilesInOneFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, file-io]
readonly: false
---

# IMirrorComponentFeatureData.PlaceFilesInOneFolder

Gets or sets whether to place the opposite-hand versions in one folder.

## Signature

```csharp
System.Boolean PlaceFilesInOneFolder {get; set;}
```

## Return Value

True to place the opposite-hand files in one folder, false to not

## Remarks

This property is valid only if IMirrorComponentFeatureData::CreateDerivedConfigurations is false.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

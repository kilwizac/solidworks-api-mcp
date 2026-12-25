---
type: property
interface: IMirrorComponentFeatureData
member: MirrorComponentsFolderLocation
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.MirrorComponentsFolderLocation

Gets or sets the existing folder where all opposite-hand versions are saved.

## Signature

```csharp
System.String MirrorComponentsFolderLocation {get; set;}
```

## Return Value

Existing folder name

## Remarks

This property is valid only if IMirrorComponentFeatureData::PlaceFilesInOneFolder is true.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

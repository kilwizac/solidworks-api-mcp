---
type: property
interface: IMirrorComponentFeatureData
member: MirrorType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.MirrorType

Gets or sets the mirror position.

## Signature

```csharp
System.Int32 MirrorType {get; set;}
```

## Return Value

Type of mirror as defined by swMirrorComponentMirrorType_e

## Remarks

If not explicitly set, this property defaults to swMirrorComponentMirrorType_e.swMirrorType_CenterOfBoundingBox.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)

---
type: property
interface: IEdgeFlangeFeatureData
member: LockAngle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.LockAngle

Gets or sets whether to lock the flange angle for the Up To Edge and Merge option of this edge flange.

## Signature

```csharp
System.Boolean LockAngle {get; set;}
```

## Return Value

True to lock the flange angle (default), false to not

## Remarks

This property is valid only when:
- merging two bodies in a multibody part,

- and -

- IEdgeFlangeFeatureData::OffsetType is set to swFlangeOffsetTypes_e.swFlangeOffsetUptoEdgeAndMerge.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

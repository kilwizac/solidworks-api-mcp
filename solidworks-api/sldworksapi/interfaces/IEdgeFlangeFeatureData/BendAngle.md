---
type: property
interface: IEdgeFlangeFeatureData
member: BendAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, geometry]
readonly: false
---

# IEdgeFlangeFeatureData.BendAngle

Gets or sets the bend angle of the edge flange.

## Signature

```csharp
System.Double BendAngle {get; set;}
```

## Return Value

Flange angle; default value is 1.5707963267949 radians

## Remarks

If IEdgeFlangeFeatureData::OffsetType is set to swFlangeOffsetTypes_e.swFlangeOffsetUptoEdgeAndMerge to merge two bodies in a multibody part, then IEdgeFlangeFeatureData::LockAngle is automatically set to true. You must set IEdgeFlangeFeatureData::LockAngle to false before you can use this property to set a new bend angle.

## Availability

SOLIDWORKS 2001 SP2 and later

## Examples

- [IEdgeFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEdgeFlangeFeatureData.html)

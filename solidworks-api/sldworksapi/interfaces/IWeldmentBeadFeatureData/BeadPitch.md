---
type: property
interface: IWeldmentBeadFeatureData
member: BeadPitch
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentBeadFeatureData.BeadPitch

Gets or sets the distance between the start of each weld bead.

## Signature

```csharp
System.Double BeadPitch(System.Int32 Side) {get; set;}
```

## Parameters

- `Side` (System.Int32): Side as defined by swWeldBeadSide_e

## Return Value

Pitch

## Remarks

This property is only valid for intermittent or staggered types of weld beads. Use IWeldmentBeadFeatureData::BeadType to determine the type of weld bead.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)

---
type: property
interface: IWeldmentBeadFeatureData
member: BeadLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentBeadFeatureData.BeadLength

Gets or sets the length of each bead segment of the weld bead.

## Signature

```csharp
System.Double BeadLength(System.Int32 Side) {get; set;}
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e

## Return Value

Length of weld bead

## Remarks

This property is only valid for intermittent or staggered types of weld beads. Use IWeldmentBeadFeatureData::BeadType to determine the type of weld bead.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)

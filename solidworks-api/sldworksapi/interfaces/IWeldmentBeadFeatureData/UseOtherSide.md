---
type: property
interface: IWeldmentBeadFeatureData
member: UseOtherSide
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWeldmentBeadFeatureData.UseOtherSide

Gets or sets whether to apply the weld bead to both sides of the intersecting faces.

## Signature

```csharp
System.Boolean UseOtherSide {get; set;}
```

## Return Value

True to apply the weld bead to both sides, false to not

## Remarks

This property is valid, and optional, for full length and intermittent weld beads only. Use IWeldmentBeadFeatureData::BeadType to determine the type of weld bead.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)

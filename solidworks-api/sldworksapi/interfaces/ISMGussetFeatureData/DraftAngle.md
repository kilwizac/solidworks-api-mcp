---
type: property
interface: ISMGussetFeatureData
member: DraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# ISMGussetFeatureData.DraftAngle

Gets or sets the angle by which to draft the side faces of this gusset.

## Signature

```csharp
System.Double DraftAngle {get; set;}
```

## Return Value

Draft angle in radians

## Remarks

This property is valid only if ISMGussetFeatureData::DraftSideFaces is true.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)

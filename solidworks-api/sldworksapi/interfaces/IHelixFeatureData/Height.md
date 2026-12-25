---
type: property
interface: IHelixFeatureData
member: Height
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IHelixFeatureData.Height

Gets or sets the height of this helix feature.

## Signature

```csharp
System.Double Height {get; set;}
```

## Return Value

Height (see Remarks)

## Remarks

If the helix is defined as swHelixDefinedBy_e.swHelixDefinedByPitchAndRevolution, then you cannot change the height of the helix.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

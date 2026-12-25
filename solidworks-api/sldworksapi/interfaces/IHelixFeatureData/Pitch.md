---
type: property
interface: IHelixFeatureData
member: Pitch
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IHelixFeatureData.Pitch

Gets or sets the pitch of this helix feature.

## Signature

```csharp
System.Double Pitch {get; set;}
```

## Return Value

Pitch (see Remarks)

## Remarks

| For... | This property sets... |
|---|---|
| Helixes | Distance between turns |
| Spirals | Radial distance between revolutions of the curve |

NOTES:
- If the helix is defined as swHelixDefinedBy_e.swHelixDefinedByHeightAndRevolution, then you cannot change the pitch of the helix.
- If setting a value for pitch for the first region only, then you cannot change diameter, height, or revolution.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Change Pitch of Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Pitch_of_Helix_Example_CSharp.htm)
- [Change Pitch of Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Pitch_of_Helix_Example_VBNET.htm)
- [Change Pitch of Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Pitch_of_Helix_Example_VB.htm)

---
type: method
interface: IFeatureManager
member: AddVariablePitchHelixFirstPitchAndDiameter
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [features]
---

# IFeatureManager.AddVariablePitchHelixFirstPitchAndDiameter

Adds the first segment to a variable-pitch helix.

## Signature

```csharp
System.Boolean AddVariablePitchHelixFirstPitchAndDiameter(System.Double FirstPitch, System.Double FirstDiameter)
```

## Parameters

- `FirstPitch` (System.Double): Pitch, which determines the width of one complete helix turn, measured parallel to the axis of the helix
- `FirstDiameter` (System.Double): Diameter, which determines how far the variable-pitch helix segment extends

## Return Value

True if the first segment of the helix is added, false if not

## Remarks

To create and insert a variable-pitch helix, call:
1. IFeatureManager::InsertVariablePitchHelix to create it.
2. IFeatureManager::AddVariablePitchHelixFirstPitchAndDiamenter to add the first segment.
3. IFeatureManager::AddVariablePitchHelixSegment one or more times to add the remaining segments.
4. IFeatureManager::EndVariablePitchHelix to insert it.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_CSharp.htm)
- [Create Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_VBNET.htm)
- [Create Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_VB.htm)
- [Create and Modify Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_CSharp.htm)
- [Create and Modify Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VBNET.htm)
- [Create and Modify Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VB.htm)

## See Also

- `IHelixFeatureData`

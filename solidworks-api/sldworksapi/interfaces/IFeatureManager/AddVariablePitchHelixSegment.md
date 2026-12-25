---
type: method
interface: IFeatureManager
member: AddVariablePitchHelixSegment
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.AddVariablePitchHelixSegment

Adds a segment to a variable-pitch helix.

## Signature

```csharp
System.Boolean AddVariablePitchHelixSegment(System.Double Height, System.Double Diameter, System.Double Pitch)
```

## Parameters

- `Height` (System.Double): Helix segment revolution; 1.0 = 360 degrees
- `Diameter` (System.Double): Diameter, which determines how far the variable-pitch helix segment extends
- `Pitch` (System.Double): Pitch, which determines the width of one complete helix turn, measured parallel to the axis of the helix

## Return Value

True if the variable-pitch helix segment is added, false if not

## Remarks

To create and insert a variable-pitch helix, call:
1. IFeatureManager::InsertVariablePitchHelix to create it.
2. IFeatureManager::AddVariablePitchHelixFirstPitchAndDiameter to add the first segment.
3. IFeatureManager::AddVariablePitchHelixSegment one or more times to add the remaining segments.
4. IFeatureManager::EndVariablePitchHelix to insert it.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Create Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_CSharp.htm)
- [Create Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_VBNET.htm)
- [Create Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Variable_Pitch_Helix_Example_VB.htm)
- [Create and Modify Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_CSharp.htm)
- [Create and Modify Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VBNET.htm)
- [Create and Modify Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VB.htm)

## See Also

- `IHelixFeatureData`

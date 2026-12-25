---
type: method
interface: IFeatureManager
member: InsertVariablePitchHelix
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.InsertVariablePitchHelix

Starts a variable-pitch helix using the selected sketch containing an arc.

## Signature

```csharp
System.Boolean InsertVariablePitchHelix(System.Boolean Reversed, System.Boolean Clockwise, System.Int32 Helixdef, System.Double Startangle)
```

## Parameters

- `Reversed` (System.Boolean): True to reverse the variable-pitch helix, false to not
- `Clockwise` (System.Boolean): True to create the variable-pitch helix in a clockwise direction, false to create in a counter-clockwise direction
- `Helixdef` (System.Int32):

  Definition of variable-pitch helix as defined in swHelixDefinedBy_e; valid enumerators are:
  - swHelixDefinedByPitchAndRevolution
  - swHelixDefinedByHeightandRevolution
  - swHelixDefinedByHeightAndPitch
- `Startangle` (System.Double): Angle at which to start the variable-pitch helix

## Return Value

True if the variable-pitch helix is started, false if not

## Remarks

To create and insert a variable-pitch helix, call:
1. IFeatureManager::InsertVariablePitchHelix to create it.
2. IFeatureManager::AddVariablePitchHelixFirstPitchAndDiamenter to add the first segment.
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

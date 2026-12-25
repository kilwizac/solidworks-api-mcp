---
type: method
interface: IFeatureManager
member: EndVariablePitchHelix
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IFeatureManager.EndVariablePitchHelix

Ends and inserts a variable-pitch helix.

## Signature

```csharp
Feature EndVariablePitchHelix()
```

## Return Value

Pointer to the IFeature object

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

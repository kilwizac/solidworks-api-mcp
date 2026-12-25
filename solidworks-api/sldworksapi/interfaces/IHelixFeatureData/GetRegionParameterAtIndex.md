---
type: method
interface: IHelixFeatureData
member: GetRegionParameterAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IHelixFeatureData.GetRegionParameterAtIndex

Gets the specified parameter value for the specified region in this variable-pitch helix.

## Signature

```csharp
System.Double GetRegionParameterAtIndex(System.Int32 Index, System.Int32 RegionParameter)
```

## Parameters

- `Index` (System.Int32): Index of the region
- `RegionParameter` (System.Int32): Region parameter as defined in swVariablePitchHelixRegionParameter_e

## Return Value

Region parameter value

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create and Modify Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_CSharp.htm)
- [Create and Modify Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VBNET.htm)
- [Create and Modify Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VB.htm)

## See Also

- `IHelixFeatureData.VariablePitch`
- `IHelixFeatureData.PitchCount`
- `IHelixFeatureData.SetRegionParameterAtIndex`
- `IHelixFeatureData.InsertRecord`
- `IHelixFeatureData.DeleteRecord`
- `IHelixFeatureData.AddLastRecord`

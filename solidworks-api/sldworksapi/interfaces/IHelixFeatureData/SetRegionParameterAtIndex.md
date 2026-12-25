---
type: method
interface: IHelixFeatureData
member: SetRegionParameterAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IHelixFeatureData.SetRegionParameterAtIndex

Sets the specified parameter for the specified region in this variable-pitch helix.

## Signature

```csharp
System.Int32 SetRegionParameterAtIndex(System.Int32 Index, System.Int32 Parameter, System.Double PitchValue)
```

## Parameters

- `Index` (System.Int32): Index of the region
- `Parameter` (System.Int32): Region parameter as defined in swVariablePitchHelixRegionParameter_e (see Remarks)
- `PitchValue` (System.Double): Region parameter value

## Return Value

Status of setting region parameters as defined in swSetHelixRegionParameterStatus_e

## Remarks

| If the helix is defined as... | Then you cannot change... |
|---|---|
| swHelixDefinedBy_e.swHelixDefinedByHeightAndPitch | Revolution value |
| swHelixDefinedBy_e.swHelixDefinedByHeightAndRevolution | Pitch value |
| swHelixDefinedBy_e.swHelixDefinedByPitchAndRevolution | Height value |

| If setting a value for... | Then you... |
|---|---|
| Revolution | Must specify a value greater than the previous region's revolution value and less than the next region's revolution value |
| Pitch for the first region only | Cannot change diameter, height, or revolution |

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create and Modify Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_CSharp.htm)
- [Create and Modify Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VBNET.htm)
- [Create and Modify Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VB.htm)

## See Also

- `IHelixFeatureData.VariablePitch`
- `IHelixFeatureData.PitchCount`
- `IHelixFeatureData.GetRegionParameterAtIndex`
- `IHelixFeatureData.InsertRecord`
- `IHelixFeatureData.DeleteRecord`
- `IHelixFeatureData.AddLastRecord`

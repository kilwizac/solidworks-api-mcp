---
type: method
interface: IHelixFeatureData
member: DeleteRecord
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# IHelixFeatureData.DeleteRecord

Deletes the specified records in the Region parameters table of this variable-pitch helix.

## Signature

```csharp
System.Boolean DeleteRecord(System.Object Indices)
```

## Parameters

- `Indices` (System.Object): Array of the indices of the records to delete (see Remarks)

## Return Value

True if the records are deleted, false if not

## Remarks

You cannot delete the first record in the Regions parameters table.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create and Modify Variable-pitch Helix (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_CSharp.htm)
- [Create and Modify Variable-pitch Helix (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VBNET.htm)
- [Create and Modify Variable-pitch Helix (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Variable-pitch_Helix_Example_VB.htm)

## See Also

- `IHelixFeatureData.VariablePitch`
- `IHelixFeatureData.PitchCount`
- `IHelixFeatureData.InsertRecord`
- `IHelixFeatureData.GetRegionParameterAtIndex`
- `IHelixFeatureData.SetRegionParameterAtIndex`
- `IHelixFeatureData.AddLastRecord`

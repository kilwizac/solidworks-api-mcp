---
type: method
interface: IDerivedPatternFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features, selections]
---

# IDerivedPatternFeatureData.ReleaseSelectionAccess

Releases access to the selections that describe this derived pattern feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IDerivedPatternFeatureData::AccessSelections and IDerivedPatternFeatureData::IAccessSelections2 put the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## Examples

- [Get Number of Instances Skipped in Driving Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_CSharp.htm)
- [Get Number of Instances Skipped in Driving Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VBNET.htm)
- [Get Number of Instances Skipped in Driving Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Number_of_Instances_Skipped_in_Driving_Feature_Example_VB.htm)

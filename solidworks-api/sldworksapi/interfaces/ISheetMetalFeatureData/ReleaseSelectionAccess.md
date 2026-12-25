---
type: method
interface: ISheetMetalFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP1
categories: [features, selections]
---

# ISheetMetalFeatureData.ReleaseSelectionAccess

Releases access to selections used to define the sheet metal feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

To release access to sheet metal feature data in sheet metal models created in SOLIDWORKS 2013 or later, follow the examples of IModelDocExtension::GetTemplateSheetMetal.

ISheetMetalFeatureData::AccessSelections and ISheetMetalFeatureData::IAccessSelections2 put the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition or IFeature::IModifyDefinition2 if you did modify the feature.

## Availability

SOLIDWORKS 2001 SP1, Revision Number 9.1

## Examples

- [Get Fixed Face of Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Fixed_Face_of_Sheet_Metal_Part_Example_VB.htm)

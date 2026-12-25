---
type: method
interface: IEndCapFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# IEndCapFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this end-cap feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

IEndCapFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [List End-cap Feature Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/List_End-Cap_Feature_Properties_Example_VB.htm)

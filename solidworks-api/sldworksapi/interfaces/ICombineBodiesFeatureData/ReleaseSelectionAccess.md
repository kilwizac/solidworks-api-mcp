---
type: method
interface: ICombineBodiesFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, selections]
---

# ICombineBodiesFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this combine feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ICombineBodiesFeatureData::AccessSelections puts the model into a rollback state to allow access to the selections that define this feature.

Use this method to restore the rollback state if you did not modify the feature or use IFeature::ModifyDefinition if you did.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13

## Examples

- [Combine Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_CSharp.htm)
- [Combine Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VBNET.htm)
- [Combine Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Bodies_Example_VB.htm)

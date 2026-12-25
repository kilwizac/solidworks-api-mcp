---
type: method
interface: ISMGussetFeatureData
member: ReleaseSelectionAccess
returns: void
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, selections]
---

# ISMGussetFeatureData.ReleaseSelectionAccess

Releases access to the selections that define this sheet metal gusset feature.

## Signature

```csharp
void ReleaseSelectionAccess()
```

## Remarks

ISMGussetFeatureData::AccessSelections puts the model in a rollback state to allow access to the selections that define the feature.

Use this method to restore the rollback state if you did not modify the feature, or use IFeature::ModifyDefinition if you did modify the feature.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples for ISMGussetFeatureData.

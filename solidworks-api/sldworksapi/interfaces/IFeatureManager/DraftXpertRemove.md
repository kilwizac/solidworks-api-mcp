---
type: method
interface: IFeatureManager
member: DraftXpertRemove
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.DraftXpertRemove

Deletes the draft on the selected faces. If all the faces of a draft are selected, then this method deletes the draft feature; if not, then this method edits the draft feature and removes the selected face references from it.

## Signature

```csharp
Feature DraftXpertRemove()
```

## Return Value

Pointer to the feature

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IFeatureManager.DraftXpertChange`

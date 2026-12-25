---
type: method
interface: ISimpleFilletFeatureData2
member: RepairMissingReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
---

# ISimpleFilletFeatureData2.RepairMissingReferences

Finds missing references in this fillet/chamfer and reassigns them to new edges.

## Signature

```csharp
void RepairMissingReferences()
```

## Remarks

If you delete a feature that this fillet or chamfer is referencing and then create a similar feature with the same geometry, the references do not reattach. The missing references appear in the Items To Fillet list box of the Fillet PropertyManager, but finding the valid edges to reattach is difficult. Call this method to find all missing references and reassign them to new edges.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

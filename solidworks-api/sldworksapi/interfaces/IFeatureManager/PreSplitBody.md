---
type: method
interface: IFeatureManager
member: PreSplitBody
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [features, geometry]
---

# IFeatureManager.PreSplitBody

Obsolete. Superseded by IFeatureManager::PreSplitBody2.

## Signature

```csharp
System.Object PreSplitBody()
```

## Return Value

Array of bodies that result from splitting a body

## Remarks

To create a split-body feature:
1. Select the cutting tools.
2. Call this method to get all of the bodies that will result from the split operation.
3. Create the split-body feature using IFeatureManager::PostSplitBody.

To find out if the bodies in a split-body feature were consumed, use ISplitBodyFeatureData::Consume.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

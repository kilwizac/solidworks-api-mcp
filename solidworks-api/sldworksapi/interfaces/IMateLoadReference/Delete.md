---
type: method
interface: IMateLoadReference
member: Delete
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies]
---

# IMateLoadReference.Delete

Deletes this mate load reference.

## Signature

```csharp
System.Boolean Delete()
```

## Return Value

True if the mate load reference is deleted, false if not

## Remarks

This method rebuilds the FeatureManager design tree, which can be a time-consuming operation if it is large. If using this method to delete many load references at once, use IFeatureManager::EnableFeatureTree before and after using IAssemblyDoc::InsertLoadReference to disable and then re-enable rebuilding the FeatureManager design tree.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

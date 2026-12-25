---
type: event
interface: DAssemblyDocEvents_DeleteItemPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [assemblies]
---

# DAssemblyDocEvents_DeleteItemPreNotifyEventHandler

Notifies the user program when an item is about to be deleted from one of the SOLIDWORKS tree structures (for example, the FeatureManager design tree or the ConfigurationManager tree).

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DeleteItemPreNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of entity to delete as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the entity to delete

## Remarks

If developing a C++ application, use swAssemblyDeleteSelectionPreNotify to register for this notification.

Use IAssemblyDoc::FeatureByName or IAssemblyDoc::IFeatureByName or IModelDoc2::GetConfigurationByName and IModelDoc2::IGetConfigurationByName to get the object being deleted. Use IFeature::GetSpecificFeature2 to get the component.

## Availability

SOLIDWORKS 2005 SP1, Revision 13.1

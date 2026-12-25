---
type: event
interface: DAssemblyDocEvents_DeleteItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [assemblies]
---

# DAssemblyDocEvents_DeleteItemNotifyEventHandler

Notifies the user program when an item is deleted from one of the SOLIDWORKS Design tree structures (for example, the FeatureManager design tree or the ConfigurationManager tree).

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_DeleteItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of entity deleted as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of entity deleted

## Remarks

If developing a C++ application, use swAssemblyDeleteItemNotify to register for this notification.

No explicit notification is available for a component reorder operation. However, component reordering generates DeleteItemNotify and AddItemNotify events.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

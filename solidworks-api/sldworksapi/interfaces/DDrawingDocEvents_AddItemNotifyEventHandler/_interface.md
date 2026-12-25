---
type: event
interface: DDrawingDocEvents_AddItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_AddItemNotifyEventHandler

Notifies the user program when an item is added to one of the SOLIDWORKS tree structures (for example, FeatureManager design tree, ConfigurationManager tree, and so on).

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_AddItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of the new item as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the new item

## Remarks

This method supports the addition of configurations.

If developing a C++ application, use swDrawingAddItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

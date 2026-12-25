---
type: event
interface: DDrawingDocEvents_DeleteItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings]
---

# DDrawingDocEvents_DeleteItemNotifyEventHandler

Notifies the user program when an item is deleted from one of the SOLIDWORKS tree structures (for example, the FeatureManager design tree or the ConfigurationManager tree).

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DeleteItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of the item deleted as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the deleted item

## Remarks

If developing a C++ application, use swDrawingDeleteItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

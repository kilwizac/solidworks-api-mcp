---
type: event
interface: DPartDocEvents_DeleteItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_DeleteItemNotifyEventHandler

Notifies the user program when an item is deleted from one of the SOLIDWORKS tree structures, such as the FeatureManager design tree and the ConfigurationManager.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DeleteItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of item deleted as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the deleted item

## Remarks

If developing a C++ application, use swPartDeleteItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

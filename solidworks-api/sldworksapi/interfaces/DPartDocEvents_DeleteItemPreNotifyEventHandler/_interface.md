---
type: event
interface: DPartDocEvents_DeleteItemPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_DeleteItemPreNotifyEventHandler

Notifies the user program when an item is about to be deleted from one of the SOLIDWORKS tree structures, such as the FeatureManager design tree and the ConfigurationManager.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DeleteItemPreNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of item deleted as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the item to be deleted

## Remarks

Use IPartDoc::FeatureByName or IPartDoc::IFeatureByName to get the object to be deleted.

If developing a C++ application, use swPartDeleteItemPreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

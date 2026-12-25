---
type: event
interface: DPartDocEvents_AddItemNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts]
---

# DPartDocEvents_AddItemNotifyEventHandler

Fired when an item is added to one of the SOLIDWORKS tree structures such as the FeatureManager design tree and the ConfigurationManager.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_AddItemNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of new item as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of new item

## Remarks

If developing a C++ application, use swPartAddItemNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

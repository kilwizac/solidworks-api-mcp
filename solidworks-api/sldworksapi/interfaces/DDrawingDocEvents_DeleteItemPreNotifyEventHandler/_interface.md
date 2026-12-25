---
type: event
interface: DDrawingDocEvents_DeleteItemPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2005 SP1
categories: [drawings]
---

# DDrawingDocEvents_DeleteItemPreNotifyEventHandler

Notifies the user program when an item is about to be deleted from one of the SOLIDWORKS tree structures (for example, the FeatureManager design tree or the ConfigurationManager tree).

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DeleteItemPreNotifyEventHandler(System.Int32 EntityType, System.String itemName)
```

## Parameters

- `EntityType` (System.Int32): Type of the item deleted as defined in swNotifyEntityType_e
- `itemName` (System.String): Name of the deleted item

## Remarks

Use IDrawingDoc::FeatureByNameFeatureByName Method or IDrawingDoc::IFeatureByName to get the object being deleted.

If developing a C++ application, use swDrawingDeleteItemPreNotify to register for this notification.

## Availability

SOLIDWORKS 2005 SP1, Revision Number 13.1

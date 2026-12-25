---
type: event
interface: DPartDocEvents_DeleteSelectionPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [parts, selections]
---

# DPartDocEvents_DeleteSelectionPreNotifyEventHandler

Pre-notifies the user when the selection is deleted.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_DeleteSelectionPreNotifyEventHandler()
```

## Remarks

Returning S_false from your notification handler prevents deletion of the selected item.

If developing a COM application, use swPartDeleteSelectionPreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

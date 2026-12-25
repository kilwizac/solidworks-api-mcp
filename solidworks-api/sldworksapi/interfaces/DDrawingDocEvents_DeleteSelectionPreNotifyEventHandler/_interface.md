---
type: event
interface: DDrawingDocEvents_DeleteSelectionPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, selections]
---

# DDrawingDocEvents_DeleteSelectionPreNotifyEventHandler

Pre-notifies the user program when the selection is deleted.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_DeleteSelectionPreNotifyEventHandler()
```

## Remarks

Returning S_false from your notification handler prevents deletion of the selected item.

If developing a C++ application, use swDrawingDeleteSelectionPreNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

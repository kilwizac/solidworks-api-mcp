---
type: event
interface: DDrawingDocEvents_RedoPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [drawings]
---

# DDrawingDocEvents_RedoPreNotifyEventHandler

Fired before a Redo operation occurs in a drawing document.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_RedoPreNotifyEventHandler()
```

## Remarks

If developing a C++ application, use swDrawingRedoPreNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

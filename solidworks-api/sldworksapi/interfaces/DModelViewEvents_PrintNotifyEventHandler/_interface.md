---
type: event
interface: DModelViewEvents_PrintNotifyEventHandler
docset: sldworksapi
deprecated: true
since_version: 2007 SP2
categories: [ui]
---

# DModelViewEvents_PrintNotifyEventHandler

Obsolete. Superseded by DModelViewEvents_PrintNotify2EventHandler.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_PrintNotifyEventHandler(System.Int64 pDC)
```

## Parameters

- `pDC` (System.Int64): HDC of the printer device context used to print the document

## Remarks

Always return S_OK in the swViewPrintNotify event handler.

If developing a C++ application, use swViewPrintNotify to register for this notification.

## Availability

SOLIDWORKS 2007 SP2, Revision Number 15.2

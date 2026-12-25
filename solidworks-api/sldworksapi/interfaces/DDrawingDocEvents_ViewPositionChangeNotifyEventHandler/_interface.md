---
type: event
interface: DDrawingDocEvents_ViewPositionChangeNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2026 SP0
categories: [drawings, ui]
---

# DDrawingDocEvents_ViewPositionChangeNotifyEventHandler

Post-notifies the user program when a drawing view changes position.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ViewPositionChangeNotifyEventHandler(System.String ViewName)
```

## Parameters

- `ViewName` (System.String): Name of the drawing view whose position changed

## Remarks

The event is fired whenever a drawing view is moved. If MoveChildViews is true in IView::SetViewPostion, an event is also fired when each child view is moved.

If developing a C++ application, use swDrawingViewPositionChange to register for this notification.

## Availability

SOLIDWORKS 2026 FCS, Revision Number 34
